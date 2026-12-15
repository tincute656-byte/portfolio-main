import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

const locales = ['en', 'vi'] as const
const responsiveWidths = [320, 390, 768, 1024, 1280, 1440, 1920] as const

test('Home remains localized and free of horizontal overflow at supported widths', async ({page}) => {
    test.setTimeout(180_000)
    const browserErrors: string[] = []
    page.on('pageerror', (error) => browserErrors.push(error.message))
    page.on('console', (message) => {
        if (message.type() === 'error') browserErrors.push(message.text())
    })

    for (const locale of locales) {
        for (const width of responsiveWidths) {
            await page.setViewportSize({width, height: 900})
            await page.goto(`/${locale}`)
            await page.evaluate(() => document.fonts.ready)
            await expect(page.locator('main#main-content')).toBeVisible()
            await expect(page.locator('html')).toHaveAttribute('lang', locale)
            const heroHeading = page.locator('h1')
            await expect(heroHeading).toContainText(locale === 'en' ? 'Doan Xuan Tin' : 'Đoàn Xuân Tín')
            await expect(heroHeading.locator('.hero-heading__name')).toHaveText(
                locale === 'en' ? 'Doan Xuan Tin' : 'Đoàn Xuân Tín'
            )
            await expect(heroHeading.locator('small')).toHaveCount(0)
            await expect(page.locator('.hero-copy__subtitle')).toContainText(
                locale === 'en' ? 'UTC2 · Ho Chi Minh City' : 'UTC2 · TP. Hồ Chí Minh'
            )
            await expect(page.locator('.hero-copy__subtitle')).toContainText('Software Engineer')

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
                expect(headingLineHeight).toBeGreaterThanOrEqual(1.3)
            }
        }
    }

    expect(browserErrors, 'Home should not log console or hydration errors').toEqual([])
})

test('Hero scroll control moves focus and respects reduced motion', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})
    await page.emulateMedia({reducedMotion: 'no-preference'})
    await page.goto('/en')
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => {
        ;(window as Window & {featuredScrollOptions?: ScrollIntoViewOptions[]}).featuredScrollOptions = []
        HTMLElement.prototype.scrollIntoView = function (options) {
            if (this.id === 'featured-projects') {
                ;(window as Window & {featuredScrollOptions?: ScrollIntoViewOptions[]}).featuredScrollOptions?.push(
                    typeof options === 'boolean' ? {block: options ? 'start' : 'end'} : (options ?? {})
                )
            }
        }
    })

    await page.getByRole('link', {name: 'Scroll to view more'}).click()
    await expect(page).toHaveURL(/\/en#featured-projects$/)
    await expect(page.locator('#featured-projects')).toBeFocused()
    expect(
        await page.evaluate(() =>
            (window as Window & {featuredScrollOptions?: ScrollIntoViewOptions[]}).featuredScrollOptions?.some(
                (options) => options.behavior === 'smooth'
            )
        )
    ).toBe(true)

    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/vi')
    await page.waitForLoadState('networkidle')
    await page.evaluate(() => {
        ;(window as Window & {featuredScrollOptions?: ScrollIntoViewOptions[]}).featuredScrollOptions = []
        HTMLElement.prototype.scrollIntoView = function (options) {
            if (this.id === 'featured-projects') {
                ;(window as Window & {featuredScrollOptions?: ScrollIntoViewOptions[]}).featuredScrollOptions?.push(
                    typeof options === 'boolean' ? {block: options ? 'start' : 'end'} : (options ?? {})
                )
            }
        }
    })

    await page.getByRole('link', {name: 'Cuộn để xem thêm'}).click()
    await expect(page.locator('#featured-projects')).toBeFocused()
    expect(
        await page.evaluate(() =>
            (window as Window & {featuredScrollOptions?: ScrollIntoViewOptions[]}).featuredScrollOptions?.some(
                (options) => options.behavior === 'auto'
            )
        )
    ).toBe(true)
})

