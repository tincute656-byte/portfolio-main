import {getTranslations, setRequestLocale} from 'next-intl/server'
import {Container} from '@/components/ui/Container'
import {ContactChannels} from '@/components/sections/contact/ContactChannels'
import {ContactPageHeader} from '@/components/sections/contact/ContactPageHeader'
import {ContactProfile} from '@/components/sections/contact/ContactProfile'
import {profile} from '@/content/profile'
import type {Locale} from '@/i18n/routing'
import {createPageMetadata} from '@/lib/site-metadata.mjs'

export async function generateMetadata({params}: PageProps<'/[locale]/contact'>) {
    const {locale} = await params
    const currentLocale = locale as Locale
    const t = await getTranslations({locale, namespace: 'metadata.pages.contact'})
    return createPageMetadata({
        locale: currentLocale,
        path: '/contact',
        title: t('title'),
        description: t('description'),
        name: profile.name[currentLocale]
    })
}

export default async function ContactPage({params}: PageProps<'/[locale]/contact'>) {
    const {locale} = await params
    const currentLocale = locale as Locale
    setRequestLocale(locale)
    const t = await getTranslations('contact')
    const common = await getTranslations('common')

    return (
        <div className="page page--contact">
            <Container>
                <ContactPageHeader eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
                <div className="contact-layout">
                    <ContactProfile
                        locale={currentLocale}
                        availability={t('availability')}
                        emailLabel={t('email')}
                        githubLabel={t('github')}
                        linkedinLabel={t('linkedin')}
                        linkedinSoonLabel={t('linkedinSoon')}
                        facebookLabel={t('facebook')}
                        instagramLabel={t('instagram')}
                        portraitLabel={common('portraitPreview', {name: profile.name[currentLocale]})}
                        saveLabel={t('save')}
                    />
                    <ContactChannels
                        emailLabel={t('email')}
                        githubLabel={t('github')}
                        facebookLabel={t('facebook')}
                        instagramLabel={t('instagram')}
                        linkedinLabel={t('linkedin')}
                        linkedinSoonLabel={t('linkedinSoon')}
                        location={t('location')}
                        note={t('cardNote')}
                    />
                </div>
            </Container>
        </div>
    )
}
