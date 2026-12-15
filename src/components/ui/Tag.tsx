import type {HTMLAttributes, ReactNode} from 'react'

export function Tag({children, className = '', ...props}: HTMLAttributes<HTMLSpanElement> & {children: ReactNode}) {
    return (
        <span className={'tag' + (className ? ' ' + className : '')} {...props}>
            {children}
        </span>
    )
}
