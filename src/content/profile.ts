import type {Locale, LocalizedText} from '@/i18n/routing'

export const profile = {
    name: {
        en: 'Doan Xuan Tin',
        vi: 'Đoàn Xuân Tín'
    } satisfies LocalizedText,
    nativeName: {
        en: 'Đoàn Xuân Tín',
        vi: 'Doan Xuan Tin'
    } satisfies LocalizedText,
    role: {
        en: 'Software Engineer (Intern / Fresher)',
        vi: 'Software Engineer (Intern / Fresher)'
    } satisfies LocalizedText,
    location: {
        en: 'Ho Chi Minh City, Vietnam',
        vi: 'TP. Hồ Chí Minh, Việt Nam'
    } satisfies LocalizedText,
    university: {
        en: 'University of Transport and Communications · Campus in Ho Chi Minh City',
        vi: 'Trường Đại học Giao thông Vận tải · Phân hiệu TP. Hồ Chí Minh'
    } satisfies LocalizedText,
    major: {
        en: 'Information Technology',
        vi: 'Công nghệ thông tin'
    } satisfies LocalizedText,
    note: {
        en: 'I build dependable software with clear structure and thoughtful interfaces.',
        vi: 'Mình xây dựng phần mềm đáng tin cậy với cấu trúc rõ ràng và giao diện chỉn chu.'
    } satisfies LocalizedText,
    portraitUrl: '/images/profile/portrait-doan-xuan-tin.jpg',
    heroPortraitUrl: '/images/profile/portrait-doan-xuan-tin.jpg',
    email: 'tincute656@gmail.com',
    githubUrl: 'https://github.com/tincute656-byte',
    facebookUrl: 'https://www.facebook.com/share/1HWtV9WBpg/?mibextid=wwXIfr',
    instagramUrl: 'https://www.instagram.com/_xuantinnn?lqvp=MTlhbWdmOGMxOGNzaA%3D%3D&utm_source=qr',
    linkedinUrl: null as string | null,
    cvPath: null as string | null,
    timezone: 'UTC +7'
} as const

export function getProfileLabel(value: LocalizedText, locale: Locale) {
    return value[locale]
}
