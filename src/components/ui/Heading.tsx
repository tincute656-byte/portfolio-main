import type {ReactNode} from 'react'

type HeadingProps = {
    children: ReactNode
    eyebrow?: ReactNode
    level?: 1 | 2 | 3 | 4 | 5 | 6
    size?: 'display' | 'headline' | 'headline-md' | 'title' | 'large' | 'medium'
    className?: string
    centered?: boolean
    id?: string
}

export function Heading({
    children,
    eyebrow,
    level = 2,
    size = 'large',
    className = '',
    centered = false,
    id
}: HeadingProps) {
    const TagName = ('h' + level) as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    const scale = size === 'headline' ? 'large' : size === 'headline-md' ? 'medium' : size === 'title' ? 'title' : size
    return (
        <div
            className={
                'heading-block heading-block--' +
                scale +
                (centered ? ' heading-block--centered' : '') +
                (className ? ' ' + className : '')
            }>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <TagName id={id} className={'heading heading--' + scale}>
                {children}
            </TagName>
        </div>
    )
}