test('Portrait layers share the 2:3 stage and callouts remain keyboard-operable', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})

    for (const locale of locales) {
        const labels =
            locale === 'en'
                ? {
                      hat: 'Tip the hat',
                      hi: "Hi, I'm Tín",
                      quips: ['I test the edge cases.', 'Both axes, naturally.', '±1px, then ship.'],
                      tags: ['strict mode', 'both axes', '±1px']
                  }
                : {
                      hat: 'Nâng mũ chào',
                      hi: 'Chào, mình là Tín',
                      quips: [
                          'Mình kiểm tra cả trường hợp biên.',
                          'Cả hai trục, dĩ nhiên rồi.',
                          'Lệch 1 px thì sửa 1 px.'
                      ],
                      tags: ['chế độ nghiêm ngặt', 'cả hai trục', '±1 px']
                  }

        await page.goto(`/${locale}`)
        await page.waitForLoadState('networkidle')
        await expect(page.locator('#stage')).toBeVisible()
        await expect(page.locator('#scene')).toBeVisible()
        await expect(page.locator('#head')).toBeVisible()
        await expect(page.locator('#eraser')).toBeAttached()
        await expect(page.locator('#glasses')).toBeAttached()
        await expect(page.getByRole('button', {name: labels.hat})).toBeVisible()
        await expect(page.locator('.hero-campus-card, .hero-quote-card')).toHaveCount(0)

        const portraitBounds = await page.locator('#scene').boundingBox()
        const noteBounds = await page.locator('.hero-formal-note').boundingBox()
        const calloutBounds = await page.locator('.hero-hi-callout').boundingBox()
        const socialBounds = await page.locator('.hero-footer .social-links').boundingBox()
        if (!portraitBounds || !noteBounds || !calloutBounds || !socialBounds) {
            throw new Error('Portrait and social links should have rendered bounds')
        }
        expect(portraitBounds.width / portraitBounds.height).toBeCloseTo(2 / 3, 2)
        expect(noteBounds.x + noteBounds.width).toBeLessThanOrEqual(portraitBounds.x)
        expect(calloutBounds.x).toBeGreaterThanOrEqual(portraitBounds.x + portraitBounds.width)
        expect(socialBounds.y - (portraitBounds.y + portraitBounds.height)).toBeGreaterThanOrEqual(24)
        for (const layer of ['#head', '#eraser', '#glasses', '#beanie']) {
            await expect(page.locator(layer)).toHaveJSProperty('isConnected', true)
            expect(await page.locator(layer).evaluate((element) => element.closest('#scene')?.id)).toBe('scene')
        }
        await expect(page.locator('#head img')).toHaveAttribute('src', /head-stipple\.png/)
        await expect(page.locator('#headCv')).toHaveAttribute('data-canvas-ready', 'true')
        await expect(page.locator('#headCv')).toHaveCSS('mix-blend-mode', 'multiply')
        const heroStyles = await page.evaluate(() => {
            const greeting = getComputedStyle(document.querySelector('.hero-heading__greeting')!)
            const name = getComputedStyle(document.querySelector('.hero-heading__name')!)
            const greetingButton = getComputedStyle(document.querySelector('#heroHi')!)
            const portrait = getComputedStyle(document.querySelector('#head img')!)
            const canvas = getComputedStyle(document.querySelector('#headCv')!)
            return {
                greetingColor: greeting.color,
                nameColor: name.color,
                greetingBackground: greetingButton.backgroundColor,
                greetingBorderWidth: greetingButton.borderTopWidth,
                greetingBorderColor: greetingButton.borderTopColor,
                greetingWeight: greetingButton.fontWeight,
                portraitOpacity: portrait.opacity,
                canvasOpacity: canvas.opacity
            }
        })
        expect(heroStyles.greetingColor).toBe('rgb(20, 20, 20)')
        expect(heroStyles.nameColor).toBe('rgb(107, 107, 102)')
        expect(heroStyles.greetingBackground).toBe('rgb(255, 255, 255)')
        expect(heroStyles.greetingBorderWidth).toBe('2px')
        expect(heroStyles.greetingBorderColor).toBe('rgb(20, 20, 20)')
        expect(heroStyles.greetingWeight).toBe('700')
        expect(Number(heroStyles.portraitOpacity)).toBeLessThan(0.05)
        expect(Number(heroStyles.canvasOpacity)).toBeGreaterThan(0.95)
        await expect(page.locator('#glasses image')).toHaveAttribute('href', /head-stipple\.png/)
        await expect(page.locator('#head')).toHaveCSS('background-color', 'rgb(255, 255, 255)')

        const hat = page.getByRole('button', {name: labels.hat})
        await hat.click()
        await expect(hat).toHaveAttribute('data-tipped', 'true')
        await hat.focus()
        await page.keyboard.press('Enter')
        await expect(hat).toHaveAttribute('data-tipped', 'true')

        const hi = page.getByRole('button', {name: labels.hi})
        for (const [index, quip] of labels.quips.entries()) {
            await hi.click()
            await expect(page.locator('.hero-quip[aria-live="polite"]')).toHaveText(quip)
            await expect(page.locator('.hero-quip-tag')).toHaveText(labels.tags[index])
        }
    }
})

