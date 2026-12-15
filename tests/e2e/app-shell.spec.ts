import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

const routes = ['/', '/projects', '/about', '/contact'] as const
const responsiveWidths = [320, 390, 768, 1024, 1280, 1440] as const

test('the shell stays responsive and localized across all routes', async ({page}) => {
    test.setTimeout(180_000)
    const browserErrors: string[] = []
    page.on('pageerror', (error) => browserErrors.push(error.message))
    page.on('console', (message) => {
        if (message.type() === 'error') browserErrors.push(message.text())
    })

    for (const locale of ['en', 'vi'] as const) {
        for (const width of responsiveWidths) {
            await page.setViewportSize({width, height: 900})
            await page.goto(`/${locale}`)
            await expect(page.locator('main#main-content')).toBeVisible()
            await expect(page.locator('html')).toHaveAttribute('lang', locale)
            const viewport = await page.evaluate(() => ({
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth
            }))
            expect(viewport.scrollWidth, `${locale} home at ${width}px should not overflow`).toBeLessThanOrEqual(
                viewport.clientWidth
            )
            if (locale === 'vi') {
                const headingLineHeight = await page.locator('h1').evaluate((heading) => {
                    const style = getComputedStyle(heading)
                    return Number.parseFloat(style.lineHeight) / Number.parseFloat(style.fontSize)
                })
                expect(headingLineHeight).toBeGreaterThanOrEqual(1.55)
            }
        }

        for (const route of routes.slice(1)) {
            for (const width of [390, 1280]) {
                await page.setViewportSize({width, height: 900})
                await page.goto(`/${locale}${route}`)
                await expect(page.locator('main#main-content')).toBeVisible()
                await expect(page.locator('html')).toHaveAttribute('lang', locale)
                const viewport = await page.evaluate(() => ({
                    scrollWidth: document.documentElement.scrollWidth,
                    clientWidth: document.documentElement.clientWidth
                }))
                expect(viewport.scrollWidth, `${locale}${route} at ${width}px should not overflow`).toBeLessThanOrEqual(
                    viewport.clientWidth
                )
            }
        }
    }

    expect(browserErrors, 'no browser console or hydration errors').toEqual([])
})

test('mobile menu traps focus, closes with Escape, and restores focus and scrolling', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844})
    await page.goto('/en/projects')
    await page.waitForLoadState('networkidle')
    const trigger = page.locator('.mobile-menu-trigger')

    await trigger.focus()
    await page.keyboard.press('Enter')
    const dialog = page.getByRole('dialog', {name: 'Site navigation'})
    await expect(dialog).toBeVisible()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(dialog.getByRole('button', {name: 'Close navigation menu'})).toBeFocused()
    expect(await page.locator('body').evaluate((body) => getComputedStyle(body).overflow)).toBe('hidden')

    await page.keyboard.press('Shift+Tab')
    await expect(dialog.locator('.language-switcher button[lang="vi"]')).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(dialog.getByRole('button', {name: 'Close navigation menu'})).toBeFocused()
    await page.keyboard.press('Escape')

    await expect(dialog).toBeHidden()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(trigger).toBeFocused()
    expect(await page.locator('body').evaluate((body) => body.style.overflow)).toBe('')

    await page.keyboard.press('Space')
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Tab')
    await expect(dialog.getByRole('link', {name: 'Home'})).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/en$/)
    await expect(dialog).toBeHidden()
})

test('mobile menu also closes on backdrop click', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844})
    await page.goto('/vi')
    await page.waitForLoadState('networkidle')
    await page.getByRole('button', {name: 'Mở menu điều hướng'}).click()
    const dialog = page.getByRole('dialog', {name: 'Điều hướng trang'})
    await expect(dialog).toBeVisible()
    await page.locator('.mobile-menu-backdrop').click({position: {x: 1, y: 500}})
    await expect(dialog).toBeHidden()
    await expect(page.getByRole('button', {name: 'Mở menu điều hướng'})).toBeFocused()
})

