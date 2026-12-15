import {getTranslations} from 'next-intl/server'
import {roadmap} from '@/content/roadmap'
import type {Locale} from '@/i18n/routing'
import {TimelineItem} from '@/components/composite/TimelineItem'
import {Button} from '@/components/ui/Button'
import {Heading} from '@/components/ui/Heading'

export async function CareerOrientationSection({locale}: {locale: Locale}) {
    const t = await getTranslations('about')
    const common = await getTranslations('common')

    return (
        <section id="my-plan" className="roadmap-section" aria-labelledby="roadmap-heading">
            <div className="roadmap-section__intro">
                <p className="eyebrow">{t('planEyebrow')}</p>
                <Heading id="roadmap-heading" level={2} size="large">
                    {t('planTitle')}
                </Heading>
                <p className="body-lead">{t('planSubtitle')}</p>
                <p className="roadmap-section__context">{t('planContext')}</p>
                <Button href={'/' + locale + '/contact'} variant="primary" icon="arrow-right">
                    {common('contactMe')}
                </Button>
            </div>
            <ol className="timeline" aria-label={t('timelineLabel')}>
                {roadmap.map((milestone) => (
                    <li className="timeline__item" key={milestone.id}>
                        <TimelineItem milestone={milestone} locale={locale} />
                    </li>
                ))}
            </ol>
        </section>
    )
}