test('Hero fits the portrait, annotations, social links, and scroll cue on desktop and mobile', async ({page}) => {
    const viewports = [
        {width: 1280, height: 800, locale: 'vi'},
        {width: 1440, height: 900, locale: 'en'},
        {width: 390, height: 844, locale: 'vi'},
        {width: 390, height: 844, locale: 'en'},
        {width: 320, height: 740, locale: 'vi'}
    ] as const

    for (const viewport of viewports) {
        await page.setViewportSize({width: viewport.width, height: viewport.height})
        await page.goto(`/${viewport.locale}`)
        await page.evaluate(() => document.fonts.ready)

        const portraitBounds = await page.locator('#scene').boundingBox()
        const headingBounds = await page.locator('#hero-heading').boundingBox()
        const subtitleBounds = await page.locator('.hero-copy__subtitle').boundingBox()
        const noteBounds = await page.locator('.hero-formal-note').boundingBox()
        const calloutBounds = await page.locator('.hero-hi-callout').boundingBox()
        const socialBounds = await page.locator('.hero-footer .social-links').boundingBox()
        const scrollBounds = await page.locator('.hero-footer .button').boundingBox()
        expect(portraitBounds, 'portrait should have rendered bounds').not.toBeNull()
        expect(headingBounds, 'heading should have rendered bounds').not.toBeNull()
        expect(subtitleBounds, 'subtitle should have rendered bounds').not.toBeNull()
        expect(noteBounds, 'left annotation should have rendered bounds').not.toBeNull()
        expect(calloutBounds, 'hello pill should have rendered bounds').not.toBeNull()
        expect(socialBounds, 'social links should have rendered bounds').not.toBeNull()
        expect(scrollBounds, 'scroll cue should have rendered bounds').not.toBeNull()
        if (
            !portraitBounds ||
            !headingBounds ||
            !subtitleBounds ||
            !noteBounds ||
            !calloutBounds ||
            !socialBounds ||
            !scrollBounds
        ) {
            throw new Error('Hero layout bounds are unavailable')
        }

        expect(headingBounds.y + headingBounds.height).toBeLessThanOrEqual(portraitBounds.y)
        expect(subtitleBounds.y + subtitleBounds.height).toBeLessThanOrEqual(portraitBounds.y)
        if (viewport.width < 768) {
            expect(noteBounds.y).toBeGreaterThanOrEqual(portraitBounds.y + portraitBounds.height)
            expect(calloutBounds.y).toBeGreaterThanOrEqual(portraitBounds.y + portraitBounds.height)
        } else {
            expect(noteBounds.x + noteBounds.width).toBeLessThanOrEqual(portraitBounds.x)
            expect(calloutBounds.x).toBeGreaterThanOrEqual(portraitBounds.x + portraitBounds.width)
        }
        expect(socialBounds.y - (portraitBounds.y + portraitBounds.height)).toBeGreaterThanOrEqual(24)
        expect(scrollBounds.y).toBeGreaterThanOrEqual(socialBounds.y + socialBounds.height)

        const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth)
        expect(documentWidth, `${viewport.locale} home at ${viewport.width}px should not overflow`).toBeLessThanOrEqual(
            viewport.width
        )
    }
})

