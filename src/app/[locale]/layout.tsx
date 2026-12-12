import type {Metadata} from 'next'
import {Caveat, Inter, Source_Code_Pro} from 'next/font/google'
import {hasLocale, NextIntlClientProvider} from 'next-intl'
import {getMessages, setRequestLocale} from 'next-intl/server'
import {notFound} from 'next/navigation'
import {routing} from '@/i18n/routing'
import {SiteFooter} from '@/components/layout/SiteFooter'
import {SiteHeader} from '@/components/layout/SiteHeader'
import {profile} from '@/data/portfolio'
import './globals.css'

const inter = Inter({
    variable: '--font-inter',
    subsets: ['latin', 'vietnamese'],
    display: 'swap'
})

const sourceCodePro = Source_Code_Pro({
    variable: '--font-source-code',
    subsets: ['latin'],
    display: 'swap'
})

const caveat = Caveat({
    variable: '--font-caveat',
    subsets: ['latin'],
    display: 'swap'
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

export const metadata: Metadata = {
    ...(siteUrl ? {metadataBase: new URL(siteUrl)} : {}),
    title: `${profile.name} — Software Engineer`,
    description: `Information Technology student building structured, thoughtful software in Ho Chi Minh City with ${profile.name}.`,
    openGraph: {
        type: 'website',
        siteName: `${profile.name} — Portfolio`,
        title: `${profile.name} — Software Engineer`,
        description: `Projects, engineering approach, and contact information for ${profile.name}.`
    }
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({locale}))
}

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode
    params: Promise<{locale: string}>
}) {
    const {locale} = await params

    if (!hasLocale(routing.locales, locale)) notFound()

    setRequestLocale(locale)
    const messages = await getMessages()

    return (
        <html lang={locale} className={inter.variable + ' ' + sourceCodePro.variable + ' ' + caveat.variable}>
            <body>
                <NextIntlClientProvider messages={messages}>
                    <SiteHeader />
                    <main id="main-content">{children}</main>
                    <SiteFooter locale={locale} />
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
