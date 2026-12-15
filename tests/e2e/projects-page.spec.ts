import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'
import {projects} from '@/content/projects'

const locales = ['en', 'vi'] as const
const responsiveWidths = [320, 390, 768, 1024, 1280, 1440, 1920] as const

test('Projects stays localized and fits every supported width', async ({page}) => {
    test.setTimeout(180_000)
    const browserErrors: string[] = []
    page.on('pageerror', (error) => browserErrors.push(error.message))
    page.on('console', (message) => {
        if (message.type() === 'error') browserErrors.push(message.text())
    })

    for (const locale of locales) {
        for (const width of responsiveWidths) {
            await page.setViewportSize({width, height: 900})
            await page.goto(`/${locale}/projects`)
            await page.waitForLoadState('networkidle')
            await page.evaluate(() => document.fonts.ready)
            await expect(page.locator('html')).toHaveAttribute('lang', locale)
            await expect(page.locator('h1')).toHaveText(locale === 'en' ? 'Projects' : 'Dự án')
            await expect(page.locator('.project-entry')).toHaveCount(3)

            const viewport = await page.evaluate(() => ({
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth
            }))
            expect(
                viewport.scrollWidth,
                `${locale} Projects at ${width}px should not overflow horizontally`
            ).toBeLessThanOrEqual(viewport.clientWidth)

            if (width < 768) {
                await expect(page.locator('.project-explorer__preview')).toBeHidden()
                await expect(page.locator('.project-entry__media:visible')).toHaveCount(3)
                await expect(page.locator('.project-entry__mobile-details:visible')).toHaveCount(3)
            } else {
                await expect(page.locator('.project-explorer__preview')).toBeVisible()
                await expect(page.locator('.project-preview-sticky')).toHaveCSS('position', 'sticky')
                await expect(page.locator('.project-entry__media:visible')).toHaveCount(0)
            }

            if (locale === 'vi') {
                await expect(page.locator('.project-entry__role').first()).toContainText('Lựa chọn kiến trúc')
            }
        }
    }

    expect(browserErrors, 'Projects should not log browser or hydration errors').toEqual([])
})

test('every project and its primary details are present in the initial server HTML', async ({request}) => {
    for (const locale of locales) {
        const response = await request.get(`/${locale}/projects`)
        expect(response.status()).toBe(200)
        const html = (await response.text())
            .replaceAll('&amp;', '&')
            .replaceAll('&#x27;', "'")
            .replaceAll('&#39;', "'")
            .replaceAll('&quot;', '"')
            .replaceAll('&lt;', '<')
            .replaceAll('&gt;', '>')

        for (const project of projects) {
            expect(html, `${locale} SSR should contain ${project.id}`).toContain(project.id)
            expect(html).toContain(project.title[locale])
            expect(html).toContain(project.classification[locale])
            expect(html).toContain(project.summary[locale])
            expect(html).toContain(project.role[locale])
            for (const tag of project.tags) expect(html).toContain(tag)
            if (project.links.sourceUrl) expect(html).toContain(project.links.sourceUrl)
        }

        expect(html).toContain(locale === 'en' ? 'href="/en"' : 'href="/vi"')
    }
})

test('selecting or focusing a project updates the sticky preview and valid action links', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})
    await page.goto('/en/projects')
    await page.waitForLoadState('networkidle')
    const preview = page.locator('.project-explorer__preview')
    const explorer = page.locator('.project-explorer')

    await page.locator('#bmp24-processor .project-entry__button').focus()
    await expect(page).toHaveURL(/#bmp24-processor$/)
    await expect(explorer).toHaveAttribute('data-active-project-id', 'bmp24-processor')
    await expect(preview).toContainText('BMP24 Processor')
    await expect(preview).toContainText('Initiated the project concept')
    await expect(preview.locator('[role="img"]')).toHaveAttribute('aria-label', 'Preview of BMP24 Processor')
    await expect(preview.getByRole('link', {name: 'View source code'})).toHaveAttribute(
        'href',
        'https://github.com/TTNguyen2505/bmp24-processor'
    )
    await expect(preview.getByRole('link', {name: 'Visit website'})).toHaveCount(0)

    await page.locator('#personal-portfolio .project-entry__button').focus()
    await expect(page).toHaveURL(/#personal-portfolio$/)
    await expect(explorer).toHaveAttribute('data-active-project-id', 'personal-portfolio')
    await expect(preview).toContainText('Architected the bilingual Next.js application')
    await expect(preview.getByRole('link', {name: 'View source code'})).toHaveAttribute(
        'href',
        'https://github.com/tincute656-byte'
    )
    await expect(preview.getByRole('link', {name: 'Visit website'})).toHaveAttribute('href', '/en')

    await page.setViewportSize({width: 390, height: 844})
    await page.goto('/vi/projects')
    await page.waitForLoadState('networkidle')
    await expect(page.locator('.project-entry__mobile-details').first()).toContainText('Vai trò của tôi')
    await expect(page.locator('#personal-portfolio .project-entry__mobile-details a').last()).toHaveAttribute(
        'href',
        '/vi'
    )
})