test('language switching preserves route, query parameters, and hash in both directions', async ({page}) => {
    await page.setViewportSize({width: 1024, height: 900})
    await page.goto('/en/projects?sort=recent&page=2#wordsprint')
    await page.waitForLoadState('networkidle')
    const projectsLink = page
        .getByRole('navigation', {name: 'Primary navigation'})
        .getByRole('link', {name: 'Projects'})
    await expect(projectsLink).toHaveAttribute('aria-current', 'page')
    await page.getByRole('button', {name: 'VI', exact: true}).focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/vi\/projects\?sort=recent&page=2#wordsprint$/)
    await expect(page.locator('.project-entry--active').first()).toHaveAttribute('id', 'wordsprint')

    await page.getByRole('button', {name: 'EN', exact: true}).focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/en\/projects\?sort=recent&page=2#wordsprint$/)
    await expect(page.locator('.project-entry--active').first()).toHaveAttribute('id', 'wordsprint')

    await page.getByRole('navigation', {name: 'Navigation', exact: true}).getByRole('link', {name: 'About'}).focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/en\/about$/)
})

test('Back to top returns focus and respects reduced motion', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844})
    await page.goto('/en/contact')
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => {
        ;(window as Window & {scrollCalls?: ScrollToOptions[]}).scrollCalls = []
        const originalScrollTo = window.scrollTo.bind(window)
        window.scrollTo = ((options: ScrollToOptions) => {
            ;(window as Window & {scrollCalls?: ScrollToOptions[]}).scrollCalls?.push(options)
            originalScrollTo(options)
        }) as typeof window.scrollTo
        window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'})
    })

    await page.emulateMedia({reducedMotion: 'no-preference'})
    const backToTop = page.getByRole('button', {name: 'Back to top'})
    await backToTop.focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('.skip-link')).toBeFocused()
    expect(
        await page.evaluate(() => (window as Window & {scrollCalls?: ScrollToOptions[]}).scrollCalls?.at(-1)?.behavior)
    ).toBe('smooth')

    await page.evaluate(() => window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'}))
    await page.emulateMedia({reducedMotion: 'reduce'})
    await backToTop.focus()
    await page.keyboard.press('Space')
    await expect(page.locator('.skip-link')).toBeFocused()
    expect(
        await page.evaluate(() => (window as Window & {scrollCalls?: ScrollToOptions[]}).scrollCalls?.at(-1)?.behavior)
    ).toBe('auto')
})

test('button hover, keyboard focus, active press, disabled appearance, and anchor validity', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})
    await page.goto('/en')
    await page.waitForLoadState('networkidle')
    const button = page.locator('.hero-footer .button--primary')
    await button.hover()
    await expect(button).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    await button.evaluate(async (element) =>
        Promise.all(element.getAnimations().map((animation) => animation.finished))
    )

    await page.keyboard.press('Tab')
    await button.focus()
    expect(await button.evaluate((element) => element.matches(':focus-visible'))).toBe(true)
    await expect(button).toHaveCSS('outline-style', 'solid')

    const beforePress = await button.evaluate((element) => getComputedStyle(element).transform)
    await page.mouse.down()
    await button.evaluate(async (element) =>
        Promise.all(element.getAnimations().map((animation) => animation.finished))
    )
    const activeTransform = await button.evaluate((element) => getComputedStyle(element).transform)
    expect(activeTransform).not.toBe(beforePress)
    await page.mouse.up()

    const disabledStyles = await page.evaluate(() => {
        const disabledLink = document.createElement('span')
        disabledLink.className = 'button button--primary button--medium'
        disabledLink.setAttribute('aria-disabled', 'true')
        disabledLink.textContent = 'Unavailable'
        document.body.append(disabledLink)
        const disabledButton = document.createElement('button')
        disabledButton.className = 'button button--secondary button--medium'
        disabledButton.disabled = true
        disabledButton.textContent = 'Unavailable'
        document.body.append(disabledButton)
        return [disabledLink, disabledButton].map((element) => ({
            cursor: getComputedStyle(element).cursor,
            opacity: getComputedStyle(element).opacity
        }))
    })
    expect(disabledStyles).toEqual([
        {cursor: 'not-allowed', opacity: '0.55'},
        {cursor: 'not-allowed', opacity: '0.55'}
    ])
    await expect(page.locator('a[href="#"]')).toHaveCount(0)
})

