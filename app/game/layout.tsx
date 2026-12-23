import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'The Game',
    description: 'Explore the plans for Forgotten Future’s open-world Earth, terrain shaped by the Great Fry, and stories created and shared by players through Relay.',
    path: '/game',
});

export default function GameLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