test('Home hero screenshots cover both languages and requested viewport sizes', async ({page}, testInfo) => {
    for (const locale of locales) {
        for (const viewport of [
            {width: 1280, height: 800, label: 'desktop'},
            {width: 390, height: 844, label: 'mobile'}
        ]) {
            await page.setViewportSize({width: viewport.width, height: viewport.height})
            await page.goto(`/${locale}`)
            await page.evaluate(() => document.fonts.ready)
            await expect(page.locator('#scene')).toBeVisible()
            await page.locator('#head img').evaluate((image: HTMLImageElement) => image.decode())
            await page.screenshot({
                path: testInfo.outputPath(`home-${locale}-${viewport.label}.png`),
                fullPage: true,
                animations: 'disabled'
            })
        }
    }
})

test('Portrait scroll scene progresses into featured projects and falls back for reduced motion', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})
    await page.emulateMedia({reducedMotion: 'no-preference'})
    await page.goto('/en')
    await page.waitForLoadState('networkidle')

    await expect
        .poll(() => page.locator('#stage').evaluate((stage) => getComputedStyle(stage).getPropertyValue('--m')))
        .toBe('0.0000')
    await expect(page.locator('#headCv')).toHaveAttribute('data-canvas-ready', 'true')
    await expect
        .poll(() => page.locator('#headCv').evaluate((canvas) => Number(getComputedStyle(canvas).opacity)))
        .toBeGreaterThan(0.95)

    await page.evaluate(() => {
        const track = document.querySelector<HTMLElement>('.hero-scroll-track')
        const pin = track?.querySelector<HTMLElement>('.hero-scroll-pin')
        if (!track || !pin) throw new Error('Hero scroll track is missing')
        const range = Math.max(1, track.offsetHeight - pin.offsetHeight)
        const documentTop = window.scrollY + track.getBoundingClientRect().top
        window.scrollTo(0, documentTop + range * 0.92)
    })

    await expect
        .poll(() =>
            page
                .locator('#stage')
                .evaluate((stage) => Number.parseFloat(getComputedStyle(stage).getPropertyValue('--m')))
        )
        .toBeGreaterThan(0.8)
    await expect
        .poll(() => page.locator('#head img').evaluate((image) => Number(getComputedStyle(image).opacity)))
        .toBeGreaterThan(0.8)
    await expect
        .poll(() => page.locator('#headCv').evaluate((canvas) => Number(getComputedStyle(canvas).opacity)))
        .toBeLessThan(0.2)
    const inverseTransforms = await page.locator('#stage').evaluate((stage) => {
        const style = getComputedStyle(stage)
        return {
            glassesY: Number.parseFloat(style.getPropertyValue('--glasses-y')),
            inverseY: Number.parseFloat(style.getPropertyValue('--glasses-y-inverse')),
            glassesRotate: Number.parseFloat(style.getPropertyValue('--glasses-rotate')),
            inverseRotate: Number.parseFloat(style.getPropertyValue('--glasses-rotate-inverse'))
        }
    })
    expect(inverseTransforms.glassesY + inverseTransforms.inverseY).toBeCloseTo(0, 1)
    expect(inverseTransforms.glassesRotate + inverseTransforms.inverseRotate).toBeCloseTo(0, 1)
    expect(
        await page.locator('#featured-projects').evaluate((section) => section.getBoundingClientRect().top)
    ).toBeLessThan(500)

    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.goto('/vi')
    await page.waitForLoadState('networkidle')
    await expect
        .poll(() => page.locator('.hero-scroll-pin').evaluate((pin) => getComputedStyle(pin).position))
        .toBe('relative')
    expect(
        await page.locator('.hero-scroll-track').evaluate((track) => track.getBoundingClientRect().height)
    ).toBeLessThan(1800)
    await expect(page.locator('#hero-heading')).toBeVisible()
    await expect(page.getByRole('button', {name: 'Nâng mũ chào'})).toBeVisible()
})

