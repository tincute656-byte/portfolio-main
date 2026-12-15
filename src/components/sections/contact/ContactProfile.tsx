import {Icon} from '@/components/ui/Icon'
import {ProfileCard} from '@/components/composite/ProfileCard'
import type {Locale} from '@/i18n/routing'

type ContactProfileProps = {
    locale: Locale
    availability: string
    emailLabel: string
    githubLabel: string
    linkedinLabel: string
    linkedinSoonLabel: string
    facebookLabel: string
    instagramLabel: string
    portraitLabel: string
    saveLabel: string
}

export function ContactProfile({
    locale,
    availability,
    emailLabel,
    githubLabel,
    linkedinLabel,
    linkedinSoonLabel,
    facebookLabel,
    instagramLabel,
    portraitLabel,
    saveLabel
}: ContactProfileProps) {
    const saveAction = (
        <a
            className="button button--primary button--large contact-save"
            href="/contact.vcf"
            download="doan-xuan-tin.vcf"
            aria-label={saveLabel}>
            {saveLabel}
            <Icon name="arrow-down" className="button__icon" />
        </a>
    )

    return (
        <ProfileCard
            locale={locale}
            availability={availability}
            actions={saveAction}
            emailLabel={emailLabel}
            githubLabel={githubLabel}
            linkedinLabel={linkedinLabel}
            linkedinSoonLabel={linkedinSoonLabel}
            facebookLabel={facebookLabel}
            instagramLabel={instagramLabel}
            portraitLabel={portraitLabel}
        />
    )
}
