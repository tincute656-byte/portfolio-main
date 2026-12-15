import {Icon} from '@/components/ui/Icon'
import {profile} from '@/content/profile'

type ContactChannelsProps = {
    emailLabel: string
    githubLabel: string
    facebookLabel: string
    instagramLabel: string
    linkedinLabel: string
    linkedinSoonLabel: string
    location: string
    note: string
}

export function ContactChannels({
    emailLabel,
    githubLabel,
    facebookLabel,
    instagramLabel,
    linkedinLabel,
    linkedinSoonLabel,
    location,
    note
}: ContactChannelsProps) {
    return (
        <aside className="contact-panel" aria-label={note}>
            <p className="eyebrow">{note}</p>
            <address className="contact-channel-list">
                <a className="contact-channel" href={'mailto:' + profile.email}>
                    <span className="contact-channel__icon">
                        <Icon name="mail" />
                    </span>
                    <span>
                        <small>{emailLabel}</small>
                        <b>{profile.email}</b>
                    </span>
                    <Icon name="arrow-right" />
                </a>
                <a className="contact-channel" href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                    <span className="contact-channel__icon">
                        <Icon name="github" />
                    </span>
                    <span>
                        <small>{githubLabel}</small>
                        <b>github.com/tincute656-byte</b>
                    </span>
                    <Icon name="external" />
                </a>
                <a className="contact-channel" href={profile.facebookUrl} target="_blank" rel="noopener noreferrer">
                    <span className="contact-channel__icon">
                        <Icon name="facebook" />
                    </span>
                    <span>
                        <small>{facebookLabel}</small>
                        <b>facebook.com</b>
                    </span>
                    <Icon name="external" />
                </a>
                <a className="contact-channel" href={profile.instagramUrl} target="_blank" rel="noopener noreferrer">
                    <span className="contact-channel__icon">
                        <Icon name="instagram" />
                    </span>
                    <span>
                        <small>{instagramLabel}</small>
                        <b>instagram.com/_xuantinnn</b>
                    </span>
                    <Icon name="external" />
                </a>
                <div className="contact-channel contact-channel--disabled" aria-label={linkedinSoonLabel}>
                    <span className="contact-channel__icon">
                        <Icon name="linkedin" />
                    </span>
                    <span>
                        <small>{linkedinLabel}</small>
                        <b>{linkedinSoonLabel}</b>
                    </span>
                </div>
            </address>
            <p className="contact-panel__hint">{location}</p>
        </aside>
    )
}