test('Featured deck supports controls, keyboard, pointer drag, and horizontal trackpad input', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})
    await page.goto('/en')
    await page.waitForLoadState('networkidle')
    const deck = page.locator('.featured-deck')
    const next = page.getByRole('button', {name: 'Next project'})
    const previous = page.getByRole('button', {name: 'Previous project'})

    await expect(deck).toHaveAttribute('data-active-project-id', 'wordsprint')
    await expect(deck.locator('.featured-deck__active a')).toHaveAttribute('href', '/en/projects#wordsprint')
    await next.click()
    await expect(deck).toHaveAttribute('data-active-project-id', 'personal-portfolio')
    await expect(deck.locator('.featured-deck__active a')).toHaveAttribute('href', '/en/projects#personal-portfolio')
    await expect(page.getByRole('status')).toHaveText('Project 2 of 2: Personal Portfolio')

    await deck.focus()
    await page.keyboard.press('ArrowLeft')
    await expect(deck).toHaveAttribute('data-active-project-id', 'wordsprint')
    await page.keyboard.press('ArrowLeft')
    await expect(deck).toHaveAttribute('data-active-project-id', 'personal-portfolio')
    await page.keyboard.press('ArrowRight')
    await expect(deck).toHaveAttribute('data-active-project-id', 'wordsprint')

    await next.click()
    await expect(deck).toHaveAttribute('data-active-project-id', 'personal-portfolio')
    await previous.click()
    await expect(deck).toHaveAttribute('data-active-project-id', 'wordsprint')

    await deck.scrollIntoViewIfNeeded()
    const activeCard = await deck.locator('.featured-deck__active').boundingBox()
    expect(activeCard).not.toBeNull()
    if (!activeCard) throw new Error('Active project card is missing')
    const pointerX = activeCard.x + activeCard.width / 2
    const pointerY = activeCard.y + activeCard.height / 2
    await page.mouse.move(pointerX, pointerY)
    await page.mouse.down()
    await page.mouse.move(pointerX, pointerY + 96, {steps: 4})
    await page.mouse.up()
    await expect(deck).toHaveAttribute('data-active-project-id', 'wordsprint')

    await page.mouse.move(pointerX, pointerY)
    await page.mouse.down()
    await page.mouse.move(pointerX - 96, pointerY, {steps: 4})
    await page.mouse.up()
    await expect(deck).toHaveAttribute('data-active-project-id', 'personal-portfolio')

    await deck.evaluate((element) =>
        element.dispatchEvent(new WheelEvent('wheel', {deltaX: 72, deltaY: 0, bubbles: true, cancelable: true}))
    )
    await expect(deck).toHaveAttribute('data-active-project-id', 'wordsprint')

    await page.emulateMedia({reducedMotion: 'reduce'})
    await next.click()
    await expect(deck).toHaveAttribute('data-active-project-id', 'personal-portfolio')
})

test('touch swipe changes slides without turning vertical movement into deck navigation', async ({browser}) => {
    const context = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true})
    const page = await context.newPage()
    try {
        await page.goto('/en')
        await page.waitForLoadState('networkidle')
        const deck = page.locator('.featured-deck')
        await deck.scrollIntoViewIfNeeded()
        const activeCard = await deck.locator('.featured-deck__active').boundingBox()
        expect(activeCard).not.toBeNull()
        if (!activeCard) throw new Error('Active project card is missing')
        const cdp = await context.newCDPSession(page)
        const startX = Math.round(activeCard.x + activeCard.width / 2)
        const startY = Math.round(activeCard.y + activeCard.height / 2)

        await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchStart',
            touchPoints: [{x: startX, y: startY, id: 1}]
        })
        await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchMove',
            touchPoints: [{x: startX - 90, y: startY, id: 1}]
        })
        await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []})
        await expect(deck).toHaveAttribute('data-active-project-id', 'personal-portfolio')

        await page.getByRole('button', {name: 'Previous project'}).click()
        await expect(deck).toHaveAttribute('data-active-project-id', 'wordsprint')
        const currentCard = await deck.locator('.featured-deck__active').boundingBox()
        expect(currentCard).not.toBeNull()
        if (!currentCard) throw new Error('Active project card is missing')
        const verticalX = Math.round(currentCard.x + currentCard.width / 2)
        const verticalY = Math.round(currentCard.y + currentCard.height / 2)

        await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchStart',
            touchPoints: [{x: verticalX, y: verticalY, id: 1}]
        })
        await cdp.send('Input.dispatchTouchEvent', {
            type: 'touchMove',
            touchPoints: [{x: verticalX, y: verticalY + 80, id: 1}]
        })
        await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []})
        await expect(deck).toHaveAttribute('data-active-project-id', 'wordsprint')
        await cdp.detach()
    } finally {
        await context.close()
    }
})