test('hash entry, reload, history, Home links, locale switching, and unknown hashes work', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})
    const explorer = page.locator('.project-explorer')

    await page.goto('/en/projects#bmp24-processor')
    await page.waitForLoadState('networkidle')
    await expect(explorer).toHaveAttribute('data-active-project-id', 'bmp24-processor')
    await page.reload()
    await expect(explorer).toHaveAttribute('data-active-project-id', 'bmp24-processor')

    await page.locator('#wordsprint .project-entry__button').focus()
    await expect(page).toHaveURL(/#wordsprint$/)
    await page.locator('#personal-portfolio .project-entry__button').focus()
    await expect(page).toHaveURL(/#personal-portfolio$/)
    await page.goBack()
    await expect(page).toHaveURL(/#wordsprint$/)
    await expect(explorer).toHaveAttribute('data-active-project-id', 'wordsprint')
    await page.goForward()
    await expect(page).toHaveURL(/#personal-portfolio$/)
    await expect(explorer).toHaveAttribute('data-active-project-id', 'personal-portfolio')

    await page.goto('/en/projects#wordsprint')
    await page.waitForLoadState('networkidle')
    await page.getByRole('button', {name: 'VI', exact: true}).click()
    await expect(page).toHaveURL(/\/vi\/projects#wordsprint$/)
    await expect(page.locator('.project-explorer:visible')).toHaveCount(1)
    await expect(page.locator('.project-explorer:visible')).toHaveAttribute('data-active-project-id', 'wordsprint')

    await page.goto('/en')
    await page.waitForLoadState('networkidle')
    await page.getByRole('link', {name: 'View project'}).click()
    await expect(page).toHaveURL(/\/en\/projects#wordsprint$/)
    await expect(page.locator('.project-explorer')).toHaveAttribute('data-active-project-id', 'wordsprint')

    await page.goto('/en/projects#nonexistent')
    await page.waitForLoadState('networkidle')
    await expect(page.locator('.project-explorer')).toHaveAttribute('data-active-project-id', 'wordsprint')
})

test('Projects renders only valid links and passes Axe in both locales and themes', async ({page}) => {
    for (const locale of locales) {
        for (const colorScheme of ['light', 'dark'] as const) {
            for (const width of [390, 1280]) {
                await page.setViewportSize({width, height: 900})
                await page.emulateMedia({colorScheme})
                await page.goto(`/${locale}/projects`)
                await page.waitForLoadState('networkidle')

                const invalidLinks = await page
                    .locator('a')
                    .evaluateAll((links) =>
                        links
                            .map((link) => link.getAttribute('href'))
                            .filter((href) => href === null || href.trim() === '' || href === '#')
                    )
                expect(invalidLinks, `${locale} ${colorScheme} ${width}px links`).toEqual([])

                const violations = await new AxeBuilder({page}).analyze()
                const serious = violations.violations.filter(
                    (violation) => violation.impact === 'serious' || violation.impact === 'critical'
                )
                expect(
                    serious,
                    `${locale} ${colorScheme} ${width}px: ${JSON.stringify(
                        serious.map(({id, impact, nodes}) => ({id, impact, nodes: nodes.length}))
                    )}`
                ).toEqual([])
            }
        }
    }
})
