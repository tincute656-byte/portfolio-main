import {getTranslations} from 'next-intl/server'
import {Link} from '@/i18n/navigation'
import {profile} from '@/content/profile'
import type {Locale} from '@/i18n/routing'
import {BackToTop} from './BackToTop'
import {SocialLinks} from '@/components/composite/SocialLinks'

const items = [
    {label: 'home', href: '/'},
    {label: 'projects', href: '/projects'},
    {label: 'about', href: '/about'},
    {label: 'contact', href: '/contact'}
] as const

export async function Footer({locale}: {locale: Locale}) {
    const t = await getTranslations({locale, namespace: 'footer'})
    const n = await getTranslations({locale, namespace: 'navigation'})
    const contact = await getTranslations({locale, namespace: 'contact'})
    const name = profile.name[locale]

    return (
        <footer className="site-footer" id="footer">
            <div className="container">
                <div className="site-footer__top">
                    <p>{t('closing')}</p>
                    <BackToTop />
                </div>
                <div className="site-footer__directory">
                    <section>
                        <p className="eyebrow">{name}</p>
                        <p>{profile.role[locale]}</p>
                        <p className="site-footer__muted">
                            ↳ {profile.university[locale]} · {profile.major[locale]}
                        </p>
                        <p className="site-footer__muted">{profile.location[locale]}</p>
                    </section>
                    <nav aria-label={t('navigation')}>
                        <p className="eyebrow">{t('navigation')}</p>
                        <div className="site-footer__nav-grid">
                            {items.map((item) => (
                                <Link key={item.href} href={item.href as never}>
                                    {n(item.label)}
                                </Link>
                            ))}
                        </div>
                    </nav>
                    <section>
                        <p className="eyebrow">{t('connect')}</p>
                        <SocialLinks
                            compact
                            emailLabel={contact('email')}
                            githubLabel={contact('github')}
                            linkedinLabel={contact('linkedin')}
                            linkedinSoonLabel={t('linkedinSoon')}
                            facebookLabel={contact('facebook')}
                            instagramLabel={contact('instagram')}
                        />
                    </section>
                </div>
                <p className="site-footer__wordmark" aria-hidden="true">
                    {name.toLowerCase()}
                </p>
                <p className="site-footer__design-mark">{t('brand')}</p>
                <div className="site-footer__bottom">
                    <span>© 2026 {name.toUpperCase()}</span>
                    <span>{profile.nativeName[locale]}</span>
                    <span>{t('utc')}</span>
                </div>
            </div>
        </footer>
    )
}
