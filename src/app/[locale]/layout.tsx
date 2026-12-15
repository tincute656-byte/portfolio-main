import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {NextIntlClientProvider} from 'next-intl'
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server'
import {Footer} from '@/components/layout/Footer'
import {Navbar} from '@/components/layout/Navbar'
import {profile} from '@/content/profile'
import {routing} from '@/i18n/routing'
import {createPageMetadata} from '@/lib/site-metadata.mjs'
import '../globals.css'

type LocaleLayoutProps = {
    children: React.ReactNode
    params: Promise<{locale: string}>
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({locale}))
}

export async function generateMetadata({params}: Pick<LocaleLayoutProps, 'params'>): Promise<Metadata> {
    const {locale: requestedLocale} = await params
    const locale = routing.locales.find((supported) => supported === requestedLocale)
    if (!locale) return {}
    setRequestLocale(locale)
    const t = await getTranslations({locale, namespace: 'metadata'})
    return createPageMetadata({
        locale,
        path: '',
        title: t('title'),
        description: t('description'),
        name: profile.name[locale]
    })
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
    const {locale: requestedLocale} = await params
    const locale = routing.locales.find((supported) => supported === requestedLocale)
    if (!locale) notFound()
    setRequestLocale(locale)
    const messages = await getMessages({locale})
    const navigation = await getTranslations({locale, namespace: 'navigation'})

    return (
        <html lang={locale} data-scroll-behavior="smooth" className="h-full antialiased">
            <body className="flex min-h-full flex-col">
                <NextIntlClientProvider locale={locale} messages={messages}>
                    <a className="skip-link" href="#main-content">
                        {navigation('skip')}
                    </a>
                    <Navbar />
                    <main id="main-content" className="site-main">
                        {children}
                    </main>
                    <Footer locale={locale} />
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
