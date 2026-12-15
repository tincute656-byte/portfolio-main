import {profile} from '@/content/profile'
import {buildVCard} from '@/lib/vcard'

export function GET() {
    const body = new TextEncoder().encode(buildVCard(profile))

    return new Response(body, {
        headers: {
            'Content-Type': 'text/vcard; charset=utf-8',
            'Content-Disposition': 'attachment; filename="doan-xuan-tin.vcf"',
            'Cache-Control': 'private, no-store, max-age=0',
            'X-Content-Type-Options': 'nosniff'
        }
    })
}
