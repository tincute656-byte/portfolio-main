'use client'

import {useState} from 'react'
import {useTranslations} from 'next-intl'
import {Link} from '@/i18n/navigation'
import type {Locale, PortfolioProject} from '@/data/portfolio'
import {ProjectArtwork} from './ProjectArtwork'
import {ArrowRightIcon, ExternalIcon} from '@/components/ui/Icons'

export function FeaturedWork({projects, locale}: {projects: PortfolioProject[]; locale: Locale}) {
    const t = useTranslations('Common')
    const pageT = useTranslations('HomePage')
    const [activeIndex, setActiveIndex] = useState(0)
    const activeProject = projects[activeIndex]

    if (!activeProject) return null

    return (
        <section className="featured-section page-container" id="featured-projects" aria-labelledby="featured-title">
            <div className="section-heading section-heading-centered">
                <p className="eyebrow">{pageT('featuredEyebrow')}</p>
                <h2 id="featured-title">{pageT('featuredTitle')}</h2>
                <p className="handwritten-note">{pageT('featuredNote')}</p>
            </div>
            <div className="featured-card">
                <ProjectArtwork project={activeProject} locale={locale} />
                <div className="featured-card-copy">
                    <div>
                        <p className="project-kicker">{activeProject.classification[locale]}</p>
                        <h3>{activeProject.title[locale]}</h3>
                        <p className="body-copy">{activeProject.summary[locale]}</p>
                        <ul className="tag-list" aria-label={pageT('featuredEyebrow')}>
                            {activeProject.tags.map((tag) => <li key={tag}>{tag}</li>)}
                        </ul>
                    </div>
                    <div className="featured-actions">
                        <Link className="button button-primary" href={'/projects#' + activeProject.id}>
                            {t('viewProject')} <ArrowRightIcon />
                        </Link>
                        <a className="text-link" href={activeProject.sourceUrl} target="_blank" rel="noreferrer">
                            {t('sourceCode')} <ExternalIcon />
                        </a>
                    </div>
                </div>
            </div>
            <div className="featured-controls" aria-label={pageT('featuredEyebrow')}>
                <div className="featured-selectors">
                    {projects.map((project, index) => (
                        <button
                            key={project.id}
                            type="button"
                            className={index === activeIndex ? 'featured-selector is-active' : 'featured-selector'}
                            aria-pressed={index === activeIndex}
                            onClick={() => setActiveIndex(index)}>
                            <span className="selector-index">0{index + 1}</span>
                            <span>{project.title[locale]}</span>
                        </button>
                    ))}
                </div>
                <Link className="text-link" href="/projects">
                    {t('viewAllProjects')} <ArrowRightIcon />
                </Link>
            </div>
        </section>
    )
}
