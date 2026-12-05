import type { Metadata } from 'next';
import { prefixPath } from '@/lib/utils';

/** Production site origin (www). Override with NEXT_PUBLIC_SITE_URL for static mirrors. */
export function getSiteUrl(): string {
    const isStatic = process.env.NEXT_PUBLIC_IS_STATIC === 'true';
    return (
        process.env.NEXT_PUBLIC_SITE_URL
        || (isStatic
            ? 'https://clevertree.gitlab.io/forgotten-future-site'
            : 'https://www.forgottenfuturebook.com')
    );
}

/** Normalize a route path for canonical/OG with trailing slash (site uses trailingSlash: true). */
export function canonicalPath(path: string): string {
    if (path === '/' || path === '') {
        return prefixPath('/');
    }
    const withSlash = path.endsWith('/') ? path : `${path}/`;
    return prefixPath(withSlash.startsWith('/') ? withSlash : `/${withSlash}`);
}

export function pageMetadata({
    title,
    description,
    path,
    robots,
}: {
    title: string;
    description: string;
    path: string;
    robots?: Metadata['robots'];
}): Metadata {
    const canonical = canonicalPath(path);
    return {
        title,
        description,
        alternates: { canonical },
        openGraph: {
            title,
            description,
            url: canonical,
        },
        ...(robots ? { robots } : {}),
    };
}
