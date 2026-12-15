export type VCardProfile = {
    name: {vi: string}
    role: {en: string}
    email: string
    githubUrl: string
}

export function escapeVCardText(value: string) {
    return value
        .replace(/\\/g, '\\\\')
        .replace(/\r\n|\r|\n/g, '\\n')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,')
}

export function buildVCard(profile: VCardProfile) {
    const nameParts = profile.name.vi.trim().split(/\s+/).filter(Boolean)
    const familyName = nameParts.shift() ?? ''
    const givenName = nameParts.pop() ?? ''
    const additionalNames = nameParts.join(' ')
    const structuredName = [familyName, givenName, additionalNames, '', ''].map(escapeVCardText).join(';')

    return (
        [
            'BEGIN:VCARD',
            'VERSION:3.0',
            'FN:' + escapeVCardText(profile.name.vi),
            'N:' + structuredName,
            'TITLE:' + escapeVCardText(profile.role.en),
            'EMAIL;TYPE=INTERNET:' + profile.email,
            'URL:' + profile.githubUrl,
            'END:VCARD'
        ].join('\r\n') + '\r\n'
    )
}
