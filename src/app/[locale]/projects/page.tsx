import type {Metadata} from 'next'
import {getTranslations, setRequestLocale} from 'next-intl/server'
import {ProjectsExplorer} from '@/components/portfolio/ProjectsExplorer'
import {profile, projects, type Locale} from '@/data/portfolio'

type PageProps = {
    params: Promise<{locale: string}>
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
    const {locale} = await params
    const t = await getTranslations({locale, namespace: 'ProjectsPage'})
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    const pathname = '/' + locale + '/projects'

    return {
        title: `${profile.name} — ${t('metadataTitle')}`,
        description: t('subtitle'),
        alternates: {
            ...(siteUrl ? {canonical: new URL(pathname, siteUrl).toString()} : {}),
            languages: {
                en: siteUrl ? new URL('/en/projects', siteUrl).toString() : '/en/projects',
                vi: siteUrl ? new URL('/vi/projects', siteUrl).toString() : '/vi/projects'
            }
        }
    }
}

export default async function ProjectsPage({params}: PageProps) {
    const {locale: rawLocale} = await params
    const locale = rawLocale as Locale
    setRequestLocale(locale)
    const t = await getTranslations({locale, namespace: 'ProjectsPage'})

    return (
        <section className="page-container inner-page projects-page">
            <header className="page-intro">
                <p className="eyebrow">{String(projects.length).padStart(2, '0')} · {t('selectedProject')}</p>
                <h1>{t('title')}</h1>
                <p>{t('subtitle')}</p>
            </header>
            <ProjectsExplorer projects={projects} locale={locale} />
        </section>
    )
}
