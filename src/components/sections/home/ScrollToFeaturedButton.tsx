'use client'

import type {MouseEvent} from 'react'
import {Button} from '@/components/ui/Button'

export function ScrollToFeaturedButton({label}: {label: string}) {
    function scrollToFeatured(event: MouseEvent<HTMLAnchorElement>) {
        const target = document.getElementById('featured-projects')
        if (!target) return

        event.preventDefault()
        window.history.pushState(null, '', '#featured-projects')
        target.focus({preventScroll: true})
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        target.scrollIntoView({behavior, block: 'start'})
    }

    return (
        <Button href="#featured-projects" variant="primary" icon="arrow-down" onClick={scrollToFeatured}>
            {label}
        </Button>
    )
}
