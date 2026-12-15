import type {Locale} from '@/i18n/routing'
import {getFeaturedProjects} from '@/content/projects'
import {AboutMeSection} from './AboutMeSection'
import {FeaturedProjects} from './FeaturedProjects'
import {HeroSection} from './HeroSection'

export async function HomePage({locale}: {locale: Locale}) {
    const featuredProjects = getFeaturedProjects().map((project) => ({...project, summary: project.role}))

    return (
        <div className="page page--home">
            <HeroSection locale={locale} />
            <FeaturedProjects projects={featuredProjects} locale={locale} />
            <AboutMeSection locale={locale} />
        </div>
    )
}
