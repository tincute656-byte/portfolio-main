import type {Metadata} from 'next'
import {getTranslations, setRequestLocale} from 'next-intl/server'
import {ArrowRightIcon, ExternalIcon} from '@/components/ui/Icons'
import {aboutContent, profile, type Locale} from '@/data/portfolio'
import {Link} from '@/i18n/navigation'

type PageProps = {
    params: Promise<{locale: string}>
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
    const {locale} = await params
    const t = await getTranslations({locale, namespace: 'AboutPage'})
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    const pathname = '/' + locale + '/about'

    return {
        title: `${profile.name} — ${t('metadataTitle')}`,
        description: aboutContent.story[locale as Locale],
        alternates: {
            ...(siteUrl ? {canonical: new URL(pathname, siteUrl).toString()} : {}),
            languages: {
                en: siteUrl ? new URL('/en/about', siteUrl).toString() : '/en/about',
                vi: siteUrl ? new URL('/vi/about', siteUrl).toString() : '/vi/about'
            }
        }
    }
}

export default async function AboutPage({params}: PageProps) {
    const {locale: rawLocale} = await params
    const locale = rawLocale as Locale
    setRequestLocale(locale)
    const t = await getTranslations({locale, namespace: 'AboutPage'})

    return (
        <>
            <section className="page-container inner-page about-page">
                <div className="about-intro-grid">
                    <div className="about-intro-copy">
                        <p className="eyebrow">{t('eyebrow')} <span>·</span> C++ / WEB</p>
                        <h1>{aboutContent.headline[locale]}</h1>
                        <p className="about-story">{aboutContent.story[locale]}</p>
                        <div className="author-stamp">
                            <span className="author-monogram">{profile.initials}</span>
                            <span>{t('githubAttribution')}</span>
                        </div>
                    </div>
                    <div className="about-visual" role="img" aria-label={locale === 'vi' ? 'Sơ đồ thể hiện cách tổ chức và kết nối các phần của phần mềm' : 'Diagram showing how the parts of a software system connect'}>
                        <div className="about-diagram-grid" aria-hidden="true" />
                        <div className="diagram-node diagram-node-core">CORE</div>
                        <div className="diagram-node diagram-node-ui">INTERFACE</div>
                        <div className="diagram-node diagram-node-data">DATA</div>
                        <div className="diagram-node diagram-node-api">API</div>
                        <span className="diagram-link diagram-link-one" aria-hidden="true" />
                        <span className="diagram-link diagram-link-two" aria-hidden="true" />
                        <span className="diagram-link diagram-link-three" aria-hidden="true" />
                        <span className="about-visual-caption">CLEAR BOUNDARIES · BETTER SYSTEMS</span>
                    </div>
                </div>
            </section>

            <section className="workflow-section page-container">
                <div className="workflow-aside">
                    <p className="eyebrow">{t('workflowEyebrow')}</p>
                    <span className="large-index">01</span>
                </div>
                <div className="workflow-copy">
                    <h2>{aboutContent.workflowHeadline[locale]}</h2>
                    <p>{aboutContent.workflow[locale]}</p>
                    <div className="workflow-principles">
                        <span>01 <b>Structure</b></span>
                        <span>02 <b>Communication</b></span>
                        <span>03 <b>Iteration</b></span>
                    </div>
                </div>
            </section>

            <section className="roadmap-section" data-theme="dark">
                <div className="page-container">
                    <div className="roadmap-heading">
                        <p className="eyebrow">{t('planEyebrow')}</p>
                        <h2>{t('planTitle')}</h2>
                        <p>{aboutContent.roadmapSubtitle[locale]}</p>
                    </div>
                    <aside className="roadmap-context">
                        <span className="eyebrow">{t('planContextLabel')}</span>
                        <p>{aboutContent.roadmapContext[locale]}</p>
                    </aside>
                    <ol className="roadmap-list">
                        {aboutContent.milestones.map((milestone, index) => (
                            <li key={milestone.period}>
                                <span className="roadmap-number">0{index + 1}</span>
                                <span className="roadmap-period">{milestone.period}</span>
                                <div>
                                    <h3>{milestone.title[locale]}</h3>
                                    <p>{milestone.body[locale]}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="about-cta-section page-container">
                <div>
                    <p className="eyebrow">{profile.name} · {profile.location[locale]}</p>
                    <h2>{t('contactPrompt')}</h2>
                </div>
                <div className="about-cta-actions">
                    <Link className="button button-primary" href="/contact">
                        {locale === 'vi' ? 'Liên hệ với mình' : 'Contact me'} <ArrowRightIcon />
                    </Link>
                    <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
                        GitHub <ExternalIcon />
                    </a>
                </div>
            </section>
        </>
    )
}
