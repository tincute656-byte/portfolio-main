import type {Metadata} from 'next'
import {getTranslations, setRequestLocale} from 'next-intl/server'
import {ArrowRightIcon, ExternalIcon, GithubIcon, MailIcon} from '@/components/ui/Icons'
import {profile, type Locale} from '@/data/portfolio'

type PageProps = {
    params: Promise<{locale: string}>
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
    const {locale} = await params
    const t = await getTranslations({locale, namespace: 'ContactPage'})
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    const pathname = '/' + locale + '/contact'

    return {
        title: `${profile.name} — ${t('metadataTitle')}`,
        description: t('intro'),
        alternates: {
            ...(siteUrl ? {canonical: new URL(pathname, siteUrl).toString()} : {}),
            languages: {
                en: siteUrl ? new URL('/en/contact', siteUrl).toString() : '/en/contact',
                vi: siteUrl ? new URL('/vi/contact', siteUrl).toString() : '/vi/contact'
            }
        }
    }
}

export default async function ContactPage({params}: PageProps) {
    const {locale: rawLocale} = await params
    const locale = rawLocale as Locale
    setRequestLocale(locale)
    const t = await getTranslations({locale, namespace: 'ContactPage'})

    return (
        <section className="page-container inner-page contact-page">
            <div className="contact-heading">
                <p className="eyebrow">{t('eyebrow')} <span>·</span> {profile.location[locale]}</p>
                <h1>{t('title')}</h1>
                <p>{t('intro')}</p>
                <span className="availability-badge"><i />{t('availability')}</span>
            </div>
            <div className="contact-grid">
                <a className="contact-card contact-card-primary" href={'mailto:' + profile.email}>
                    <span className="contact-card-icon"><MailIcon /></span>
                    <span className="eyebrow">{t('emailLabel')}</span>
                    <strong>{profile.email}</strong>
                    <span className="contact-card-action">{t('responseNote')} <ArrowRightIcon /></span>
                </a>
                <a className="contact-card" href={profile.github} target="_blank" rel="noreferrer">
                    <span className="contact-card-icon"><GithubIcon /></span>
                    <span className="eyebrow">{t('githubLabel')}</span>
                    <strong>{profile.github.replace('https://github.com/', '')}</strong>
                    <span className="contact-card-action">{profile.github.replace('https://', '')} <ExternalIcon /></span>
                </a>
                <div className="contact-location-card">
                    <span className="eyebrow">{t('locationLabel')}</span>
                    <strong>{profile.location[locale]}</strong>
                    <span>{profile.timezone}</span>
                    <div className="location-orbit" aria-hidden="true">VN</div>
                </div>
            </div>
        </section>
    )
}
