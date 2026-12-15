import {getTranslations} from 'next-intl/server'
import {MediaFrame} from '@/components/composite/MediaFrame'
import {Badge} from '@/components/ui/Badge'
import {Button} from '@/components/ui/Button'
import {Container} from '@/components/ui/Container'
import {Heading} from '@/components/ui/Heading'
import type {Locale} from '@/i18n/routing'

export async function AboutMeSection({locale}: {locale: Locale}) {
    const t = await getTranslations('home')
    const common = await getTranslations('common')

    return (
        <section className="home-about" data-theme="dark" aria-labelledby="home-about-heading">
            <MediaFrame variant="architecture" label={common('aboutPreview')} className="home-about__media" />
            <Container className="home-about__inner">
                <div className="home-about__copy">
                    <Badge>{t('aboutBadge')}</Badge>
                    <p className="eyebrow">{t('aboutTagline')}</p>
                    <Heading id="home-about-heading" level={2} size="large">
                        {t('aboutTitle')}
                    </Heading>
                    <p className="body-lead">{t('aboutCopy')}</p>
                    <Button href={'/' + locale + '/about'} variant="light" icon="arrow-right">
                        {t('aboutAction')}
                    </Button>
                </div>
            </Container>
        </section>
    )
}
