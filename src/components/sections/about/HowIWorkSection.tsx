import {getTranslations} from 'next-intl/server'
import {MediaFrame} from '@/components/composite/MediaFrame'
import {Heading} from '@/components/ui/Heading'
import {Tag} from '@/components/ui/Tag'

export async function HowIWorkSection() {
    const t = await getTranslations('about')

    return (
        <section id="how-i-work" className="about-workflow" aria-labelledby="workflow-heading">
            <div className="about-workflow__media-wrap">
                <MediaFrame variant="workflow" label={t('workflowVisualLabel')} className="about-workflow__media">
                    <div className="art-workflow" aria-hidden="true">
                        <div className="art-workflow__node art-workflow__node--one">
                            <small>01</small>
                            <b>{t('workflowStepOne')}</b>
                        </div>
                        <span className="art-workflow__connector" />
                        <div className="art-workflow__node art-workflow__node--two">
                            <small>02</small>
                            <b>{t('workflowStepTwo')}</b>
                        </div>
                        <span className="art-workflow__connector art-workflow__connector--last" />
                        <div className="art-workflow__node art-workflow__node--three">
                            <small>03</small>
                            <b>{t('workflowStepThree')}</b>
                        </div>
                    </div>
                </MediaFrame>
            </div>
            <div className="about-workflow__copy">
                <p className="eyebrow">{t('howEyebrow')}</p>
                <Heading id="workflow-heading" level={2} size="large">
                    {t('howTitle')}
                </Heading>
                <p className="body-lead">{t('howCopy')}</p>
                <ul className="about-workflow__tags" aria-label={t('workflowTagsLabel')}>
                    <li>
                        <Tag>{t('workflowTagOne')}</Tag>
                    </li>
                    <li>
                        <Tag>{t('workflowTagTwo')}</Tag>
                    </li>
                    <li>
                        <Tag>{t('workflowTagThree')}</Tag>
                    </li>
                </ul>
            </div>
        </section>
    )
}
