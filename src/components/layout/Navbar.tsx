'use client'

import {useLocale, useTranslations} from 'next-intl'
import {usePathname, Link} from '@/i18n/navigation'
import type {Locale} from '@/i18n/routing'
import {LanguageSwitcher} from './LanguageSwitcher'
import {MobileMenu} from './MobileMenu'

const items = [
    {label: 'home', href: '/'},
    {label: 'projects', href: '/projects'},
    {label: 'about', href: '/about'},
    {label: 'contact', href: '/contact'}
] as const

export function Navbar() {
    const t = useTranslations('navigation')
    const pathname = usePathname()
    const locale = useLocale() as Locale

    return (
        <header className="site-header">
            <div className="navbar">
                <div className="navbar__brand">
                    <Link href="/">
                        <span>N</span>
                        <i>·</i>
                        <span>T</span>
                        <span className="sr-only">{t('brandHome')}</span>
                    </Link>
                </div>
                <nav className="navbar__desktop" aria-label={t('landmark')}>
                    {items.map((item) => {
                        const active = pathname === item.href
                        return (
                            <Link key={item.href} href={item.href as never} aria-current={active ? 'page' : undefined}>
                                {t(item.label)}
                            </Link>
                        )
                    })}
                    <span className="navbar__divider" aria-hidden="true" />
                    <LanguageSwitcher />
                </nav>
                <div className="navbar__mobile">
                    <MobileMenu />
                    <span className="navbar__mobile-locale">{locale.toUpperCase()}</span>
                </div>
            </div>
        </header>
    )
}
