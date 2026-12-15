const fallbackSiteUrl = 'http://localhost:3000'
const locales = ['en', 'vi']
const routePaths = ['', '/projects', '/about', '/contact']
const lastModified = new Date('2026-12-13T00:00:00.000Z')

export function getSiteUrl(value = process.env.NEXT_PUBLIC_SITE_URL) {
    try {
        const parsed = new URL(value || fallbackSiteUrl)
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') return new URL(parsed.origin)
    } catch {
        // Fall through to the local build-safe origin.
    }

    return new URL(fallbackSiteUrl)
}

function localizedUrl(baseUrl, locale, routePath) {
    return new URL(`/${locale}${routePath}`, baseUrl).toString()
}

export function createPageMetadata({locale, path, title, description, name, siteUrl}) {
    const baseUrl = getSiteUrl(siteUrl)
    const canonical = localizedUrl(baseUrl, locale, path)
    const completeTitle = `${title} · ${name} | Osmo Editorial`
    const completeDescription = `${description.trim().replace(/[.!?…]+$/u, '')} — ${name}.`

    return {
        metadataBase: baseUrl,
        title: completeTitle,
        description: completeDescription,
        authors: [{name}],
        creator: name,
        alternates: {
            canonical,
            languages: {
                en: localizedUrl(baseUrl, 'en', path),
                vi: localizedUrl(baseUrl, 'vi', path),
                'x-default': localizedUrl(baseUrl, 'en', path)
            }
        },
        openGraph: {
            title: completeTitle,
            description: completeDescription,
            type: 'website',
            url: canonical,
            locale: locale === 'vi' ? 'vi_VN' : 'en_US',
            alternateLocale: locale === 'vi' ? 'en_US' : 'vi_VN'
        }
    }
}

export function createSitemap(siteUrl) {
    const baseUrl = getSiteUrl(siteUrl)
    return locales.flatMap((locale) =>
        routePaths.map((path) => ({
            url: localizedUrl(baseUrl, locale, path),
            lastModified,
            alternates: {
                languages: {
                    en: localizedUrl(baseUrl, 'en', path),
                    vi: localizedUrl(baseUrl, 'vi', path),
                    'x-default': localizedUrl(baseUrl, 'en', path)
                }
            }
        }))
    )
}

export function createRobots(siteUrl) {
    const baseUrl = getSiteUrl(siteUrl)
    return {
        rules: {userAgent: '*', allow: '/'},
        sitemap: new URL('/sitemap.xml', baseUrl).toString()
    }
}
