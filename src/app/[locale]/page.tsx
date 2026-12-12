import type {Metadata} from 'next'
import {getTranslations, setRequestLocale} from 'next-intl/server'
import {FeaturedWork} from '@/components/portfolio/FeaturedWork'
import {ProfileAvatar} from '@/components/portfolio/ProfileAvatar'
import {ArrowDownIcon, ArrowRightIcon, GithubIcon, MailIcon} from '@/components/ui/Icons'
import {aboutContent, homeContent, profile, projects, type Locale} from '@/data/portfolio'
import {Link} from '@/i18n/navigation'

type PageProps = {
    params: Promise<{locale: string}>
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
    const {locale} = await params
    const t = await getTranslations({locale, namespace: 'Metadata'})
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    const pathname = '/' + locale

    return {
        title: t('title'),
        description: t('description'),
        alternates: {
            ...(siteUrl ? {canonical: new URL(pathname, siteUrl).toString()} : {}),
            languages: {
                en: siteUrl ? new URL('/en', siteUrl).toString() : '/en',
                vi: siteUrl ? new URL('/vi', siteUrl).toString() : '/vi'
            }
        }
    }
}

export default async function HomePage({params}: PageProps) {
    const {locale: rawLocale} = await params
    const locale = rawLocale as Locale
    setRequestLocale(locale)
    const t = await getTranslations({locale, namespace: 'HomePage'})
    const featuredProjects = projects.filter((project) => project.featured)
    const greeting = locale === 'vi' ? 'Chào, mình là' : "Hi, I'm"
    const displayedName = locale === 'vi' ? profile.nativeName : profile.name
    const secondaryName = locale === 'vi' ? profile.name : profile.nativeName

    return (
        <>
            <section className="hero-section page-container">
                <div className="hero-copy">
                    <p className="eyebrow hero-eyebrow">{profile.role[locale]} <span>·</span> {profile.location[locale]}</p>
                    <h1>{greeting}<br /><span>{displayedName}</span></h1>
                    <p className="hero-native-name">({secondaryName})</p>
                    <p className="hero-introduction">{homeContent.introduction[locale]}</p>
                    <a className="button button-primary hero-cta" href="#featured-projects">
                        {t('scrollCta')} <span className="button-icon"><ArrowDownIcon /></span>
                    </a>
                </div>

                <div className="hero-visual">
                    <div className="hero-visual-grid" aria-hidden="true" />
                    <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
                    <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
                    <ProfileAvatar label={t('avatarLabel')} />
                    <div className="hero-info-card hero-school-card">
                        <span className="eyebrow">{t('universityLabel')}</span>
                        <strong>UTC2</strong>
                        <span>{profile.major[locale]} · HCMC</span>
                    </div>
                    <div className="hero-info-card hero-quote-card">
                        <span className="eyebrow">{t('quoteLabel')}</span>
                        <p>“{profile.quote}”</p>
                        <span>— {profile.quoteAuthor}</span>
                    </div>
                    <div className="hero-social-rail">
                        <a href={'mailto:' + profile.email} aria-label={'Email ' + profile.email}>
                            <MailIcon /><span>Email</span>
                        </a>
                        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                            <GithubIcon /><span>GitHub</span>
                        </a>
                        <span className="social-soon" aria-label={locale === 'vi' ? 'LinkedIn sắp ra mắt' : 'LinkedIn coming soon'}>in</span>
                    </div>
                    <span className="hero-visual-index">01 <i>/</i> 03</span>
                </div>
            </section>

            <FeaturedWork projects={featuredProjects} locale={locale} />

            <section className="home-about-section" data-theme="dark">
                <div className="page-container home-about-grid">
                    <div className="home-about-index">
                        <span className="eyebrow">{t('aboutEyebrow')}</span>
                        <span className="large-index">02</span>
                        <span className="index-line" aria-hidden="true" />
                        <span className="mono-label">THOUGHTFUL BY DESIGN</span>
                    </div>
                    <div className="home-about-copy">
                        <h2>{t('aboutTitle')}</h2>
                        <p>{homeContent.aboutCopy[locale]}</p>
                        <p className="home-about-note">{aboutContent.workflowHeadline[locale]}</p>
                        <Link className="button button-light" href="/about">
                            {t('aboutCta')} <ArrowRightIcon />
                        </Link>
                    </div>
                    <div className="home-about-stamp" aria-hidden="true">
                        <span>STRUCTURE</span>
                        <span>+</span>
                        <span>CARE</span>
                        <span>→</span>
                        <b>SOFTWARE<br />THAT LASTS</b>
                    </div>
                </div>
            </section>
        </>
    )
}
