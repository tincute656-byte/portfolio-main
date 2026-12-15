'use client'

import {useLocale, useTranslations} from 'next-intl'
import {usePathname, useRouter} from '@/i18n/navigation'
import type {Locale} from '@/i18n/routing'
import {buildLocaleDestination} from '@/lib/ui-behavior'

type LanguageSwitcherProps = {
    onChange?: () => void
}

export function LanguageSwitcher({onChange}: LanguageSwitcherProps) {
    const currentLocale = useLocale() as Locale
    const pathname = usePathname()
    const router = useRouter()
    const t = useTranslations('navigation')

    function changeLocale(nextLocale: Locale) {
        if (nextLocale === currentLocale) return
        const url = new URL(window.location.href)
        const destination = buildLocaleDestination(pathname, url.search, url.hash)
        router.replace(destination as never, {locale: nextLocale})
        onChange?.()
    }

    return (
        <div className="language-switcher" role="group" aria-label={t('languageLabel')}>
            {(['en', 'vi'] as const).map((locale) => (
                <button
                    key={locale}
                    type="button"
                    onClick={() => changeLocale(locale)}
                    aria-pressed={currentLocale === locale}
                    lang={locale}>
                    {locale.toUpperCase()}
                </button>
            ))}
        </div>
    )
}
