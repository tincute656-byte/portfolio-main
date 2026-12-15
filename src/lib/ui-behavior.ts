export function getFocusTrapTarget(activeIndex: number, focusableCount: number, shiftKey: boolean): number | null {
    if (focusableCount === 0) return null
    if (activeIndex === -1) return shiftKey ? focusableCount - 1 : 0
    if (shiftKey && activeIndex === 0) return focusableCount - 1
    if (!shiftKey && activeIndex === focusableCount - 1) return 0
    return null
}

export function buildLocaleDestination(pathname: string, search: string, hash: string): string {
    return pathname + search + hash
}

export function getContainerClassName(width: 'page' | 'reading', className = ''): string {
    return ['container', width === 'reading' ? 'container--reading' : '', className].filter(Boolean).join(' ')
}
