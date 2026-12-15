const localOrigin = 'https://portfolio.local'

/** @param {string} value */
function isValidHttpsUrl(value) {
    try {
        const url = new URL(value.trim())
        return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password
    } catch {
        return false
    }
}

/** @param {string} value */
function getWebsiteHref(value, locale) {
    const candidate = value.trim()
    if (!candidate || candidate === '#') return null
    if (candidate.startsWith('/') && !candidate.startsWith('//')) {
        try {
            const url = new URL(candidate, localOrigin)
            if (url.origin !== localOrigin) return null
            return url.pathname === '/en' && url.search === '' && url.hash === '' ? `/${locale}` : candidate
        } catch {
            return null
        }
    }

    try {
        const url = new URL(candidate)
        return ['https:', 'http:'].includes(url.protocol) && Boolean(url.hostname) && !url.username && !url.password
            ? candidate
            : null
    } catch {
        return null
    }
}

/** @param {string | null} hash @param {readonly string[]} projectIds */
export function resolveProjectHash(hash, projectIds) {
    const fallback = projectIds[0] ?? null
    const encodedId = hash?.startsWith('#') ? hash.slice(1) : (hash ?? '')
    if (!encodedId) return fallback

    try {
        const id = decodeURIComponent(encodedId)
        return projectIds.includes(id) ? id : fallback
    } catch {
        return fallback
    }
}

/**
 * @param {{sourceUrl: string | null; websiteUrl: string | null}} links
 * @param {'en' | 'vi'} locale
 */
export function getProjectLinks(links, locale) {
    const sourceUrl =
        typeof links.sourceUrl === 'string' && isValidHttpsUrl(links.sourceUrl) ? links.sourceUrl.trim() : null
    const websiteUrl = typeof links.websiteUrl === 'string' ? getWebsiteHref(links.websiteUrl, locale) : null
    return {sourceUrl, websiteUrl}
}
