import {getTranslations} from 'next-intl/server'
import {profile} from '@/content/profile'
import type {Locale} from '@/i18n/routing'
import {MediaFrame} from '@/components/composite/MediaFrame'
import {Badge} from '@/components/ui/Badge'
import {Heading} from '@/components/ui/Heading'

export async function AboutIntroduction({locale}: {locale: Locale}) {
    const t = await getTranslations('about')
    const common = await getTranslations('common')
    const name = profile.name[locale]

    return (
        <section id="about-intro" className="about-intro" aria-labelledby="about-heading">
            <div className="about-intro__copy">
                <Badge>{t('eyebrow')}</Badge>
                <Heading id="about-heading" level={1} size="display" className="about-intro__heading">
                    {t('title')}
                </Heading>
                <p className="body-lead">{t('story')}</p>
                <p className="about-intro__attribution">{t('attribution')}</p>
                <div className="about-intro__meta" aria-label={t('introDetailsLabel')}>
                    <span>{profile.role[locale]}</span>
                    <span>{profile.major[locale]} · UTC2</span>
                    <span>C++ / Web</span>
                </div>
            </div>
            <MediaFrame
                variant="portrait"
                label={common('portraitPreview', {name})}
                alt={name}
                src={profile.portraitUrl}
                className="about-intro__media">
                {!profile.portraitUrl ? (
                    <div className="art-portrait" aria-hidden="true">
                        <span className="art-portrait__sun" />
                        <span className="art-portrait__shape art-portrait__shape--left" />
                        <span className="art-portrait__shape art-portrait__shape--right" />
                        <div className="art-portrait__figure">
                            <span className="art-portrait__head" />
                            <span className="art-portrait__body">DXT</span>
                        </div>
                    </div>
                ) : null}
            </MediaFrame>
        </section>
    )
}
