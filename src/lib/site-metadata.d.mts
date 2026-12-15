import type {Metadata, MetadataRoute} from 'next'
import type {Locale} from '@/i18n/routing'

type PageMetadataInput = {
    locale: Locale
    path: string
    title: string
    description: string
    name: string
    siteUrl?: string
}

export function getSiteUrl(value?: string): URL
export function createPageMetadata(input: PageMetadataInput): Metadata
export function createSitemap(siteUrl?: string): MetadataRoute.Sitemap
export function createRobots(siteUrl?: string): MetadataRoute.Robots
