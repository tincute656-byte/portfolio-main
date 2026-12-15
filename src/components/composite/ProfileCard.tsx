import type {ReactNode} from 'react'
import type {Locale} from '@/i18n/routing'
import {profile} from '@/content/profile'
import {MediaFrame} from './MediaFrame'
import {SocialLinks} from './SocialLinks'
import {Heading} from '@/components/ui/Heading'

type ProfileCardProps = {
    locale: Locale
    compact?: boolean
    availability?: string
    actions?: ReactNode
    emailLabel: string
    githubLabel: string
    linkedinLabel: string
    linkedinSoonLabel: string
    facebookLabel: string
    instagramLabel: string
    portraitLabel: string
}

export function ProfileCard({
    locale,
    compact = false,
    availability,
    actions,
    emailLabel,
    githubLabel,
    linkedinLabel,
    linkedinSoonLabel,
    facebookLabel,
    instagramLabel,
    portraitLabel
}: ProfileCardProps) {
    const name = profile.name[locale]
    return (
        <article className={'profile-card' + (compact ? ' profile-card--compact' : '')}>
            <MediaFrame
                variant="portrait"
                src={profile.portraitUrl}
                alt={name}
                label={portraitLabel}
                caption={name}
                className="profile-card__portrait"
            />
            <div className="profile-card__content">
                <p className="eyebrow">{profile.role[locale]}</p>
                <Heading level={2} size="headline">
                    {name}
                </Heading>
                <p className="profile-card__native">{profile.nativeName[locale]}</p>
                <p className="profile-card__note">{profile.note[locale]}</p>
                <p className="profile-card__school">
                    {profile.university[locale]}
                    <br />
                    <span>{profile.major[locale]}</span>
                </p>
                <p className="profile-card__location">
                    {profile.location[locale]} · {profile.timezone}
                </p>
                {availability ? (
                    <p className="profile-card__availability">
                        <i aria-hidden="true" />
                        {availability}
                    </p>
                ) : null}
                {actions ? <div className="profile-card__actions">{actions}</div> : null}
                <SocialLinks
                    compact
                    emailLabel={emailLabel}
                    githubLabel={githubLabel}
                    linkedinLabel={linkedinLabel}
                    linkedinSoonLabel={linkedinSoonLabel}
                    facebookLabel={facebookLabel}
                    instagramLabel={instagramLabel}
                />
            </div>
        </article>
    )
}
