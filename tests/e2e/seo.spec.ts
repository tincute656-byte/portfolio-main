import {expect, test} from '@playwright/test'

const routes = ['', '/projects', '/about', '/contact'] as const
const locales = ['en', 'vi'] as const
const names = {en: 'Doan Xuan Tin', vi: 'Đoàn Xuân Tín'} as const

test('all localized pages render complete canonical and Open Graph metadata', async ({page}) => {
    for (const locale of locales) {
        for (const route of routes) {
            const response = await page.goto(`/${locale}${route}`)
            expect(response?.status(), `${locale}${route} should respond successfully`).toBe(200)
            await expect(page.locator('html')).toHaveAttribute('lang', locale)
            await expect(page).toHaveTitle(new RegExp(names[locale]))

            const expectedUrl = `http://localhost:3000/${locale}${route}`
            const description = await page.locator('meta[name="description"]').getAttribute('content')
            expect(description).toContain(names[locale])
            await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', expectedUrl)
            await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
                'href',
                `http://localhost:3000/en${route}`
            )
            await expect(page.locator('link[rel="alternate"][hreflang="vi"]')).toHaveAttribute(
                'href',
                `http://localhost:3000/vi${route}`
            )
            await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
                'href',
                `http://localhost:3000/en${route}`
            )
            await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
                'content',
                new RegExp(names[locale])
            )
            await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
                'content',
                new RegExp(names[locale])
            )
            await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', expectedUrl)
            await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
                'content',
                locale === 'vi' ? 'vi_VN' : 'en_US'
            )
            await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveAttribute(
                'content',
                locale === 'vi' ? 'en_US' : 'vi_VN'
            )
        }
    }
})

test('sitemap, robots, and custom icons are served successfully', async ({page, request}) => {
    await page.goto('/en')

    const sitemap = await request.get('/sitemap.xml')
    expect(sitemap.status()).toBe(200)
    const sitemapBody = await sitemap.text()
    for (const route of [
        '/en',
        '/en/projects',
        '/en/about',
        '/en/contact',
        '/vi',
        '/vi/projects',
        '/vi/about',
        '/vi/contact'
    ]) {
        expect(sitemapBody).toContain(`http://localhost:3000${route}`)
    }
    expect(sitemapBody).toContain('hreflang="x-default"')

    const robots = await request.get('/robots.txt')
    expect(robots.status()).toBe(200)
    expect(await robots.text()).toContain('Sitemap: http://localhost:3000/sitemap.xml')

    const iconLinks = await page
        .locator('head link[rel="icon"]')
        .evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href))
    expect(iconLinks.length).toBeGreaterThan(0)
    expect(iconLinks.some((href) => href.includes('/icon.svg'))).toBe(true)
    expect(iconLinks.some((href) => href.includes('favicon.ico'))).toBe(false)
    for (const href of iconLinks) {
        const response = await request.get(href)
        expect(response.status(), `${href} should load`).toBe(200)
    }

    await expect(page.locator('head link[rel="apple-touch-icon"]')).toHaveCount(0)
})

test('invalid locales return 404 and clean route redirects remain available', async ({request}) => {
    const invalid = await request.get('/fr', {maxRedirects: 0})
    expect(invalid.status()).toBe(404)

    for (const [source, destination] of [
        ['/', '/en'],
        ['/projects', '/en/projects'],
        ['/about', '/en/about'],
        ['/contact', '/en/contact']
    ]) {
        const response = await request.get(source, {maxRedirects: 0})
        expect([301, 302, 307, 308]).toContain(response.status())
        expect(new URL(response.headers().location, 'http://localhost:3000').pathname).toBe(destination)
    }
})
