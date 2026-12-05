import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectBrowser from '../../components/ProjectBrowser/ProjectBrowser';
import { pageMetadata } from '@/lib/seo';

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
        <Suspense fallback={<div>Loading Browser...</div>}>
            <ProjectBrowser />
        </Suspense>
    );
}
