'use client'

import {useRef, useState, type PointerEvent, type WheelEvent} from 'react'
import {useTranslations} from 'next-intl'
import type {Locale} from '@/i18n/routing'
import type {PortfolioProject} from '@/content/projects'
import {getNextDeckIndex, getSwipeDirection, type DeckDirection} from '@/lib/home-deck.mjs'
import {Container} from '@/components/ui/Container'
import {Heading} from '@/components/ui/Heading'
import {ProjectCard} from '@/components/composite/ProjectCard'
import {MediaFrame} from '@/components/composite/MediaFrame'
import {Button} from '@/components/ui/Button'
import {IconButton} from '@/components/ui/IconButton'

type FeaturedProjectsProps = {
    projects: PortfolioProject[]
    locale: Locale
}

type PointerStart = {id: number; x: number; y: number}

export function FeaturedProjects({projects, locale}: FeaturedProjectsProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const pointerStart = useRef<PointerStart | null>(null)
    const suppressClick = useRef(false)
    const wheelDistance = useRef(0)
    const wheelCooldownUntil = useRef(0)
    const t = useTranslations('home')
    const common = useTranslations('common')
    const active = projects[activeIndex] ?? projects[0]
    const side = projects.length > 1 ? projects[(activeIndex + 1) % projects.length] : undefined

    function move(direction: DeckDirection) {
        setActiveIndex((value) => getNextDeckIndex(value, direction, projects.length))
    }

    function onPointerDown(event: PointerEvent<HTMLDivElement>) {
        if (!event.isPrimary || event.button !== 0) return
        pointerStart.current = {id: event.pointerId, x: event.clientX, y: event.clientY}
    }

    function onPointerUp(event: PointerEvent<HTMLDivElement>) {
        const start = pointerStart.current
        if (!start || start.id !== event.pointerId) return
        pointerStart.current = null
        const dx = event.clientX - start.x
        const dy = event.clientY - start.y
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return

        const direction = getSwipeDirection(start.x, event.clientX)
        if (direction === 0) return
        event.preventDefault()
        suppressClick.current = true
        window.setTimeout(() => {
            suppressClick.current = false
        }, 0)
        move(direction)
    }

    function onWheel(event: WheelEvent<HTMLDivElement>) {
        if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
        event.preventDefault()
        if (Date.now() < wheelCooldownUntil.current) return
        wheelDistance.current += event.deltaX
        if (Math.abs(wheelDistance.current) < 52) return

        move(wheelDistance.current > 0 ? 1 : -1)
        wheelDistance.current = 0
        wheelCooldownUntil.current = Date.now() + 420
    }

    if (!active) return null

    return (
        <section className="featured-section" id="featured-projects" aria-labelledby="featured-heading" tabIndex={-1}>
            <Container>
                <div className="featured-section__heading">
                    <Heading id="featured-heading" level={2} size="large" centered>
                        {t('featuredTitle')}
                    </Heading>
                    <p className="annotation featured-section__note featured-section__note--desktop">
                        {t('featuredNote')}
                    </p>
                    <p className="annotation featured-section__note featured-section__note--mobile">
                        {t('featuredMobileNote')}
                    </p>
                </div>
                <div
                    className="featured-deck"
                    role="region"
                    aria-label={t('featuredTitle')}
                    aria-roledescription={t('carouselRole')}
                    tabIndex={0}
                    data-active-project-id={active.id}
                    onKeyDown={(event) => {
                        if (event.key === 'ArrowRight') {
                            event.preventDefault()
                            move(1)
                        }
                        if (event.key === 'ArrowLeft') {
                            event.preventDefault()
                            move(-1)
                        }
                    }}
                    onPointerDown={onPointerDown}
                    onPointerUp={onPointerUp}
                    onPointerCancel={() => {
                        pointerStart.current = null
                    }}
                    onClickCapture={(event) => {
                        if (!suppressClick.current) return
                        suppressClick.current = false
                        event.preventDefault()
                        event.stopPropagation()
                    }}
                    onDragStart={(event) => event.preventDefault()}
                    onWheel={onWheel}>
                    {side ? (
                        <button
                            type="button"
                            className="featured-deck__side featured-deck__side--left"
                            onClick={() => move(-1)}>
                            <MediaFrame
                                variant={side.preview}
                                label={common('projectPreview', {name: side.title[locale]})}
                                src={side.previewImage?.src}
                                alt={side.previewImage?.alt[locale]}
                            />
                            <span>{side.title[locale]}</span>
                        </button>
                    ) : null}
                    <div className="featured-deck__active">
                        <ProjectCard project={active} locale={locale} />
                    </div>
                    {side ? (
                        <button
                            type="button"
                            className="featured-deck__side featured-deck__side--right"
                            onClick={() => move(1)}>
                            <MediaFrame
                                variant={side.preview}
                                label={common('projectPreview', {name: side.title[locale]})}
                                src={side.previewImage?.src}
                                alt={side.previewImage?.alt[locale]}
                            />
                            <span>{side.title[locale]}</span>
                        </button>
                    ) : null}
                </div>
                <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                    {t('deckStatus', {
                        index: activeIndex + 1,
                        total: projects.length,
                        title: active.title[locale]
                    })}
                </p>
                <div className="featured-section__controls">
                    <IconButton
                        icon="arrow-right"
                        iconClassName="icon-button__reverse"
                        onClick={() => move(-1)}
                        aria-label={common('previous')}
                    />
                    <span className="featured-section__count" aria-hidden="true">
                        <b>{String(activeIndex + 1).padStart(2, '0')}</b>
                        <i />
                        {String(projects.length).padStart(2, '0')}
                    </span>
                    <IconButton icon="arrow-right" onClick={() => move(1)} aria-label={common('next')} />
                </div>
                <div className="featured-section__all">
                    <Button href={'/' + locale + '/projects'} variant="primary" icon="arrow-right">
                        {common('viewAllProjects')}
                    </Button>
                </div>
            </Container>
        </section>
    )
}
