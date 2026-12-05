import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Manuscript',
    description: 'Read the draft of Forgotten Future. An AI-driven sci-fi novel evolving in real-time.',
    path: '/manuscript',
});

export default function ManuscriptLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
