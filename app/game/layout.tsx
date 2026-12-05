import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Project: Game',
    description: 'Projected plans for a multi-platform Forgotten Future game engine. Discover the distributed rendering architecture and gameplay concepts.',
    path: '/game',
});

export default function GameLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
