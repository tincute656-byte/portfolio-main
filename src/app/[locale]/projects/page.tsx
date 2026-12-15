import {getTranslations, setRequestLocale} from 'next-intl/server'
import {Container} from '@/components/ui/Container'
import {Heading} from '@/components/ui/Heading'
import {ProjectExplorer} from '@/components/sections/projects/ProjectExplorer'
import {profile} from '@/content/profile'
import {projects} from '@/content/projects'
import type {Locale} from '@/i18n/routing'
import {createPageMetadata} from '@/lib/site-metadata.mjs'

export async function generateMetadata({params}: PageProps<'/[locale]/projects'>) {
    const {locale} = await params
    const currentLocale = locale as Locale
    const t = await getTranslations({locale, namespace: 'metadata.pages.projects'})
    return createPageMetadata({
        locale: currentLocale,
        path: '/projects',
        title: t('title'),
        description: t('description'),
        name: profile.name[currentLocale]
    })
}

export default async function ProjectsPage({params}: PageProps<'/[locale]/projects'>) {
    const {locale} = await params
    setRequestLocale(locale)
    const t = await getTranslations('projects')
    return (
        <div className="page page--projects">
            <Container>
                <div className="page-header page-header--lined">
                    <Heading id="projects-heading" level={1} size="large">
                        {t('title')}
                    </Heading>
                    <p>{t('description')}</p>
                    <span className="page-header__index">01 — 03</span>
                </div>
                <ProjectExplorer locale={locale as Locale} projects={projects} />
            </Container>
        </div>
    )
}
