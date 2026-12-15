import type {Locale} from '@/i18n/routing'
import type {PortfolioProject} from '@/content/projects'
import {useTranslations} from 'next-intl'
import {MediaFrame} from './MediaFrame'
import {Tag} from '@/components/ui/Tag'
import {Button} from '@/components/ui/Button'
import {Badge} from '@/components/ui/Badge'
import {Heading} from '@/components/ui/Heading'
import {Icon} from '@/components/ui/Icon'
import {getProjectLinks} from '@/lib/project-navigation.mjs'

type ProjectCardProps = {
    project: PortfolioProject
    locale: Locale
    variant?: 'feature' | 'list'
    active?: boolean
    index?: number
    onSelect?: () => void
    onFocus?: () => void
}

export function ProjectCard({
    project,
    locale,
    variant = 'feature',
    active = false,
    index,
    onSelect,
    onFocus
}: ProjectCardProps) {
    const t = useTranslations('common')
    const projectsT = useTranslations('projects')
    if (variant === 'list') {
        const links = getProjectLinks(project.links, locale)
        return (
            <li className={'project-entry' + (active ? ' project-entry--active' : '')} id={project.id}>
                <MediaFrame
                    variant={project.preview}
                    label={t('projectPreview', {name: project.title[locale]})}
                    src={project.previewImage?.src}
                    alt={project.previewImage?.alt[locale]}
                    className="project-entry__media"
                />
                <button
                    type="button"
                    className="project-entry__button"
                    onClick={onSelect}
                    onFocus={onFocus}
                    aria-pressed={active}>
                    <span className="project-entry__index">{String(index ?? 1).padStart(2, '0')}</span>
                    <span className="project-entry__copy">
                        <span className="project-entry__title" role="heading" aria-level={3}>
                            {project.title[locale]}
                        </span>
                        <span className="project-entry__classification">{project.classification[locale]}</span>
                        <span className="project-entry__summary">{project.summary[locale]}</span>
                        <span className="tag-list">
                            {project.tags.map((tag) => (
                                <Tag key={tag}>{tag}</Tag>
                            ))}
                        </span>
                    </span>
                    <span className="project-entry__arrow" aria-hidden="true">
                        <Icon name="arrow-right" />
                    </span>
                </button>
                <div className="project-entry__mobile-details">
                    <p className="eyebrow">{t('myRole')}</p>
                    <p className="project-entry__role">{project.role[locale]}</p>
                    <div className="project-explorer__actions">
                        {links.sourceUrl ? (
                            <Button
                                href={links.sourceUrl}
                                variant="primary"
                                icon="external"
                                target="_blank"
                                rel="noreferrer">
                                {t('viewSource')}
                            </Button>
                        ) : null}
                        {links.websiteUrl ? (
                            <Button
                                href={links.websiteUrl}
                                variant="secondary"
                                icon="arrow-right"
                                target={links.websiteUrl.startsWith('http') ? '_blank' : undefined}
                                rel={links.websiteUrl.startsWith('http') ? 'noreferrer' : undefined}>
                                {t('visitWebsite')}
                            </Button>
                        ) : null}
                    </div>
                    {!links.websiteUrl ? <p className="project-explorer__hint">{projectsT('emptyWebsite')}</p> : null}
                </div>
            </li>
        )
    }

    return (
        <article className="project-card">
            <MediaFrame
                variant={project.preview}
                label={t('projectPreview', {name: project.title[locale]})}
                src={project.previewImage?.src}
                alt={project.previewImage?.alt[locale]}
                caption={project.classification[locale]}
                className="project-card__media"
            />
            <div className="project-card__body">
                <div className="project-card__meta">
                    <Badge tone={project.isFeatured ? 'accent' : 'neutral'}>
                        {project.isFeatured ? t('featuredProject') : t('project')}
                    </Badge>
                    <span className="project-card__id">{project.id}</span>
                </div>
                <Heading level={3} size="title" className="project-card__heading">
                    {project.title[locale]}
                </Heading>
                <p className="project-card__summary">{project.summary[locale]}</p>
                <div className="tag-list">
                    {project.tags.slice(0, 4).map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                    ))}
                </div>
                <Button href={'/' + locale + '/projects#' + project.id} variant="secondary" icon="arrow-right">
                    {t('viewProject')}
                </Button>
            </div>
        </article>
    )
}
