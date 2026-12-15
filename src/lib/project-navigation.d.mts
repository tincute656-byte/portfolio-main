import type {Locale} from '@/i18n/routing'

export type ProjectLinks = {sourceUrl: string | null; websiteUrl: string | null}

export declare function resolveProjectHash(hash: string | null, projectIds: readonly string[]): string | null
export declare function getProjectLinks(links: ProjectLinks, locale: Locale): ProjectLinks
