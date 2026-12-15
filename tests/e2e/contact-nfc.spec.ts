import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

const locales = ['en', 'vi'] as const
const socialChannels = [
    {
        label: 'Email',
        href: 'mailto:tincute656@gmail.com',
        external: false
    },
    {
        label: 'GitHub',
        href: 'https://github.com/tincute656-byte',
        external: true
    },
    {
        label: 'Facebook',
        href: 'https://www.facebook.com/share/1HWtV9WBpg/?mibextid=wwXIfr',
        external: true
    },
    {
        label: 'Instagram',
        href: 'https://www.instagram.com/_xuantinnn?lqvp=MTlhbWdmOGMxOGNzaA%3D%3D&utm_source=qr',
        external: true
    }
] as const

test('the NFC entry URL always redirects to the English contact page', async ({page, request}) => {
    const response = await request.get('/contact', {
        headers: {'Accept-Language': 'vi-VN,vi;q=0.9'},
        maxRedirects: 0
    })

    expect(response.status()).toBe(307)
    expect(response.headers().location).toBe('/en/contact')
    await page.goto('/contact')
    await expect(page).toHaveURL(/\/en\/contact$/)
})

test('both contact locales expose the NFC card and accessible contact channels', async ({page}) => {
    const browserErrors: string[] = []
    page.on('pageerror', (error) => browserErrors.push(error.message))
    page.on('console', (message) => {
        if (message.type() === 'error') browserErrors.push(message.text())
    })

    for (const locale of locales) {
        await page.setViewportSize({width: 390, height: 844})
        await page.goto(`/${locale}/contact`)
        await page.waitForLoadState('networkidle')
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        await expect(page.locator('.profile-card')).toBeVisible()
        await expect(page.locator('.profile-card .media-frame--portrait')).toHaveAttribute(
            'class',
            /media-frame--portrait/
        )
        await expect(page.locator('.profile-card').getByRole('heading', {level: 2})).toHaveText(
            locale === 'en' ? 'Doan Xuan Tin' : 'Đoàn Xuân Tín'
        )
        await expect(page.locator('.profile-card__availability')).toContainText('Software Engineer')

        const saveContact = page.locator('.profile-card__actions a')
        await expect(saveContact).toHaveAttribute('href', '/contact.vcf')
        await expect(saveContact).toHaveAttribute('download', 'doan-xuan-tin.vcf')
        const tapTarget = await saveContact.boundingBox()
        expect(tapTarget?.width).toBeGreaterThanOrEqual(44)
        expect(tapTarget?.height).toBeGreaterThanOrEqual(44)
        await expect(page.locator('.profile-card__actions a[href^="/files/"]')).toHaveCount(0)

        const channels = page.locator('.contact-panel')
        for (const channel of socialChannels) {
            const link = channels.getByRole('link', {name: new RegExp(`^${channel.label}`)})
            await expect(link).toHaveAttribute('href', channel.href)
            await expect(link).toHaveAccessibleName(new RegExp(`^${channel.label}`))
            if (channel.external) {
                await expect(link).toHaveAttribute('target', '_blank')
                await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
            }
        }

        await page.getByRole('button', {name: locale === 'en' ? 'Open navigation menu' : 'Mở menu điều hướng'}).click()
        const nextLocale = locale === 'en' ? 'vi' : 'en'
        const languageButton = page.getByRole('dialog').locator(`.language-switcher button[lang="${nextLocale}"]`)
        await languageButton.focus()
        await page.keyboard.press('Enter')
        await expect(page).toHaveURL(new RegExp(`/${nextLocale}/contact$`))
        await expect(page.locator('html')).toHaveAttribute('lang', nextLocale)
    }

    expect(browserErrors, 'contact pages should have no console, hydration, or runtime errors').toEqual([])
})

test('the Contact page has no horizontal overflow at supported viewport widths', async ({page}) => {
    test.setTimeout(180_000)

    for (const locale of locales) {
        for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
            await page.setViewportSize({width, height: 844})
            await page.goto(`/${locale}/contact`)
            const viewport = await page.evaluate(() => ({
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth
            }))
            expect(
                viewport.scrollWidth,
                `${locale} contact at ${width}px should not overflow horizontally`
            ).toBeLessThanOrEqual(viewport.clientWidth)
        }
    }
})

test('Contact passes Axe serious and critical checks in both locales and themes', async ({page}) => {
    test.setTimeout(90_000)
    for (const locale of locales) {
        for (const colorScheme of ['light', 'dark'] as const) {
            await page.emulateMedia({colorScheme})
            await page.goto(`/${locale}/contact`)
            const results = await new AxeBuilder({page}).analyze()
            const serious = results.violations.filter(
                (violation) => violation.impact === 'serious' || violation.impact === 'critical'
            )
            expect(
                serious,
                `${locale} ${colorScheme} serious/critical violations: ${JSON.stringify(
                    serious.map(({id, impact, nodes}) => ({id, impact, nodes: nodes.length}))
                )}`
            ).toEqual([])
        }
    }
})