test('rendered components keep readable contrast in light, dark, and nested light themes', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})
    await page.goto('/en')
    await page.evaluate(() => {
        const sources = [
            '.page--home .button--primary',
            '.page--home .hero-copy .badge',
            '.navbar__desktop',
            '.project-card',
            '#footer'
        ]
        const cloneInto = (zone: HTMLElement) => {
            for (const selector of sources) {
                const source = document.querySelector<HTMLElement>(selector)
                if (!source) continue
                const clone = source.cloneNode(true) as HTMLElement
                clone.removeAttribute('id')
                clone.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'))
                zone.append(clone)
            }
        }
        const addZone = (parent: HTMLElement, theme: 'light' | 'dark') => {
            const zone = document.createElement('section')
            zone.dataset.theme = theme
            zone.dataset.contrastZone = theme
            zone.style.backgroundColor = 'var(--bg-page)'
            zone.style.color = 'var(--text-primary)'
            zone.style.padding = 'var(--space-4)'
            cloneInto(zone)
            parent.append(zone)
            return zone
        }
        const light = addZone(document.body, 'light')
        const dark = addZone(document.body, 'dark')
        addZone(dark, 'light').dataset.contrastZone = 'nested-light'
        const fixture = document.createElement('div')
        fixture.id = 'component-contrast-fixtures'
        fixture.append(light, dark)
        document.body.append(fixture)
    })

    const contrastResults = await page
        .locator('#component-contrast-fixtures [data-contrast-zone]')
        .evaluateAll((zones) => {
            function rgba(color: string): [number, number, number, number] {
                const values = color.match(/[\d.]+/g)?.map(Number) ?? []
                return [values[0] ?? 0, values[1] ?? 0, values[2] ?? 0, values[3] ?? 1]
            }
            function backgroundColor(element: Element) {
                const layers: [number, number, number, number][] = []
                let current: Element | null = element
                while (current) {
                    const color = rgba(getComputedStyle(current).backgroundColor)
                    if (color[3] > 0) layers.push(color)
                    current = current.parentElement
                }
                let result: [number, number, number] = [255, 255, 255]
                for (const [red, green, blue, alpha] of layers.reverse()) {
                    result = [
                        red * alpha + result[0] * (1 - alpha),
                        green * alpha + result[1] * (1 - alpha),
                        blue * alpha + result[2] * (1 - alpha)
                    ]
                }
                return result
            }
            function luminance([red, green, blue]: number[]) {
                const linear = [red, green, blue].map((value) => {
                    const channel = value / 255
                    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
                })
                return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
            }
            function ratio(foreground: number[], background: number[]) {
                const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
                return (values[0] + 0.05) / (values[1] + 0.05)
            }

            return zones.map((zone) => {
                const components = [
                    ...Array.from(zone.querySelectorAll('.button--primary'), (element) => ['primary button', element]),
                    ...Array.from(zone.querySelectorAll('.badge'), (element) => ['badge', element]),
                    ...Array.from(zone.querySelectorAll('.tag'), (element) => ['tag', element]),
                    ...Array.from(zone.querySelectorAll('.navbar__desktop > a[aria-current="page"]'), (element) => [
                        'active navigation link',
                        element
                    ]),
                    ...Array.from(zone.querySelectorAll('.site-footer__muted'), (element) => [
                        'footer metadata',
                        element
                    ]),
                    ...Array.from(zone.querySelectorAll('.project-card h3'), (element) => ['project title', element])
                ] as [string, Element][]
                return {
                    theme: (zone as HTMLElement).dataset.contrastZone,
                    components: components.map(([name, element]) => ({
                        name,
                        ratio: ratio(rgba(getComputedStyle(element).color).slice(0, 3), backgroundColor(element))
                    }))
                }
            })
        })

    expect(contrastResults).toHaveLength(3)
    for (const zone of contrastResults) {
        expect(zone.components.length, `${zone.theme} should include rendered components`).toBeGreaterThan(4)
        for (const component of zone.components) {
            expect(component.ratio, `${zone.theme} ${component.name} contrast`).toBeGreaterThanOrEqual(4.5)
        }
    }

    const accessibility = await new AxeBuilder({page}).include('#component-contrast-fixtures').analyze()
    const serious = accessibility.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical'
    )
    expect(
        serious,
        JSON.stringify(
            serious.map(({id, impact, description, nodes}) => ({id, impact, description, nodes: nodes.length}))
        )
    ).toEqual([])
})
