'use client'

import {useEffect, useRef, useState} from 'react'
import {useLocale, useTranslations} from 'next-intl'
import {usePathname, Link} from '@/i18n/navigation'
import {Icon} from '@/components/ui/Icon'
import {IconButton} from '@/components/ui/IconButton'
import type {Locale} from '@/i18n/routing'
import {getFocusTrapTarget} from '@/lib/ui-behavior'
import {LanguageSwitcher} from './LanguageSwitcher'

const items = [
    {label: 'home', href: '/'},
    {label: 'projects', href: '/projects'},
    {label: 'about', href: '/about'},
    {label: 'contact', href: '/contact'}
] as const

export function MobileMenu() {
    const [open, setOpen] = useState(false)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const panelRef = useRef<HTMLElement>(null)
    const restoreFocusRef = useRef(true)
    const t = useTranslations('navigation')
    const pathname = usePathname()
    const locale = useLocale() as Locale

    function closeMenu(restoreFocus = true) {
        restoreFocusRef.current = restoreFocus
        setOpen(false)
    }

    useEffect(() => {
        if (!open) return
        const panel = panelRef.current
        const trigger = triggerRef.current
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        panel?.querySelector<HTMLElement>('[data-dialog-initial-focus]')?.focus()
        function onKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                closeMenu()
                return
            }
            if (event.key !== 'Tab' || !panel) return
            const focusable = Array.from(
                panel.querySelectorAll<HTMLElement>(
                    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
                )
            ).filter((element) => !element.hasAttribute('hidden') && element.getAttribute('aria-hidden') !== 'true')
            const activeIndex = focusable.indexOf(document.activeElement as HTMLElement)
            const nextIndex = getFocusTrapTarget(activeIndex, focusable.length, event.shiftKey)
            if (nextIndex === null) return
            event.preventDefault()
            focusable[nextIndex]?.focus()
        }
        document.addEventListener('keydown', onKeyDown)
        return () => {
            document.removeEventListener('keydown', onKeyDown)
            document.body.style.overflow = previousOverflow
            if (restoreFocusRef.current) trigger?.focus()
        }
    }, [open])

    return (
        <>
            <button
                ref={triggerRef}
                className="mobile-menu-trigger"
                type="button"
                aria-expanded={open}
                aria-controls="mobile-navigation"
                aria-label={open ? t('closeMenu') : t('menu')}
                onClick={() => {
                    if (open) {
                        closeMenu()
                    } else {
                        restoreFocusRef.current = true
                        setOpen(true)
                    }
                }}>
                <Icon name={open ? 'close' : 'menu'} />
            </button>
            <div
                className="mobile-menu-backdrop"
                hidden={!open}
                onClick={(event) => {
                    if (event.target === event.currentTarget) closeMenu()
                }}>
                <section
                    ref={panelRef}
                    className="mobile-menu-panel"
                    id="mobile-navigation"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="mobile-menu-title"
                    aria-describedby="mobile-menu-description">
                    <header className="mobile-menu-panel__header">
                        <p className="eyebrow">{t('landmark')}</p>
                        <IconButton
                            icon="close"
                            aria-label={t('closeMenu')}
                            data-dialog-initial-focus="true"
                            onClick={() => closeMenu()}
                        />
                    </header>
                    <h2 className="sr-only" id="mobile-menu-title">
                        {t('dialogTitle')}
                    </h2>
                    <p className="sr-only" id="mobile-menu-description">
                        {t('dialogDescription')}
                    </p>
                    <nav aria-label={t('landmark')}>
                        <div className="mobile-menu-panel__links">
                            {items.map((item, index) => {
                                const active = pathname === item.href
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href as never}
                                        onClick={() => closeMenu(false)}
                                        aria-current={active ? 'page' : undefined}>
                                        <span className="mobile-menu-panel__number">0{index + 1}</span>
                                        {t(item.label)}
                                    </Link>
                                )
                            })}
                        </div>
                    </nav>
                    <div className="mobile-menu-panel__footer">
                        <p className="mobile-menu-panel__locale">{locale.toUpperCase()}</p>
                        <LanguageSwitcher onChange={() => closeMenu(false)} />
                    </div>
                </section>
            </div>
        </>
    )
}
