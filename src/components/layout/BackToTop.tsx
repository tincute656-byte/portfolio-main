'use client'

import {useTranslations} from 'next-intl'
import {Icon} from '@/components/ui/Icon'

export function BackToTop() {
    const t = useTranslations('footer')

    function returnToTop() {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({top: 0, behavior: reducedMotion ? 'auto' : 'smooth'})
        document.querySelector<HTMLAnchorElement>('.skip-link')?.focus({preventScroll: true})
    }

    return (
        <button type="button" className="back-to-top" onClick={returnToTop} aria-label={t('backToTop')}>
            <Icon name="arrow-up" />
            <span>{t('backToTop')}</span>
        </button>
    )
}
