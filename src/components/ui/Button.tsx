import Link from 'next/link'
import type {AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEventHandler, ReactNode} from 'react'
import {Icon, type IconName} from './Icon'

type ButtonBaseProps = {
    children: ReactNode
    variant?: 'primary' | 'secondary' | 'quiet' | 'outline' | 'ghost' | 'light'
    size?: 'small' | 'medium' | 'large'
    icon?: IconName
    iconPosition?: 'start' | 'end'
    className?: string
}

type LinkButtonProps = ButtonBaseProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'href' | 'onClick'> & {
        href: string
        disabled?: boolean
        onClick?: MouseEventHandler<HTMLAnchorElement>
    }

type NativeButtonProps = ButtonBaseProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'onClick'> & {
        href?: undefined
        onClick?: MouseEventHandler<HTMLButtonElement>
    }

type ButtonProps = LinkButtonProps | NativeButtonProps

function isExternalHref(href: string) {
    return /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href) && !href.startsWith('/')
}

export function Button({
    children,
    href,
    variant = 'primary',
    size = 'medium',
    icon,
    iconPosition = 'end',
    className = '',
    disabled = false,
    onClick,
    ...props
}: ButtonProps) {
    const classes = ['button', 'button--' + variant, 'button--' + size, className].filter(Boolean).join(' ')
    const iconNode = icon ? <Icon name={icon} className="button__icon" /> : null
    const content = (
        <>
            {iconPosition === 'start' ? iconNode : null}
            {children}
            {iconPosition === 'end' ? iconNode : null}
        </>
    )

    if (href) {
        const anchorProps = props as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'href'>
        const handleClick: MouseEventHandler<HTMLAnchorElement> | undefined = disabled
            ? (event) => event.preventDefault()
            : onClick

        if (isExternalHref(href)) {
            return (
                <a
                    {...anchorProps}
                    href={disabled ? undefined : href}
                    className={classes}
                    aria-disabled={disabled || undefined}
                    tabIndex={disabled ? -1 : anchorProps.tabIndex}
                    onClick={handleClick}>
                    {content}
                </a>
            )
        }

        if (disabled) {
            return (
                <span className={classes} aria-disabled="true">
                    {content}
                </span>
            )
        }

        return (
            <Link {...anchorProps} href={href as never} className={classes} onClick={handleClick}>
                {content}
            </Link>
        )
    }

    const buttonProps = props as Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>
    return (
        <button
            {...buttonProps}
            type={buttonProps.type ?? 'button'}
            className={classes}
            disabled={disabled}
            onClick={onClick as MouseEventHandler<HTMLButtonElement> | undefined}>
            {content}
        </button>
    )
}
