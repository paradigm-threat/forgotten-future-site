'use client';

import React, { memo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getStoryBaseUrlList } from '@/lib/urlListEnv';
import { ResponsiveArtwork } from './ResponsiveArtwork';
import { MarkdownLink } from './MarkdownLink';

interface RemoteMarkdownProps {
    content: string;
    basePath?: string;
}

export const RemoteMarkdown = memo(function RemoteMarkdown({ content, basePath }: RemoteMarkdownProps) {
    return (
        <div className="prose dark:prose-invert max-w-none 
            prose-headings:text-glow prose-headings:uppercase prose-headings:tracking-tighter
            prose-a:text-cyan-600 dark:prose-a:text-cyan-400 hover:prose-a:text-cyan-500 dark:hover:prose-a:text-cyan-300
            prose-strong:text-slate-900 dark:prose-strong:text-white prose-strong:font-bold
            prose-code:text-pink-600 dark:prose-code:text-pink-400 prose-code:bg-pink-400/10 prose-code:px-1 prose-code:rounded
            prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-800
            prose-img:rounded-lg prose-img:border prose-img:border-slate-800
        ">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    a: MarkdownLink,
                    img: ({ src, alt }) => {
                        if (!src) return null;
                        try {
                            const url = basePath ? new URL(src, basePath) : new URL(src);
                            const storyPath = getStoryBaseUrlList()
                                .map(origin => `${origin}/`)
                                .find(base => url.href.startsWith(base));
                            if (storyPath && /^https?:$/.test(url.protocol)) {
                                return (
                                    <ResponsiveArtwork
                                        src={url.href}
                                        storyPath={decodeURIComponent(url.href.slice(storyPath.length).split(/[?#]/)[0])}
                                        alt={alt ?? ''}
                                        sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1279px) 65vw, 896px"
                                    />
                                );
                            }
                            src = url.href;
                        } catch {
                            // The browser can still resolve valid page-relative artwork.
                        }
                        return <ResponsiveArtwork src={src} alt={alt ?? ''} sizes="100vw" />;
                    }
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
});
