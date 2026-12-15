import type {ElementType, HTMLAttributes} from 'react'
import {getContainerClassName} from '@/lib/ui-behavior'

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
    width?: 'page' | 'reading'
    as?: ElementType
}

export function Container({children, className = '', width = 'page', as: Element = 'div', ...props}: ContainerProps) {
    return (
        <Element className={getContainerClassName(width, className)} {...props}>
            {children}
        </Element>
    )
}
