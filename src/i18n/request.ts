import {getRequestConfig} from 'next-intl/server'
import {routing} from './routing'

export default getRequestConfig(async ({requestLocale}) => {
    const requestedLocale = await requestLocale
    const locale = routing.locales.find((supported) => supported === requestedLocale) ?? routing.defaultLocale
    const messages =
        locale === 'vi' ? (await import('../messages/vi.json')).default : (await import('../messages/en.json')).default

    return {locale, messages}
})
