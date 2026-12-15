import type {SVGProps} from 'react'

export type IconName =
    | 'arrow-down'
    | 'arrow-right'
    | 'arrow-up'
    | 'external'
    | 'mail'
    | 'github'
    | 'linkedin'
    | 'facebook'
    | 'instagram'
    | 'menu'
    | 'close'
    | 'spark'

const paths: Record<IconName, string[]> = {
    'arrow-down': ['M12 5v14', 'm19 12-7 7-7-7'],
    'arrow-right': ['M5 12h14', 'm12 5 7 7-7 7'],
    'arrow-up': ['M12 19V5', 'm5 12 7-7 7 7'],
    external: ['M14 4h6v6', 'M20 4 10 14', 'M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6'],
    mail: ['M4 6h16v12H4z', 'm4 7 8 6 8-6'],
    github: [
        'M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.2 13.2 0 0 0-6.9 0C5.4 1.2 4.2 1.6 4.2 1.6a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 2.7 8.8c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18.2V22'
    ],
    linkedin: ['M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z', 'M2 9h4v12H2z', 'M4 4h.01'],
    facebook: ['M15 21v-8h3l.5-4H15V7c0-1.2.5-2 2-2h1V2.2C17.2 2.1 16.2 2 15 2c-3.2 0-5 2-5 5.3V9H7v4h3v8'],
    instagram: [
        'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z',
        'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
        'M17.5 6.5h.01'
    ],
    menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
    close: ['M18 6 6 18', 'm6 6 12 12'],
    spark: [
        'm12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z',
        'm19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z'
    ]
}

type IconProps = SVGProps<SVGSVGElement> & {name: IconName}

export function Icon({name, ...props}: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...props}>
            {paths[name].map((path) => (
                <path d={path} key={path} />
            ))}
        </svg>
    )
}
