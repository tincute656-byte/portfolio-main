import Image from 'next/image'
import type {ReactNode} from 'react'
import type {ProjectPreview} from '@/content/projects'

export type MediaVariant = ProjectPreview | 'portrait' | 'architecture' | 'workflow'

type MediaFrameProps = {
    variant: MediaVariant
    label: string
    src?: string | null
    alt?: string
    caption?: string
    className?: string
    children?: ReactNode
}

export function MediaFrame({variant, label, src, alt, caption, className = '', children}: MediaFrameProps) {
    const imageSource = src?.trim()
    return (
        <div className={'media-frame media-frame--' + variant + (className ? ' ' + className : '')}>
            {imageSource ? (
                <Image
                    className="media-frame__image"
                    src={imageSource}
                    alt={alt ?? label}
                    fill
                    sizes="(max-width: 48rem) 100vw, (max-width: 75rem) 60vw, 50rem"
                />
            ) : (
                <div className="media-frame__placeholder" role="img" aria-label={label}>
                    <span className="media-frame__placeholder-label" aria-hidden="true">
                        [ {label} ]
                    </span>
                    {caption ? <span className="media-frame__caption">{caption}</span> : null}
                </div>
            )}
            {children}
        </div>
    )
}
