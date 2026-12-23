'use client';

import React from 'react';
import { ResponsiveArtwork } from './ResponsiveArtwork';

interface InfoCardProps {
    title: string;
    subtitle?: string;
    description: React.ReactNode;
    imageSrc?: string;
    imageAlt?: string;
    slideshowImages?: { src: string; alt: string }[];
    borderColor?: string;
    subtitleColor?: string;
    onClick?: () => void;
    layout?: 'vertical' | 'horizontal';
    imageHeight?: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({
    title,
    subtitle,
    description,
    imageSrc,
    imageAlt,
    slideshowImages,
    borderColor = 'border-l-accent',
    subtitleColor = 'text-accent',
    onClick,
    layout = 'vertical',
    imageHeight = 'h-56'
}) => {
    const thumbnail = slideshowImages?.[0] ?? (imageSrc ? { src: imageSrc, alt: imageAlt ?? '' } : undefined);
    const renderImage = (className: string) => {
        if (!thumbnail) return null;
        const artwork = (
            <ResponsiveArtwork
                src={thumbnail.src}
                alt={thumbnail.alt}
                className="absolute inset-0 h-full w-full object-cover object-top"
                sizes={layout === 'horizontal'
                    ? '(max-width: 767px) calc(100vw - 112px), 320px'
                    : '(max-width: 767px) calc(100vw - 96px), (max-width: 1023px) calc(50vw - 96px), 416px'}
            />
        );
        const frameClass = `relative block ${imageHeight} shrink-0 overflow-hidden rounded bg-background/20 ${className}`;
        return onClick ? (
            <button
                type="button"
                className={frameClass}
                aria-label={`View artwork for ${title}`}
                aria-haspopup="dialog"
                onClick={onClick}
            >
                {artwork}
            </button>
        ) : <div className={frameClass}>{artwork}</div>;
    };

    if (layout === 'horizontal') {
        return (
            <div className={`glass-panel p-8 border-l-4 ${borderColor} overflow-hidden relative not-prose`}>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    {renderImage("w-full md:w-1/3")}
                    <div className="md:w-2/3">
                        <h3 className="text-2xl font-bold mb-1">{title}</h3>
                        {subtitle && <p className={`text-sm ${subtitleColor} uppercase tracking-widest mb-4 font-semibold`}>{subtitle}</p>}
                        <div className="space-y-4 text-foreground/70 leading-relaxed">
                            {description}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`glass-panel p-6 border-l-4 ${borderColor} h-full not-prose`}>
            {renderImage("mb-6 w-full")}
            <h3 className="text-2xl font-bold mb-1">{title}</h3>
            {subtitle && <p className={`text-sm ${subtitleColor} uppercase tracking-widest mb-4 font-semibold`}>{subtitle}</p>}
            <div className="space-y-4 text-foreground/70">
                {description}
            </div>
        </div>
    );
};
