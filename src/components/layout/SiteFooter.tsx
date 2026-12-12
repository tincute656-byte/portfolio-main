import {getTranslations} from 'next-intl/server'
import {cacheLife} from 'next/cache'
import {Link} from '@/i18n/navigation'
import {profile, type Locale} from '@/data/portfolio'
import {ArrowDownIcon, ArrowRightIcon, GithubIcon, MailIcon} from '@/components/ui/Icons'

const footerNavigation = [
    {href: '/', key: 'home'},
    {href: '/projects', key: 'projects'},
    {href: '/about', key: 'about'},
    {href: '/contact', key: 'contact'}
] as const

export async function SiteFooter({locale}: {locale: Locale}) {
    const navT = await getTranslations({locale, namespace: 'Navigation'})
    const t = await getTranslations({locale, namespace: 'Footer'})
    const commonT = await getTranslations({locale, namespace: 'Common'})
    const currentYear = await getCurrentYear()

    return (
        <footer className="site-footer" data-theme="dark">
            <div className="page-container">
                <div className="footer-topline">
                    <p>{t('closing')}</p>
                    <a className="back-to-top" href="#top" aria-label={commonT('backToTop')}>
                        <ArrowDownIcon />
                    </a>
                </div>
                <div className="footer-grid">
                    <div className="footer-identity">
                        <p className="footer-name">{profile.name}</p>
                        <p>{profile.role[locale]}</p>
                        <p>{t('identity')}</p>
                        <p>{profile.location[locale]}</p>
                    </div>
                    <nav aria-label={t('navigationTitle')}>
                        <h2>{t('navigationTitle')}</h2>
                        <ul>
                            {footerNavigation.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href}>
                                        {navT(item.key)} <ArrowRightIcon />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="footer-connect">
                        <h2>{t('connectTitle')}</h2>
                        <a href={'mailto:' + profile.email}>
                            <MailIcon /> {profile.email}
                        </a>
                        <a href={profile.github} target="_blank" rel="noreferrer">
                            <GithubIcon /> GitHub
                        </a>
                        <span className="footer-soon">{t('linkedin')}</span>
                    </div>
                </div>
                <p className="footer-wordmark" aria-hidden="true">
                    {profile.name.toLowerCase()}
                </p>
                <div className="footer-bottom">
                    <p>© {currentYear} {profile.name.toUpperCase()} · {profile.nativeName}</p>
                    <p>{profile.timezone}</p>
                </div>
            </div>
        </footer>
    )
}

async function getCurrentYear() {
    'use cache'
    cacheLife('max')
    return new Date().getFullYear()
}
