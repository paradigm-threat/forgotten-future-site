import { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
    const baseUrl = getSiteUrl().replace(/\/$/, '')

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/browser/', '/index/'],
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    }
}
