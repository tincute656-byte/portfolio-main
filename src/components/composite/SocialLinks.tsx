import {profile} from '@/content/profile'
import {Icon} from '@/components/ui/Icon'

type SocialLinksProps = {
    emailLabel: string
    githubLabel: string
    linkedinLabel: string
    linkedinSoonLabel: string
    facebookLabel: string
    instagramLabel: string
    compact?: boolean
}

export function SocialLinks({
    emailLabel,
    githubLabel,
    linkedinLabel,
    linkedinSoonLabel,
    facebookLabel,
    instagramLabel,
    compact = false
}: SocialLinksProps) {
    return (
        <ul className={'social-links' + (compact ? ' social-links--compact' : '')}>
            <li>
                <a href={'mailto:' + profile.email} aria-label={emailLabel}>
                    <Icon name="mail" />
                    <span>{emailLabel}</span>
                </a>
            </li>
            <li>
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={githubLabel}>
                    <Icon name="github" />
                    <span>{githubLabel}</span>
                </a>
            </li>
            <li>
                <a href={profile.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label={facebookLabel}>
                    <Icon name="facebook" />
                    <span>{facebookLabel}</span>
                </a>
            </li>
            <li>
                <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={instagramLabel}>
                    <Icon name="instagram" />
                    <span>{instagramLabel}</span>
                </a>
            </li>
            <li>
                {profile.linkedinUrl ? (
                    <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={linkedinLabel}>
                        <Icon name="linkedin" />
                        <span>{linkedinLabel}</span>
                    </a>
                ) : (
                    <span className="social-links__disabled" aria-label={linkedinSoonLabel} aria-disabled="true">
                        <Icon name="linkedin" />
                        <span>{linkedinSoonLabel}</span>
                    </span>
                )}
            </li>
        </ul>
    )
}
