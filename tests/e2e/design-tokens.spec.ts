import {expect, test} from '@playwright/test'

test.beforeEach(async ({page}) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await expect(page.locator('main#main-content')).toBeVisible()
    // Exercise the app's compiled Tailwind utilities without adding a public test route.
    await page.evaluate(() => {
        const sample = document.createElement('div')
        sample.id = 'tokens'
        sample.innerHTML = `
            <h1 class="text-display-lg overflow-hidden">Ấ Ồ Ử ự<br>ự Ử Ồ Ấ</h1>
            <h2 class="text-headline-lg overflow-hidden">Ấ Ồ Ử ự<br>ự Ử Ồ Ấ</h2>
            <code class="font-mono" lang="en">page.tsx</code>
            <span class="text-mono-sm" lang="vi">01 · Dữ liệu</span>
            <span class="text-annotation">Note</span>
            <div class="grid grid-cols-comparison gap-comparison"><div></div></div>
            <div class="bg-canvas text-ink"></div>
            <section data-theme="dark">
                <div class="bg-canvas text-ink"></div>
                <section data-theme="light"><div class="bg-canvas text-ink"></div></section>
                <div class="rounded-card p-card-inset shadow-overlay"><div class="rounded-card-inner"></div></div>
            </section>
            <div class="transition-opacity"></div>
            <div class="duration-(--motion-accordion-duration)"></div>
            <div class="duration-(--motion-lift-duration)"></div>
            <div class="duration-(--motion-enter-duration) delay-sequence" style="--item-index: 1"></div>
        `
        document.body.prepend(sample)
        document.documentElement.lang = 'en'
        return document.fonts.ready.then(() => undefined)
    })
})

test('the system theme applies until overridden by a section in either language', async ({page}) => {
    const surfaces = page.locator('#tokens .bg-canvas')
    const light = ['rgb(244, 244, 244)', 'rgb(31, 30, 28)']
    const dark = [...light].reverse()
    for (const lang of ['en', 'vi']) {
        await page.evaluate((lang) => (document.documentElement.lang = lang), lang)
        for (const colorScheme of ['light', 'dark'] as const) {
            await page.emulateMedia({colorScheme})
            const colors = await surfaces.evaluateAll((elements) =>
                elements.map((element) => {
                    const {backgroundColor, color} = getComputedStyle(element)
                    return [backgroundColor, color]
                })
            )
            expect(colors).toEqual([colorScheme === 'light' ? light : dark, dark, light])
        }
    }
})

test('both monospace utilities load JetBrains Mono for English and Vietnamese', async ({page}) => {
    const index = page.locator('#tokens .text-mono-sm')
    await expect(index).toHaveCSS('font-size', '12px')
    await expect(index).toHaveCSS('line-height', '15px')
    await expect(index).toHaveCSS('font-weight', '500')
    await expect(index).toHaveCSS('letter-spacing', '0.5px')

    for (const sample of [page.locator('#tokens .font-mono'), index]) {
        await expect(sample).toHaveCSS('font-family', /JetBrains[ _]Mono/i)
        const loaded = await sample.evaluate(async (el) => {
            const {fontFamily, fontWeight, fontSize} = getComputedStyle(el)
            const font = `${fontWeight} ${fontSize} ${fontFamily.split(',')[0]}`
            // Probe the Vietnamese subset without letting the Latin digits satisfy the check.
            const faces = await document.fonts.load(font, el.matches(':lang(vi)') ? 'ữệ' : el.textContent)
            return faces.length > 0
        })
        expect(loaded).toBe(true)
    }
})

test('headings follow the type scale and allow room for Vietnamese accents', async ({page}) => {
    const sample = page.locator('#tokens')
    await expect(sample.locator('h1')).toHaveCSS('font-family', /Inter/i)
    await expect(sample.locator('.text-annotation')).toHaveCSS('font-family', /Caveat/i)
    for (const [width, display, headline] of [
        [390, [32, 36, -1], [28, 34, -0.75]],
        [800, [52, 56, -1.75], [38, 44.5, -1.125]],
        [1280, [72, 76, -2.5], [48, 55, -1.5]]
    ] as const) {
        await page.setViewportSize({width, height: 900})
        await page.evaluate(() => (document.documentElement.lang = 'en'))
        const metrics = await sample.locator('h1, h2').evaluateAll((headings) =>
            headings.map((heading) => {
                const {fontSize, lineHeight, letterSpacing, fontWeight} = getComputedStyle(heading)
                return [fontSize, lineHeight, letterSpacing, fontWeight].map(parseFloat)
            })
        )
        expect(metrics).toEqual([
            [...display, 500],
            [...headline, 500]
        ])

        await page.evaluate(() => (document.documentElement.lang = 'vi'))
        const leading = await sample.locator('h1, h2').evaluateAll((headings) =>
            headings.map((heading) => {
                const {fontSize, lineHeight} = getComputedStyle(heading)
                return parseFloat(lineHeight) / parseFloat(fontSize)
            })
        )
        for (const ratio of leading) expect(ratio).toBeCloseTo(1.6)
    }
})

test('grid columns and gaps change at the two layout breakpoints', async ({page}) => {
    const grid = page.locator('#tokens .grid')
    for (const [width, columns, gap] of [
        [767, 1, 16],
        [768, 2, 24],
        [1199, 2, 24],
        [1200, 3, 32]
    ]) {
        await page.setViewportSize({width, height: 900})
        expect(await grid.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(columns)
        await expect(grid).toHaveCSS('column-gap', `${gap}px`)
    }
})

test('overlay shadow has two layers and the inner radius follows the local inset', async ({page}) => {
    const card = page.locator('#tokens .rounded-card')
    const inner = card.locator('.rounded-card-inner')
    await expect(card).toHaveCSS('box-shadow', /0px 2px 4px .*0px 4px 8px/)
    await expect(card).toHaveCSS('border-radius', '16px')
    await expect(inner).toHaveCSS('border-radius', '8px')
    await card.evaluate((el) => el.style.setProperty('--card-inset', '20px'))
    await expect(card).toHaveCSS('padding', '20px')
    await expect(inner).toHaveCSS('border-radius', '0px')
})

test('reduced motion clears all durations and the sequence delay', async ({page}) => {
    const transitions = page.locator('#tokens > div[class*="duration-"], #tokens .transition-opacity')
    for (const reducedMotion of ['no-preference', 'reduce'] as const) {
        await page.emulateMedia({reducedMotion})
        const durations = await transitions.evaluateAll((elements) =>
            elements.map((element) => getComputedStyle(element).transitionDuration)
        )
        const reduced = reducedMotion === 'reduce'
        expect(durations).toEqual(reduced ? ['0s', '0s', '0s', '0s'] : ['0.12s', '0.2s', '0.22s', '0.3s'])
        const last = transitions.last()
        await last.evaluate((el) => el.style.setProperty('--item-index', '1'))
        await expect(last).toHaveCSS('transition-delay', reduced ? '0s' : '0.04s')
        await last.evaluate((el) => el.style.setProperty('--item-index', '4'))
        await expect(last).toHaveCSS('transition-delay', reduced ? '0s' : '0.12s')
    }
})
