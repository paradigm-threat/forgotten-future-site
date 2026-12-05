import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Characters',
    description: 'Meet the key figures of Forgotten Future. Explore the origins and roles of Lem, Lynn, Rahu, and other Vessels.',
    path: '/characters',
});

export default function CharactersLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
