import {getTranslations} from 'next-intl/server'
import {HomePage} from '@/components/sections/home/HomePage'
import {profile} from '@/content/profile'
import type {Locale} from '@/i18n/routing'
import {createPageMetadata} from '@/lib/site-metadata.mjs'

export async function generateMetadata({params}: PageProps<'/[locale]'>) {
    const {locale: requestedLocale} = await params
    const locale = requestedLocale as Locale
    const t = await getTranslations({locale, namespace: 'metadata.pages.home'})
    return createPageMetadata({
        locale,
        path: '',
        title: t('title'),
        description: t('description'),
        name: profile.name[locale]
    })
}

export default async function LocaleHomePage({params}: PageProps<'/[locale]'>) {
    const {locale} = await params
    return <HomePage locale={locale as Locale} />
}
