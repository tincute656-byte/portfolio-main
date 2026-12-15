import {Heading} from '@/components/ui/Heading'
import {Icon} from '@/components/ui/Icon'

type ContactPageHeaderProps = {
    eyebrow: string
    title: string
    description: string
}

export function ContactPageHeader({eyebrow, title, description}: ContactPageHeaderProps) {
    return (
        <section className="contact-heading" aria-labelledby="contact-title">
            <div className="contact-heading__copy">
                <p className="eyebrow">{eyebrow}</p>
                <Heading level={1} size="display" id="contact-title">
                    {title}
                </Heading>
                <p className="body-lead">{description}</p>
            </div>
            <div className="contact-heading__stamp" aria-hidden="true">
                <span>NFC</span>
                <Icon name="spark" />
            </div>
        </section>
    )
}
