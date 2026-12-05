import { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

function loc(path: string): string {
    const base = getSiteUrl().replace(/\/$/, '')
    if (path === '/' || path === '') return `${base}/`
    const normalized = path.endsWith('/') ? path : `${path}/`
    return `${base}${normalized.startsWith('/') ? normalized : `/${normalized}`}`
}

export default function sitemap(): MetadataRoute.Sitemap {
    // Indexable pages with real SSR text only (omit thin CSR manuscript/browser)
    return [
        { url: loc('/'), lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
        { url: loc('/story/'), lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
        { url: loc('/media/'), lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
        { url: loc('/characters/'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: loc('/locations/'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: loc('/game/'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
        { url: loc('/contribute/'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
        { url: loc('/faq/'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    ]
}
