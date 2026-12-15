import {expect, test} from '@playwright/test'

const locales = ['en', 'vi'] as const
const socialLinks = [
    {key: 'email', href: 'mailto:tincute656@gmail.com', external: false},
    {key: 'github', href: 'https://github.com/tincute656-byte', external: true},
    {
        key: 'facebook',
        href: 'https://www.facebook.com/share/1HWtV9WBpg/?mibextid=wwXIfr',
        external: true
    },
    {
        key: 'instagram',
        href: 'https://www.instagram.com/_xuantinnn?lqvp=MTlhbWdmOGMxOGNzaA%3D%3D&utm_source=qr',
        external: true
    }
] as const

test('the Hero and ProfileCard show the new identity and accessible social links in both locales', async ({page}) => {
    for (const locale of locales) {
        const labels = {email: 'Email', github: 'GitHub', facebook: 'Facebook', instagram: 'Instagram'}
        const displayName = locale === 'en' ? 'Doan Xuan Tin' : 'Đoàn Xuân Tín'

        await page.setViewportSize({width: 1280, height: 900})
        await page.goto(`/${locale}`)
        await page.waitForLoadState('networkidle')
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        const heroHeading = page.getByRole('heading', {level: 1})
        await expect(heroHeading).toContainText(displayName)
        await expect(heroHeading.locator('.hero-heading__name')).toHaveText(displayName)
        await expect(heroHeading.locator('small')).toHaveCount(0)
        await expect(page.locator('.hero-copy__subtitle')).toBeVisible()
        await expect(heroHeading).not.toContainText('Nathan Tran')

        const heroSocials = page.locator('.hero-footer .social-links')
        for (const link of socialLinks) {
            const anchor = heroSocials.getByRole('link', {name: labels[link.key], exact: true})
            await expect(anchor).toHaveAttribute('href', link.href)
            await expect(anchor).toHaveAttribute('aria-label', labels[link.key])
            if (link.external) {
                await expect(anchor).toHaveAttribute('target', '_blank')
                await expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
            }
        }

        const footerSocials = page.locator('.site-footer .social-links')
        for (const link of socialLinks) {
            await expect(footerSocials.getByRole('link', {name: labels[link.key], exact: true})).toHaveAttribute(
                'href',
                link.href
            )
        }

        await page.goto(`/${locale}/contact`)
        await page.waitForLoadState('networkidle')
        const profileCard = page.locator('.profile-card')
        await expect(profileCard.getByRole('heading', {level: 2})).toHaveText(displayName)
        await expect(profileCard.locator('.profile-card__native')).toHaveText(
            locale === 'en' ? 'Đoàn Xuân Tín' : 'Doan Xuan Tin'
        )
        const cardSocials = profileCard.locator('.social-links')
        for (const link of socialLinks) {
            const anchor = cardSocials.getByRole('link', {name: labels[link.key], exact: true})
            await expect(anchor).toHaveAttribute('href', link.href)
            await expect(anchor).toHaveAttribute('aria-label', labels[link.key])
            if (link.external) {
                await expect(anchor).toHaveAttribute('target', '_blank')
                await expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
            }
        }

        const contactPanel = page.locator('.contact-panel')
        await expect(contactPanel.locator('a[href="mailto:tincute656@gmail.com"]')).toHaveCount(1)
        await expect(contactPanel.locator('a[href="https://github.com/tincute656-byte"]')).toHaveAttribute(
            'rel',
            'noopener noreferrer'
        )
        for (const link of socialLinks.filter((item) => item.key === 'facebook' || item.key === 'instagram')) {
            const contactLink = contactPanel.getByRole('link', {name: new RegExp(`^${labels[link.key]}`)})
            await expect(contactLink).toHaveAttribute('href', link.href)
            await expect(contactLink).toHaveAccessibleName(new RegExp(`^${labels[link.key]}`))
            await expect(contactLink).toHaveAttribute('target', '_blank')
            await expect(contactLink).toHaveAttribute('rel', 'noopener noreferrer')
        }

        const vcard = await page.request.get('/contact.vcf')
        expect(vcard.status()).toBe(200)
        expect(vcard.headers()['content-disposition']).toContain('doan-xuan-tin.vcf')
        const vcardText = await vcard.text()
        expect(vcard.headers()['content-type']).toBe('text/vcard; charset=utf-8')
        expect(vcard.headers()['cache-control']).toContain('no-store')
        expect(vcard.headers()['x-content-type-options']).toBe('nosniff')
        expect(vcardText).toContain('VERSION:3.0\r\n')
        expect(vcardText).toContain('FN:Đoàn Xuân Tín\r\n')
        expect(vcardText).toContain('N:Đoàn;Tín;Xuân;;\r\n')
        expect(vcardText).toContain('EMAIL;TYPE=INTERNET:tincute656@gmail.com\r\n')
        expect(vcardText).toContain('URL:https://github.com/tincute656-byte')
        expect(vcardText).not.toMatch(/^TEL(?:;|:)/im)
    }
})

test('the Contact social layout stays within 320px to 1920px in both locales', async ({page}) => {
    test.setTimeout(180_000)
    for (const locale of locales) {
        for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
            await page.setViewportSize({width, height: 900})
            await page.goto(`/${locale}/contact`)
            await page.waitForLoadState('networkidle')
            await expect(page.locator('.profile-card .social-links a')).toHaveCount(4)
            const viewport = await page.evaluate(() => ({
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth
            }))
            expect(
                viewport.scrollWidth,
                `${locale} contact social links at ${width}px should not overflow horizontally`
            ).toBeLessThanOrEqual(viewport.clientWidth)
        }
    }
})
