'use client'

import Image from 'next/image'
import {useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode} from 'react'

type HeroPortraitExperienceProps = {
    imageSrc: string
    imageAlt: string
    formalNote: string
    tipHatLabel: string
    hiLabel: string
    quips: string[]
    tags: string[]
    children: ReactNode
    footer: ReactNode
}

const ambientGlyphs = ['next.js', '</>', 'TypeScript', 'WordSprint', 'BMP24', '200 OK', 'git push', 'pnpm build', '{ }']

function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value))
}

function smoothstep(value: number, start: number, end: number) {
    const progress = clamp((value - start) / (end - start), 0, 1)
    return progress * progress * (3 - 2 * progress)
}

function ambientGlyphBackground(glyph: string) {
    const escaped = glyph.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    const width = Math.max(40, glyph.length * 9)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="20" viewBox="0 0 ${width} 20"><text x="0" y="15" fill="#8c8c87" font-family="monospace" font-size="13">${escaped}</text></svg>`
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

export function HeroPortraitExperience({
    imageSrc,
    imageAlt,
    formalNote,
    tipHatLabel,
    hiLabel,
    quips,
    tags,
    children,
    footer
}: HeroPortraitExperienceProps) {
    const trackRef = useRef<HTMLDivElement>(null)
    const stageRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const tipTimeoutRef = useRef<number | null>(null)
    const [activeQuip, setActiveQuip] = useState(-1)
    const [fastWave, setFastWave] = useState(false)
    const [hatTipped, setHatTipped] = useState(false)

    useEffect(() => {
        const track = trackRef.current
        const stage = stageRef.current
        if (!track || !stage) return

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        const narrowLayout = window.matchMedia('(max-width: 47.999rem)')
        let frame = 0

        function usesStaticLayout() {
            return reducedMotion.matches || narrowLayout.matches
        }

        function applyProgress(progress: number) {
            const motion = clamp(progress, 0, 1)
            const root = stageRef.current
            if (!root) return

            const portraitHeight =
                root.querySelector<HTMLElement>('.hero-portrait-stage')?.offsetHeight ?? window.innerHeight
            const hatProgress = smoothstep(motion, 0.12, 0.34)
            const glassesProgress = smoothstep(motion, 0.52, 0.76)
            const glassesStippleOpacity = 1 - smoothstep(glassesProgress, 0.18, 0.6)
            const glassesY = -portraitHeight * 0.7 * glassesProgress
            const glassesRotate = -glassesProgress * 8
            const hatY = -portraitHeight * 0.44 * hatProgress
            const hatRotate = -hatProgress * 8

            root.style.setProperty('--m', motion.toFixed(4))
            root.style.setProperty('--portrait-scale', (1.1 - motion * 0.01).toFixed(4))
            root.style.setProperty('--copy-opacity', (1 - smoothstep(motion, 0.08, 0.38) * 0.82).toFixed(4))
            root.style.setProperty('--copy-y', `${-motion * 36}px`)
            root.style.setProperty('--glasses-progress', glassesProgress.toFixed(4))
            root.style.setProperty('--glasses-stipple-opacity', glassesStippleOpacity.toFixed(4))
            root.style.setProperty('--glasses-y', `${glassesY.toFixed(2)}px`)
            root.style.setProperty('--glasses-y-inverse', `${(-glassesY).toFixed(2)}px`)
            root.style.setProperty('--glasses-rotate', `${glassesRotate.toFixed(2)}deg`)
            root.style.setProperty('--glasses-rotate-inverse', `${(-glassesRotate).toFixed(2)}deg`)
            root.style.setProperty('--hat-y', `${hatY.toFixed(2)}px`)
            root.style.setProperty('--hat-rotate', `${hatRotate.toFixed(2)}deg`)
            root.dataset.hatState = hatProgress >= 0.999 ? 'lifted' : 'on'
            root.dataset.motion = usesStaticLayout() ? 'static' : 'full'
        }

        function updateProgress() {
            frame = 0
            if (usesStaticLayout()) {
                applyProgress(0)
                return
            }

            const currentTrack = trackRef.current
            const currentPin = currentTrack?.querySelector<HTMLElement>('.hero-scroll-pin')
            if (!currentTrack || !currentPin) return

            const range = Math.max(1, currentTrack.offsetHeight - currentPin.offsetHeight)
            const distance = clamp(-currentTrack.getBoundingClientRect().top, 0, range)
            applyProgress(distance / range)
        }

        function requestProgress() {
            if (frame) return
            frame = window.requestAnimationFrame(updateProgress)
        }

        stage.dataset.motion = usesStaticLayout() ? 'static' : 'full'
        requestProgress()
        window.addEventListener('scroll', requestProgress, {passive: true})
        window.addEventListener('resize', requestProgress, {passive: true})
        reducedMotion.addEventListener('change', requestProgress)
        narrowLayout.addEventListener('change', requestProgress)

        return () => {
            window.removeEventListener('scroll', requestProgress)
            window.removeEventListener('resize', requestProgress)
            reducedMotion.removeEventListener('change', requestProgress)
            narrowLayout.removeEventListener('change', requestProgress)
            if (frame) window.cancelAnimationFrame(frame)
        }
    }, [])

    useEffect(() => {
        const canvasRefValue = canvasRef.current
        const stageRefValue = stageRef.current
        const imageRefValue = stageRefValue?.querySelector<HTMLImageElement>('#head img')
        if (!canvasRefValue || !stageRefValue || !imageRefValue) return
        const canvas = canvasRefValue as HTMLCanvasElement
        const stage = stageRefValue as HTMLDivElement
        const image = imageRefValue as HTMLImageElement
        const stippleLayer = document.createElement('canvas')

        const context = canvas.getContext('2d')
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        const narrowLayout = window.matchMedia('(max-width: 47.999rem)')
        const glyphs = ['0', '1', '/', '>', '{', '}']
        let points: {x: number; y: number; radius: number; alpha: number; glyph?: string}[] = []
        let animationFrame = 0
        let lastFrame = 0
        let initialized = false
        let disposed = false

        function usesStaticLayout() {
            return reducedMotion.matches || narrowLayout.matches
        }

        function paint(time: number) {
            if (!context || !canvas.width || !canvas.height || !stippleLayer.width || !stippleLayer.height) return
            context.clearRect(0, 0, canvas.width, canvas.height)
            context.drawImage(stippleLayer, 0, 0)
            const staticLayout = usesStaticLayout()

            if (!staticLayout) {
                context.fillStyle = '#8c8c87'
                context.font = `${Math.max(5, canvas.width / 130)}px monospace`
                points.forEach((point, index) => {
                    if (!point.glyph) return
                    const phase = time / 1800 + index * 1.37
                    const jitter = Math.sin(phase) * window.devicePixelRatio * 0.12
                    context.globalAlpha = point.alpha * 0.16
                    context.fillText(point.glyph, point.x + jitter, point.y - jitter)
                })
            }
            context.globalAlpha = 1
        }

        function rebuild() {
            const bounds = canvas.getBoundingClientRect()
            const scale = Math.min(2, window.devicePixelRatio || 1)
            const width = Math.max(1, Math.round(bounds.width * scale))
            const height = Math.max(1, Math.round(bounds.height * scale))
            canvas.width = width
            canvas.height = height
            if (!context || !image.complete || !image.naturalWidth) return

            const sampler = document.createElement('canvas')
            sampler.width = width
            sampler.height = height
            const samplerContext = sampler.getContext('2d', {willReadFrequently: true})
            if (!samplerContext) return
            samplerContext.drawImage(image, 0, 0, width, height)
            const pixels = samplerContext.getImageData(0, 0, width, height).data
            const step = Math.max(2, Math.round(2 * scale))
            const sampled: typeof points = []

            for (let y = Math.floor(step / 2), row = 0; y < height; y += step, row += 1) {
                for (let x = Math.floor(step / 2), column = 0; x < width; x += step, column += 1) {
                    const pixel = (y * width + x) * 4
                    const luminance = pixels[pixel] * 0.2126 + pixels[pixel + 1] * 0.7152 + pixels[pixel + 2] * 0.0722
                    const darkness = 1 - luminance / 255
                    if (darkness < 0.035 || pixels[pixel + 3] < 16) continue
                    const codeMark = (row * 7 + column * 11) % 43 === 0 && darkness > 0.28
                    sampled.push({
                        x,
                        y,
                        radius: (0.42 + Math.min(darkness, 0.9) * 0.18) * scale,
                        alpha: clamp((darkness - 0.01) * 2.8, 0.14, 1),
                        glyph: codeMark ? glyphs[(row + column) % glyphs.length] : undefined
                    })
                }
            }
            points = sampled

            const stippleContext = stippleLayer.getContext('2d')
            if (!stippleContext) return
            stippleLayer.width = width
            stippleLayer.height = height
            stippleContext.fillStyle = '#141414'
            sampled.forEach((point) => {
                stippleContext.globalAlpha = point.alpha
                stippleContext.beginPath()
                stippleContext.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
                stippleContext.fill()
            })
            stippleContext.globalAlpha = 1
        }

        function animate(time: number) {
            if (disposed) return
            if (time - lastFrame >= 72) {
                paint(time)
                lastFrame = time
            }
            animationFrame = window.requestAnimationFrame(animate)
        }

        function startAnimation() {
            if (animationFrame) window.cancelAnimationFrame(animationFrame)
            animationFrame = 0
            paint(0)
            if (usesStaticLayout()) return
            lastFrame = 0
            animationFrame = window.requestAnimationFrame(animate)
        }

        function initialize() {
            if (disposed || !image.complete || !image.naturalWidth) return
            try {
                rebuild()
                if (!points.length) return
                initialized = true
                stage.classList.add('hero-stage--canvas-ready')
                canvas.dataset.canvasReady = 'true'
                startAnimation()
            } catch {
                canvas.dataset.canvasReady = 'false'
            }
        }

        function resize() {
            if (!initialized) return
            try {
                rebuild()
                startAnimation()
            } catch {
                stage.classList.remove('hero-stage--canvas-ready')
                canvas.dataset.canvasReady = 'false'
            }
        }

        if (image.complete && image.naturalWidth) initialize()
        else image.addEventListener('load', initialize)
        const resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(canvas)
        window.addEventListener('resize', resize)
        reducedMotion.addEventListener('change', startAnimation)
        narrowLayout.addEventListener('change', startAnimation)

        return () => {
            disposed = true
            if (animationFrame) window.cancelAnimationFrame(animationFrame)
            image.removeEventListener('load', initialize)
            resizeObserver.disconnect()
            window.removeEventListener('resize', resize)
            reducedMotion.removeEventListener('change', startAnimation)
            narrowLayout.removeEventListener('change', startAnimation)
            stage.classList.remove('hero-stage--canvas-ready')
        }
    }, [imageSrc])

    useEffect(() => {
        return () => {
            if (tipTimeoutRef.current !== null) window.clearTimeout(tipTimeoutRef.current)
        }
    }, [])

    function tipTheHat() {
        setHatTipped(true)
        if (tipTimeoutRef.current !== null) window.clearTimeout(tipTimeoutRef.current)
        tipTimeoutRef.current = window.setTimeout(() => setHatTipped(false), 820)
    }

    function movePortrait(event: PointerEvent<HTMLDivElement>) {
        if (
            event.pointerType === 'touch' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            window.matchMedia('(max-width: 47.999rem)').matches ||
            !stageRef.current
        ) {
            return
        }
        const bounds = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - bounds.left) / bounds.width - 0.5
        const y = (event.clientY - bounds.top) / bounds.height - 0.5
        stageRef.current.style.setProperty('--pointer-x', `${clamp(x * 8, -4, 4).toFixed(2)}px`)
        stageRef.current.style.setProperty('--pointer-y', `${clamp(y * 6, -3, 3).toFixed(2)}px`)
    }

    const currentQuip = activeQuip >= 0 ? quips[activeQuip % quips.length] : ''
    const currentTag = activeQuip >= 0 ? tags[activeQuip % tags.length] : ''

    return (
        <div className="hero-scroll-track" ref={trackRef} data-testid="hero-scroll-track">
            <div className="hero-scroll-pin pin">
                <div
                    className="hero-stage"
                    id="stage"
                    ref={stageRef}
                    role="group"
                    aria-labelledby="hero-heading"
                    onPointerMove={movePortrait}
                    onPointerLeave={() => {
                        stageRef.current?.style.setProperty('--pointer-x', '0px')
                        stageRef.current?.style.setProperty('--pointer-y', '0px')
                    }}>
                    <div className="hero-ambient-glyphs" id="glyphs" aria-hidden="true">
                        {ambientGlyphs.map((glyph, index) => (
                            <span
                                className={`hero-ambient-glyph hero-ambient-glyph--${index % 3}`}
                                key={glyph}
                                style={
                                    {
                                        left: `${8 + ((index * 29) % 84)}%`,
                                        top: `${10 + ((index * 37) % 76)}%`,
                                        width: `${Math.max(40, glyph.length * 9)}px`,
                                        height: '20px',
                                        backgroundImage: ambientGlyphBackground(glyph),
                                        backgroundRepeat: 'no-repeat',
                                        backgroundSize: '100% 100%',
                                        animationDelay: `${-index * 1.7}s`
                                    } as CSSProperties
                                }
                            />
                        ))}
                    </div>

                    <div className="hero-copy-slot" data-copy-slot>
                        {children}
                    </div>

                    <div className="hero-scene-shell">
                        <aside className="hero-formal-note">
                            <span>{formalNote}</span>
                            <svg viewBox="0 0 120 44" aria-hidden="true">
                                <path d="M4 8C38 11 60 34 102 30m0 0-13-9m13 9-14 7" />
                            </svg>
                        </aside>

                        <figure className="hero-portrait-stage" id="scene" aria-label={imageAlt}>
                            <div className="hero-portrait" id="head">
                                <Image
                                    className="hero-portrait__photo"
                                    src={imageSrc}
                                    alt=""
                                    fill
                                    loading="eager"
                                    fetchPriority="high"
                                    sizes="(max-width: 47.999rem) 14rem, (max-width: 75rem) 20rem, 24rem"
                                />
                                <canvas
                                    className="hero-portrait__code"
                                    id="headCv"
                                    ref={canvasRef}
                                    data-canvas-ready="false"
                                    aria-hidden="true"
                                />
                            </div>

                            <div className="hero-hat-group">
                                <div className="hero-hair-eraser" id="eraser" />
                                <button
                                    className={'hero-beanie' + (hatTipped ? ' hero-beanie--tipped' : '')}
                                    id="beanie"
                                    type="button"
                                    aria-label={tipHatLabel}
                                    data-tipped={hatTipped}
                                    onClick={tipTheHat}>
                                    <span className="hero-beanie__crown" aria-hidden="true" />
                                    <span className="hero-beanie__cuff" aria-hidden="true" />
                                    <span className="hero-beanie__tag" aria-hidden="true" />
                                </button>
                            </div>

                            <div className="hero-glasses" id="glasses" aria-hidden="true">
                                <svg viewBox="0 0 1024 1536" preserveAspectRatio="none">
                                    <defs>
                                        <clipPath id="hero-lens-cutouts">
                                            <path d="M224 797 Q335 770 461 798 Q481 804 477 844 L466 900 Q457 932 425 936 L301 932 Q259 925 240 895 Q220 863 224 797Z" />
                                            <path d="M546 798 Q672 770 800 797 Q804 863 784 895 Q765 925 723 932 L599 936 Q567 932 558 900 L547 844 Q543 804 546 798Z" />
                                        </clipPath>
                                        <linearGradient id="hero-lens-tint" x1="0" x2="1" y1="0" y2="1">
                                            <stop offset="0" stopColor="#1f3dff" stopOpacity="0.3" />
                                            <stop offset="0.55" stopColor="#1f3dff" stopOpacity="0.16" />
                                            <stop offset="1" stopColor="#8cc2ff" stopOpacity="0.34" />
                                        </linearGradient>
                                    </defs>
                                    <g className="hero-glasses__optical-lock">
                                        <image
                                            href={imageSrc}
                                            width="1024"
                                            height="1536"
                                            preserveAspectRatio="none"
                                            className="hero-glasses__stipples"
                                            clipPath="url(#hero-lens-cutouts)"
                                        />
                                    </g>
                                    <path
                                        className="hero-glasses__lens-tint"
                                        d="M224 797 Q335 770 461 798 Q481 804 477 844 L466 900 Q457 932 425 936 L301 932 Q259 925 240 895 Q220 863 224 797Z M546 798 Q672 770 800 797 Q804 863 784 895 Q765 925 723 932 L599 936 Q567 932 558 900 L547 844 Q543 804 546 798Z"
                                        fill="url(#hero-lens-tint)"
                                        fillRule="evenodd"
                                    />
                                    <path
                                        className="hero-glasses__frames"
                                        d="M224 797 Q335 770 461 798 Q481 804 477 844 L466 900 Q457 932 425 936 L301 932 Q259 925 240 895 Q220 863 224 797Z M546 798 Q672 770 800 797 Q804 863 784 895 Q765 925 723 932 L599 936 Q567 932 558 900 L547 844 Q543 804 546 798Z M477 830 Q512 808 547 830 M224 810 L156 788 M800 810 L868 788"
                                    />
                                    <circle className="hero-glasses__hinge" cx="224" cy="810" r="16" />
                                    <circle className="hero-glasses__hinge" cx="800" cy="810" r="16" />
                                    <path
                                        className="hero-glasses__glint"
                                        d="M255 811 Q329 789 413 808 M579 808 Q663 789 738 811"
                                    />
                                </svg>
                            </div>
                        </figure>

                        <div className="hero-hi-callout">
                            <button
                                className={'hero-hi-button' + (fastWave ? ' hero-hi-button--fast' : '')}
                                id="heroHi"
                                type="button"
                                aria-label={hiLabel}
                                onClick={() => {
                                    setActiveQuip((index) => (index + 1) % Math.max(1, quips.length))
                                    setFastWave((value) => !value)
                                }}>
                                <span>{hiLabel}</span>
                                <svg className="hero-wave" viewBox="0 0 28 28" aria-hidden="true">
                                    <path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12V5.5a1.5 1.5 0 0 1 3 0V12V6a1.5 1.5 0 0 1 3 0v6V8a1.5 1.5 0 0 1 3 0v7l1.1-1.2a1.5 1.5 0 0 1 2.4 1.6l-2.8 5.4a4 4 0 0 1-3.5 2.2h-2.6a4 4 0 0 1-3.2-1.6l-3.7-4.8A1.7 1.7 0 0 1 8 14l1.4 1" />
                                    <path d="M4.5 8.5c.8-.7 1.1-1.7.8-2.7M23.5 6c-.3 1 .1 2 .9 2.7" />
                                </svg>
                            </button>
                            <span className="hero-quip" aria-live="polite" aria-atomic="true" key={activeQuip}>
                                {currentQuip}
                            </span>
                            <span className="hero-quip-tag" data-visible={Boolean(currentTag)}>
                                {currentTag}
                            </span>
                        </div>
                    </div>

                    <div className="hero-footer-slot">{footer}</div>
                </div>
            </div>
        </div>
    )
}
