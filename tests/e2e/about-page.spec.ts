import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'
import {profile} from '@/content/profile'

const locales = ['en', 'vi'] as const
const responsiveWidths = [320, 390, 768, 1024, 1280, 1440, 1920] as const
const periods = ['2026–2027', '2027–2028', '2028–2030', '2030–2032', '2032–2033']

test('About stays bilingual, semantic, and free of horizontal overflow at supported widths', async ({page}) => {
    test.setTimeout(180_000)
    const browserErrors: string[] = []
    page.on('pageerror', (error) => browserErrors.push(error.message))
    page.on('console', (message) => {
        if (message.type() === 'error') browserErrors.push(message.text())
    })

    for (const locale of locales) {
        for (const width of responsiveWidths) {
            await page.setViewportSize({width, height: 900})
            await page.goto(`/${locale}/about`)
            await page.evaluate(() => document.fonts.ready)
            await expect(page.locator('html')).toHaveAttribute('lang', locale)
            await expect(page.getByRole('heading', {level: 1})).toHaveText(
                locale === 'en'
                    ? 'Turning unstructured problems into clean, maintainable systems...'
                    : 'Biến những bài toán rời rạc thành hệ thống rõ ràng và dễ bảo trì...'
            )
            await expect(page.locator('.about-intro__attribution')).toContainText(
                locale === 'en' ? 'Doan Xuan Tin (Đoàn Xuân Tín)' : 'Đoàn Xuân Tín (Doan Xuan Tin)'
            )
            await expect(page.locator('#about-intro img')).toBeVisible()
            await expect(page.locator('#how-i-work')).toBeVisible()
            await expect(page.locator('#my-plan ol.timeline > li')).toHaveCount(5)
            await expect(page.locator('#about-cta')).toBeVisible()

            const renderedPeriods = await page.locator('.timeline-item__period').allTextContents()
            expect(renderedPeriods.map((period) => periods.find((year) => period.includes(year)))).toEqual(periods)

            const viewport = await page.evaluate(() => ({
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth
            }))
            expect(
                viewport.scrollWidth,
                `${locale} About at ${width}px should not overflow horizontally`
            ).toBeLessThanOrEqual(viewport.clientWidth)

            const intro = await page.locator('.about-intro__copy').boundingBox()
            const introMedia = await page.locator('.about-intro__media').boundingBox()
            const workflow = await page.locator('.about-workflow__copy').boundingBox()
            const workflowMedia = await page.locator('.about-workflow__media').boundingBox()
            expect(intro).not.toBeNull()
            expect(introMedia).not.toBeNull()
            expect(workflow).not.toBeNull()
            expect(workflowMedia).not.toBeNull()

            if (width < 768) {
                expect(intro!.y).toBeLessThan(introMedia!.y)
                expect(workflow!.y).toBeLessThan(workflowMedia!.y)
            } else {
                expect(intro!.x + intro!.width).toBeLessThan(introMedia!.x)
                expect(workflowMedia!.x + workflowMedia!.width).toBeLessThan(workflow!.x)
            }

            if (locale === 'vi') {
                const headingLineHeight = await page.getByRole('heading', {level: 1}).evaluate((heading) => {
                    const style = getComputedStyle(heading)
                    return Number.parseFloat(style.lineHeight) / Number.parseFloat(style.fontSize)
                })
                expect(headingLineHeight).toBeGreaterThanOrEqual(1.55)
                await expect(page.locator('.timeline-item h3').first()).toContainText('Khoa học máy tính')
            }
        }
    }

    expect(browserErrors, 'About should not log console, hydration, or page errors').toEqual([])
})

test('About contact action, locale switch, redirect, and optional CV behave cleanly', async ({page, request}) => {
    await page.setViewportSize({width: 1280, height: 900})
    await page.goto('/about')
    await expect(page).toHaveURL(/\/en\/about$/)

    await page.getByRole('button', {name: 'VI', exact: true}).click()
    await expect(page).toHaveURL(/\/vi\/about$/)
    await page.getByRole('button', {name: 'EN', exact: true}).click()
    await expect(page).toHaveURL(/\/en\/about$/)

    await page.locator('.about-cta__actions').getByRole('link', {name: 'Contact me'}).click()
    await expect(page).toHaveURL(/\/en\/contact$/)
    await page.goto('/vi/about')
    await page.locator('.about-cta__actions').getByRole('link', {name: 'Liên hệ với mình'}).click()
    await expect(page).toHaveURL(/\/vi\/contact$/)

    await page.goto('/en/about')
    const cvLink = page.locator('.about-cta__actions a').filter({hasText: 'View CV'})
    if (profile.cvPath) {
        await expect(cvLink).toHaveAttribute('href', profile.cvPath)
        const cvResponse = await request.get(profile.cvPath)
        expect(cvResponse.status(), 'an offered CV must resolve').toBe(200)
    } else {
        await expect(cvLink).toHaveCount(0)
    }

    const invalidLinks = await page
        .locator('a')
        .evaluateAll((anchors) =>
            anchors
                .map((anchor) => anchor.getAttribute('href'))
                .filter((href) => href === null || href.trim() === '' || href === '#')
        )
    expect(invalidLinks).toEqual([])
})

test('About passes Axe in both locales and color schemes', async ({page}) => {
    for (const locale of locales) {
        for (const colorScheme of ['light', 'dark'] as const) {
            await page.setViewportSize({width: 1280, height: 900})
            await page.emulateMedia({colorScheme})
            await page.goto(`/${locale}/about`)
            await page.evaluate(() => document.fonts.ready)

            const results = await new AxeBuilder({page}).analyze()
            const serious = results.violations.filter(
                (violation) => violation.impact === 'serious' || violation.impact === 'critical'
            )
            expect(
                serious,
                `${locale} About in ${colorScheme} mode: ${JSON.stringify(
                    serious.map(({id, impact, nodes}) => ({id, impact, nodes: nodes.length}))
                )}`
            ).toEqual([])
        }
    }
})

test('About keeps the static media composition still with reduced motion enabled', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/en/about')
    const result = await page.locator('.about-intro__media').evaluate((media) => ({
        preference: matchMedia('(prefers-reduced-motion: reduce)').matches,
        transform: getComputedStyle(media).transform,
        animations: media.getAnimations().length
    }))
    expect(result.preference).toBe(true)
    expect(result.transform).not.toBe('none')
    expect(result.animations).toBe(0)
})