test('featured project links and section CTAs keep their locale', async ({page}) => {
    for (const locale of locales) {
        const labels =
            locale === 'en'
                ? {view: 'View project', next: 'Next project', all: 'View all projects', about: 'More about me'}
                : {view: 'Xem dự án', next: 'Dự án tiếp theo', all: 'Xem tất cả dự án', about: 'Tìm hiểu thêm'}
        await page.setViewportSize({width: 1280, height: 900})
        await page.goto(`/${locale}`)
        await page.waitForLoadState('networkidle')
        const deck = page.locator('.featured-deck')
        await expect(deck.locator('.featured-deck__active a')).toHaveAttribute('href', `/${locale}/projects#wordsprint`)
        await page.getByRole('button', {name: labels.next}).click()
        await expect(deck.locator('.featured-deck__active a')).toHaveAttribute(
            'href',
            `/${locale}/projects#personal-portfolio`
        )
        await page.getByRole('link', {name: labels.view}).click()
        await expect(page).toHaveURL(new RegExp(`/${locale}/projects#personal-portfolio$`))
        await expect(page.locator('main#main-content')).toBeVisible()

        await page.goto(`/${locale}`)
        await page.waitForLoadState('networkidle')
        await page.getByRole('link', {name: labels.all}).click()
        await expect(page).toHaveURL(new RegExp(`/${locale}/projects$`))
        await expect(page.locator('main#main-content')).toBeVisible()

        await page.goto(`/${locale}`)
        await page.waitForLoadState('networkidle')
        await page.getByRole('link', {name: labels.about}).click()
        await expect(page).toHaveURL(new RegExp(`/${locale}/about$`))
        await expect(page.locator('main#main-content')).toBeVisible()
    }
})

test('Home passes serious and critical Axe checks in light, dark, and nested themes', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 900})
    await page.emulateMedia({reducedMotion: 'reduce'})
    for (const locale of locales) {
        await page.goto(`/${locale}`)
        await page.waitForLoadState('networkidle')
        const violations = []

        violations.push(await new AxeBuilder({page}).analyze())

        await page.locator('main#main-content').evaluate((main) => {
            ;(main as HTMLElement).dataset.theme = 'dark'
            ;(main as HTMLElement).style.backgroundColor = 'var(--bg-page)'
            ;(main as HTMLElement).style.color = 'var(--text-primary)'
        })
        violations.push(await new AxeBuilder({page}).analyze())

        await page.locator('.home-about__copy').evaluate((copy) => {
            const element = copy as HTMLElement
            element.dataset.theme = 'light'
            element.style.backgroundColor = 'var(--bg-container-high)'
            element.style.padding = 'var(--space-6)'
            element.style.borderRadius = 'var(--shape-md)'
        })
        violations.push(await new AxeBuilder({page}).analyze())

        for (const result of violations) {
            const serious = result.violations.filter(
                (violation) => violation.impact === 'serious' || violation.impact === 'critical'
            )
            expect(
                serious,
                `${locale} ${JSON.stringify(serious.map(({id, impact, nodes}) => ({id, impact, nodes: nodes.length})))}`
            ).toEqual([])
        }
    }
})
