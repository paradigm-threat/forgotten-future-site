import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
    title: 'Locations',
    description: 'A visual guide to the world of Forgotten Future. From the sprawling North Desert to the depths of the White Forest.',
    path: '/locations',
});

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
