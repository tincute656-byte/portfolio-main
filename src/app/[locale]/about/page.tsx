import {getTranslations, setRequestLocale} from 'next-intl/server'
import {Container} from '@/components/ui/Container'
import {AboutIntroduction} from '@/components/sections/about/AboutIntroduction'
import {HowIWorkSection} from '@/components/sections/about/HowIWorkSection'
import {CareerOrientationSection} from '@/components/sections/about/CareerOrientationSection'
import {AboutClosingCTA} from '@/components/sections/about/AboutClosingCTA'
import {profile} from '@/content/profile'
import {createPageMetadata} from '@/lib/site-metadata.mjs'
import {routing, type Locale} from '@/i18n/routing'

export async function generateMetadata({params}: PageProps<'/[locale]/about'>) {
    const {locale} = await params
    const validLocale = routing.locales.includes(locale as Locale) ? (locale as Locale) : routing.defaultLocale
    const t = await getTranslations({locale: validLocale, namespace: 'metadata.pages.about'})
    return createPageMetadata({
        locale: validLocale,
        path: '/about',
        title: t('title'),
        description: t('description'),
        name: profile.name[validLocale]
    })
}

export default async function AboutPage({params}: PageProps<'/[locale]/about'>) {
    const {locale} = await params
    const currentLocale = routing.locales.includes(locale as Locale) ? (locale as Locale) : routing.defaultLocale
    setRequestLocale(currentLocale)

    return (
        <div className="page page--about">
            <Container>
                <AboutIntroduction locale={currentLocale} />
                <HowIWorkSection />
                <CareerOrientationSection locale={currentLocale} />
                <AboutClosingCTA locale={currentLocale} />
            </Container>
        </div>
    )
}
