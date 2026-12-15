import {getTranslations} from 'next-intl/server'
import {profile} from '@/content/profile'
import type {Locale} from '@/i18n/routing'
import {SocialLinks} from '@/components/composite/SocialLinks'
import {Container} from '@/components/ui/Container'
import {Heading} from '@/components/ui/Heading'
import {ScrollToFeaturedButton} from './ScrollToFeaturedButton'
import {HeroPortraitExperience} from './HeroPortraitExperience'

export async function HeroSection({locale}: {locale: Locale}) {
    const t = await getTranslations('home')
    const contact = await getTranslations('contact')

    return (
        <section className="hero-section" id="top" aria-labelledby="hero-heading">
            <HeroPortraitExperience
                imageSrc={profile.heroPortraitUrl}
                imageAlt={t('portraitAlt', {name: profile.name[locale]})}
                formalNote={t('formalNote')}
                tipHatLabel={t('tipHat')}
                hiLabel={t('hiCallout')}
                quips={[t('quipOne'), t('quipTwo'), t('quipThree')]}
                tags={[t('tagOne'), t('tagTwo'), t('tagThree')]}
                footer={
                    <Container className="hero-footer">
                        <SocialLinks
                            emailLabel={contact('email')}
                            githubLabel={contact('github')}
                            linkedinLabel={contact('linkedin')}
                            linkedinSoonLabel={contact('linkedinSoon')}
                            facebookLabel={contact('facebook')}
                            instagramLabel={contact('instagram')}
                        />
                        <ScrollToFeaturedButton label={t('scroll')} />
                    </Container>
                }>
                <Container className="hero-copy-shell">
                    <div className="hero-copy">
                        <Heading id="hero-heading" level={1} size="display" className="hero-heading">
                            <span className="hero-heading__greeting">{t('greeting')}</span>{' '}
                            <span className="hero-heading__name">{profile.name[locale]}</span>
                        </Heading>
                        <p className="hero-copy__subtitle">{t('subtitle')}</p>
                    </div>
                </Container>
            </HeroPortraitExperience>
        </section>
    )
}
