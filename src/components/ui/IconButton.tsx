import type {ButtonHTMLAttributes} from 'react'
import {Icon, type IconName} from './Icon'

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> & {
    icon: IconName
    'aria-label': string
    iconClassName?: string
    variant?: 'neutral' | 'inverse' | 'ghost'
}

export function IconButton({
    icon,
    iconClassName = '',
    className = '',
    type = 'button',
    variant = 'neutral',
    ...props
}: IconButtonProps) {
    return (
        <button
            type={type}
            className={'icon-button icon-button--' + variant + (className ? ' ' + className : '')}
            {...props}>
            <Icon name={icon} className={iconClassName || undefined} />
        </button>
    )
}
