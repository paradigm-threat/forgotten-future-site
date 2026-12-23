import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectBrowser from '../../components/ProjectBrowser/ProjectBrowser';
import { Sidebar } from '../../components/ProjectBrowser/Sidebar';
import { pageMetadata } from '@/lib/seo';
import { getPrimaryStoryBaseUrl } from '@/lib/urlListEnv';

export const metadata: Metadata = pageMetadata({
    title: 'Browser',
    description: 'Browse Forgotten Future project files and lore documents.',
    path: '/browser',
    robots: { index: false, follow: false },
});

export function generateStaticParams() {
    return [
        { slug: [] }
    ];
}

export default function BrowserPage() {
    return (
        <Suspense fallback={
            <div className="flex min-h-screen flex-col bg-slate-50/50 md:flex-row dark:bg-black/20">
                <Sidebar index={null} browsePath="" browsePathSegments={[]} topSections={[]} currentLevel={null} />
                <div className="flex-1 p-6 text-muted md:p-12">Loading project files…</div>
            </div>
        }>
            <link rel="preload" as="fetch" href={`${getPrimaryStoryBaseUrl()}/index.json`} crossOrigin="anonymous" />
            <ProjectBrowser />
        </Suspense>
    );
}
