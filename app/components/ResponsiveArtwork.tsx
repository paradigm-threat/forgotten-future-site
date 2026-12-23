'use client';

import { useEffect, useRef, useState } from 'react';
import { EXAMPLE_FF_STORY_RELAY_ORIGIN } from '@/lib/ffPagesUrls';
import { getStoryBaseUrlList, isRelayOrigin } from '@/lib/urlListEnv';

const thumbnailWidths = [320, 480, 640, 960];
const wideWidths = [480, 640, 960, 1280, 1600];

interface ResponsiveArtworkProps {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
    wide?: boolean;
    eager?: boolean;
    storyPath?: string;
    onReady?: () => void;
    onUnavailable?: () => void;
}

function artworkSource(src: string, storyPath?: string) {
    const raster = /\.(?:png|jpe?g|webp|avif)$/i;
    if (storyPath && raster.test(storyPath)) {
        const origin = getStoryBaseUrlList().find(isRelayOrigin) ?? EXAMPLE_FF_STORY_RELAY_ORIGIN;
        const path = storyPath.replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/');
        return (width: number) => `${origin}/${path}?w=${width}`;
    }
    if (!src.startsWith('/') || src.startsWith('//')) return;
    const match = src.match(/^(.*?)\/media\/((?:characters|settings|entities|geography|teaser)\/.+)$/);
    if (!match || !raster.test(match[2])) return;
    const [, basePath, media] = match;
    const path = media.split('/').map(encodeURIComponent).join('/');
    return (width: number) => `${basePath}/artwork/${path}/${width}.webp`;
}

export function ResponsiveArtwork({ src, alt, sizes, className, wide, eager, storyPath, onReady, onUnavailable }: ResponsiveArtworkProps) {
    const imageRef = useRef<HTMLImageElement>(null);
    const [failedSrc, setFailedSrc] = useState<string>();
    const variantUrl = src === failedSrc ? undefined : artworkSource(src, storyPath);
    const widths = wide ? wideWidths : thumbnailWidths;

    useEffect(() => {
        const img = imageRef.current;
        if (img?.complete && img.naturalWidth === 0) setFailedSrc(src);
    }, [src]);

    async function handleLoad(img: HTMLImageElement) {
        if (!onReady) return;
        // A load event can arrive before the browser has decoded the selected rendition.
        const source = img.currentSrc;
        await img.decode().catch(() => {});
        if (img.currentSrc === source && img.naturalWidth > 0) onReady();
    }

    return (
        // The static site serves generated WebP or Relay renditions through srcset.
        // eslint-disable-next-line @next/next/no-img-element
        <img
            ref={imageRef}
            src={variantUrl?.(widths[0]) ?? src}
            srcSet={variantUrl ? widths.map(width => `${variantUrl(width)} ${width}w`).join(', ') : undefined}
            sizes={variantUrl ? sizes : undefined}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding="async"
            className={className}
            onLoad={onReady ? event => void handleLoad(event.currentTarget) : undefined}
            onError={variantUrl ? () => setFailedSrc(src) : onUnavailable}
        />
    );
}
