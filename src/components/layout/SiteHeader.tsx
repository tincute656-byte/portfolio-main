'use client'

import {useEffect, useState} from 'react'
import {useLocale, useTranslations} from 'next-intl'
import {Link, usePathname} from '@/i18n/navigation'
import {profile, type Locale} from '@/data/portfolio'
import {CloseIcon, MenuIcon} from '@/components/ui/Icons'

const navigation = [
    {href: '/', key: 'home'},
    {href: '/projects', key: 'projects'},
    {href: '/about', key: 'about'},
    {href: '/contact', key: 'contact'}
] as const

function LanguageSwitcher() {
    const locale = useLocale() as Locale
    const pathname = usePathname()
    const t = useTranslations('Navigation')
    const [hash, setHash] = useState('')

    useEffect(() => {
        const syncHash = () => setHash(window.location.hash)
        syncHash()
        window.addEventListener('hashchange', syncHash)
        return () => window.removeEventListener('hashchange', syncHash)
    }, [])

    const locales: Locale[] = ['en', 'vi']

    return (
        <div className="language-switch" role="group" aria-label={t('language')}>
            {locales.map((nextLocale) => (
                <Link
                    key={nextLocale}
                    href={(pathname + hash) as never}
                    locale={nextLocale}
                    aria-current={locale === nextLocale ? 'page' : undefined}
                    className={locale === nextLocale ? 'language-option is-current' : 'language-option'}>
                    {nextLocale.toUpperCase()}
                </Link>
            ))}
        </div>
    )
}

export function SiteHeader() {
    const t = useTranslations('Navigation')
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        if (!menuOpen) return
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMenuOpen(false)
        }
        window.addEventListener('keydown', closeOnEscape)
        return () => window.removeEventListener('keydown', closeOnEscape)
    }, [menuOpen])

    useEffect(() => setMenuOpen(false), [pathname])

    const linkItems = navigation.map((item) => {
        const label = t(item.key)
        const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href + '/'))
        return (
            <li key={item.href}>
                <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={active ? 'nav-link is-active' : 'nav-link'}
                    onClick={() => setMenuOpen(false)}>
                    {label}
                </Link>
            </li>
        )
    })

    return (
        <>
            <a className="skip-link" href="#main-content">
                {t('skipToContent')}
            </a>
            <header className="site-header" id="top">
                <div className="header-rule">
                    <Link className="brand-mark" href="/" aria-label={`${profile.name} — ${t('home')}`}>
                        {profile.initials}<span className="brand-period">.</span>
                    </Link>
                    <div className="header-pill">
                        <nav className="desktop-navigation" aria-label={t('mainNavigation')}>
                            <ul>{linkItems}</ul>
                        </nav>
                        <div className="header-divider" aria-hidden="true" />
                        <LanguageSwitcher />
                        <button
                            className="mobile-menu-trigger"
                            type="button"
                            aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                            onClick={() => setMenuOpen((open) => !open)}>
                            {menuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>
            </header>
            <button
                className={menuOpen ? 'mobile-menu-backdrop is-visible' : 'mobile-menu-backdrop'}
                type="button"
                aria-label={t('closeMenu')}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
            />
            <nav
                className={menuOpen ? 'mobile-menu-panel is-open' : 'mobile-menu-panel'}
                id="mobile-navigation"
                aria-label={t('mobileNavigation')}
                aria-hidden={!menuOpen}>
                <div className="mobile-menu-heading">
                    <span className="eyebrow">{profile.name.toUpperCase()}</span>
                    <button type="button" aria-label={t('closeMenu')} onClick={() => setMenuOpen(false)}>
                        <CloseIcon />
                    </button>
                </div>
                <ul>{linkItems}</ul>
                <p className="mobile-menu-footnote">Ho Chi Minh City · UTC +7</p>
            </nav>
        </>
    )
}
