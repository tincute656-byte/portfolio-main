'use client'

import {useEffect, useMemo, useState} from 'react'
import {useTranslations} from 'next-intl'
import {getProjectLinks, resolveProjectHash} from '@/lib/project-navigation.mjs'
import type {PortfolioProject} from '@/content/projects'
import type {Locale} from '@/i18n/routing'
import {MediaFrame} from '@/components/composite/MediaFrame'
import {ProjectCard} from '@/components/composite/ProjectCard'
import {Button} from '@/components/ui/Button'
import {Heading} from '@/components/ui/Heading'
import {Icon} from '@/components/ui/Icon'

type ProjectExplorerProps = {
    locale: Locale
    projects: PortfolioProject[]
}

export function ProjectExplorer({locale, projects}: ProjectExplorerProps) {
    const [activeId, setActiveId] = useState<PortfolioProject['id'] | null>(projects[0]?.id ?? null)
    const projectIds = useMemo(() => projects.map((project) => project.id), [projects])
    const t = useTranslations('projects')
    const common = useTranslations('common')
    const active = projects.find((project) => project.id === activeId) ?? projects[0]

    useEffect(() => {
        function syncFromLocation() {
            const id = resolveProjectHash(window.location.hash, projectIds)
            if (id) setActiveId(id as PortfolioProject['id'])
        }

        syncFromLocation()
        window.addEventListener('hashchange', syncFromLocation)
        window.addEventListener('popstate', syncFromLocation)
        return () => {
            window.removeEventListener('hashchange', syncFromLocation)
            window.removeEventListener('popstate', syncFromLocation)
        }
    }, [locale, projectIds])

    function selectProject(id: PortfolioProject['id']) {
        setActiveId(id)
        const url = new URL(window.location.href)
        if (url.hash === `#${id}`) return
        url.hash = id
        window.history.pushState({selectedProjectId: id}, '', url)
    }

    if (!active) return null

    const activeLinks = getProjectLinks(active.links, locale)
    const activeIndex = projects.findIndex((project) => project.id === active.id)

    return (
        <section className="project-explorer" aria-label={t('previewLabel')} data-active-project-id={active.id}>
            <div className="project-explorer__preview" aria-live="polite">
                <div className="project-preview-sticky">
                    <div className="project-preview-sticky__top">
                        <span className="eyebrow">{t('selectedProject')}</span>
                        <span aria-label={t('selectedProjectCount', {index: activeIndex + 1, total: projects.length})}>
                            {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                        </span>
                    </div>
                    <MediaFrame
                        variant={active.preview}
                        label={common('projectPreview', {name: active.title[locale]})}
                        src={active.previewImage?.src}
                        alt={active.previewImage?.alt[locale]}
                        className="project-explorer__media"
                    />
                    <Heading level={2} size="title" className="project-preview-sticky__title">
                        {active.title[locale]}
                    </Heading>
                    <div className="project-role">
                        <p className="eyebrow">{common('myRole')}</p>
                        <p>{active.role[locale]}</p>
                    </div>
                    <div className="project-explorer__actions">
                        {activeLinks.sourceUrl ? (
                            <Button
                                href={activeLinks.sourceUrl}
                                variant="primary"
                                icon="external"
                                target="_blank"
                                rel="noreferrer">
                                {common('viewSource')}
                            </Button>
                        ) : null}
                        {activeLinks.websiteUrl ? (
                            <Button
                                href={activeLinks.websiteUrl}
                                variant="secondary"
                                icon="arrow-right"
                                target={activeLinks.websiteUrl.startsWith('http') ? '_blank' : undefined}
                                rel={activeLinks.websiteUrl.startsWith('http') ? 'noreferrer' : undefined}>
                                {common('visitWebsite')}
                            </Button>
                        ) : null}
                    </div>
                    {!activeLinks.websiteUrl ? <p className="project-explorer__hint">{t('emptyWebsite')}</p> : null}
                </div>
            </div>
            <div className="project-explorer__list-wrap">
                <div className="project-explorer__list-head">
                    <Heading id="projects-list-heading" level={2} size="medium">
                        {t('listLabel')}
                    </Heading>
                    <span>
                        {projects.length} {t('count')}
                    </span>
                </div>
                <ol className="project-explorer__list" aria-labelledby="projects-list-heading">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            locale={locale}
                            variant="list"
                            index={index + 1}
                            active={active.id === project.id}
                            onSelect={() => selectProject(project.id)}
                            onFocus={() => selectProject(project.id)}
                        />
                    ))}
                </ol>
                <p className="project-explorer__selection-hint">
                    <Icon name="spark" />
                    {t('selectionHint')}
                </p>
            </div>
        </section>
    )
}
