import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Contribute',
    description: 'Join the development of Forgotten Future. Help shape the lore, refine the technical elements, or contribute to the open-source codebase.',
    path: '/contribute',
});

export default function ContributeLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
