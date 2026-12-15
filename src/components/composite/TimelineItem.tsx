import type {Locale} from '@/i18n/routing'
import type {RoadmapMilestone} from '@/content/roadmap'
import {useTranslations} from 'next-intl'
import {Tag} from '@/components/ui/Tag'

type TimelineItemProps = {
    milestone: RoadmapMilestone
    locale: Locale
}

export function TimelineItem({milestone, locale}: TimelineItemProps) {
    const t = useTranslations('roadmap')
    const title = t(milestone.id + '.title')
    const description = t(milestone.id + '.description')
    return (
        <article className="timeline-item" aria-labelledby={'roadmap-title-' + milestone.id}>
            <div className="timeline-item__marker" aria-hidden="true">
                <span>{milestone.number}</span>
            </div>
            <div className="timeline-item__content">
                <p className="timeline-item__period">{milestone.period[locale]}</p>
                <h3 id={'roadmap-title-' + milestone.id}>{title}</h3>
                {milestone.organization ? (
                    <p className="timeline-item__organization">{milestone.organization[locale]}</p>
                ) : null}
                {milestone.focus ? <p className="timeline-item__focus">{milestone.focus[locale]}</p> : null}
                <p className="timeline-item__description">{description}</p>
                {milestone.tags?.length ? (
                    <div className="tag-list">
                        {milestone.tags.map((tag) => (
                            <Tag key={tag.en}>{tag[locale]}</Tag>
                        ))}
                    </div>
                ) : null}
            </div>
        </article>
    )
}
