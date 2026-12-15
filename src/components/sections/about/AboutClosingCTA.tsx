import {existsSync} from 'node:fs'
import {join} from 'node:path'
import {getTranslations} from 'next-intl/server'
import {profile} from '@/content/profile'
import type {Locale} from '@/i18n/routing'
import {Button} from '@/components/ui/Button'
import {Heading} from '@/components/ui/Heading'

function getAvailableCvPath() {
    const cvPath = profile.cvPath
    if (!cvPath || !cvPath.toLowerCase().endsWith('.pdf')) return null
    const localPath = join(process.cwd(), 'public', cvPath.replace(/^\/+/, ''))
    return existsSync(localPath) ? cvPath : null
}

export async function AboutClosingCTA({locale}: {locale: Locale}) {
    const t = await getTranslations('about')
    const common = await getTranslations('common')
    const cvPath = getAvailableCvPath()

    return (
        <section id="about-cta" className="about-cta" data-theme="dark" aria-labelledby="about-cta-heading">
            <div className="about-cta__copy">
                <p className="eyebrow">{t('ctaEyebrow')}</p>
                <Heading id="about-cta-heading" level={2} size="large">
                    {t('cta')}
                </Heading>
            </div>
            <div className="about-cta__actions">
                <Button href={'/' + locale + '/contact'} variant="light" icon="arrow-right">
                    {common('contactMe')}
                </Button>
                {cvPath ? (
                    <Button href={cvPath} target="_blank" rel="noopener noreferrer" variant="outline" icon="external">
                        {common('viewCv')}
                    </Button>
                ) : null}
            </div>
        </section>
    )
}
