'use client'

import {useEffect, useState} from 'react'
import {useTranslations} from 'next-intl'
import type {Locale, PortfolioProject} from '@/data/portfolio'
import {ProjectArtwork} from './ProjectArtwork'
import {ExternalIcon} from '@/components/ui/Icons'

export function ProjectsExplorer({projects, locale}: {projects: PortfolioProject[]; locale: Locale}) {
    const [selectedId, setSelectedId] = useState(projects[0]?.id ?? '')
    const t = useTranslations('Common')
    const pageT = useTranslations('ProjectsPage')
    const selected = projects.find((project) => project.id === selectedId) ?? projects[0]

    useEffect(() => {
        const syncFromHash = () => {
            const id = decodeURIComponent(window.location.hash.slice(1))
            if (projects.some((project) => project.id === id)) setSelectedId(id)
        }
        syncFromHash()
        window.addEventListener('hashchange', syncFromHash)
        window.addEventListener('popstate', syncFromHash)
        return () => {
            window.removeEventListener('hashchange', syncFromHash)
            window.removeEventListener('popstate', syncFromHash)
        }
    }, [projects])

    function selectProject(id: string) {
        setSelectedId(id)
        window.history.replaceState(null, '', window.location.pathname + window.location.search + '#' + id)
    }

    if (!selected) return null

    return (
        <section className="project-explorer" aria-label={pageT('chooseProject')}>
            <div className="project-preview-column">
                <div className="project-preview-sticky">
                    <div className="project-preview-topline">
                        <p className="eyebrow">{pageT('selectedProject')}</p>
                        <span>{String(projects.findIndex((project) => project.id === selected.id) + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                    </div>
                    <ProjectArtwork project={selected} locale={locale} />
                    <p className="project-kicker">{selected.classification[locale]}</p>
                    <h2 className="preview-title">{selected.title[locale]}</h2>
                    <div className="role-card">
                        <p className="eyebrow">{pageT('myRole')}</p>
                        <p>{selected.role[locale]}</p>
                    </div>
                    <div className="project-actions">
                        <a className="button button-primary" href={selected.sourceUrl} target="_blank" rel="noreferrer">
                            {t('sourceCode')} <ExternalIcon />
                        </a>
                        {selected.websiteUrl && (
                            <a className="button button-secondary" href={selected.websiteUrl} target="_blank" rel="noreferrer">
                                {t('visitWebsite')} <ExternalIcon />
                            </a>
                        )}
                    </div>
                </div>
            </div>
            <div className="project-list-column">
                <div className="project-list-label">
                    <span>{pageT('chooseProject')}</span>
                    <span className="mono-label">{String(projects.length).padStart(2, '0')} PROJECTS</span>
                </div>
                <ul className="project-list">
                    {projects.map((project, index) => {
                        const active = selected.id === project.id
                        return (
                            <li key={project.id}>
                                <button
                                    id={'project-' + project.id}
                                    className={active ? 'project-list-card is-active' : 'project-list-card'}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => selectProject(project.id)}>
                                    <span className="project-list-index">0{index + 1}</span>
                                    <span className="project-list-content">
                                        <span className="project-list-title">{project.title[locale]}</span>
                                        <span className="project-list-classification">{project.classification[locale]}</span>
                                        <span className="project-list-summary">{project.summary[locale]}</span>
                                        <span className="tag-list tag-list-compact">
                                            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                                        </span>
                                    </span>
                                    <span className="project-list-arrow" aria-hidden="true">↗</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}
