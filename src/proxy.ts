import createMiddleware from 'next-intl/middleware'
import {NextResponse, type NextRequest} from 'next/server'
import {routing, type Locale} from '@/i18n/routing'

const handleI18nRouting = createMiddleware(routing)

export default function proxy(request: NextRequest) {
    const firstSegment = request.nextUrl.pathname.split('/')[1]
    if (/^[a-z]{2}$/iu.test(firstSegment) && !routing.locales.includes(firstSegment as Locale)) {
        return NextResponse.next()
    }

    return handleI18nRouting(request)
}

export const config = {
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
}
