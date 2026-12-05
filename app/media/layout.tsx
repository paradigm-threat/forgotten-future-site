import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Media Archive',
    description: 'Archive of visual and auditory logs from the Forgotten Future universe, including teasers and atmospheric concept art.',
    path: '/media',
});

export default function MediaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
