import type {LocalizedText} from '@/i18n/routing'

export type RoadmapMilestone = {
    id: string
    number: string
    period: LocalizedText
    organization?: LocalizedText
    focus?: LocalizedText
    tags?: LocalizedText[]
}

export const roadmap: RoadmapMilestone[] = [
    {
        id: '01',
        number: '01',
        period: {en: 'Year 0–1 · 2026–2027', vi: 'Năm 0–1 · 2026–2027'},
        organization: {
            en: 'University of Transport and Communications · HCMC Campus',
            vi: 'Trường Đại học Giao thông Vận tải · Phân hiệu TP. Hồ Chí Minh'
        },
        focus: {en: 'Computer science fundamentals', vi: 'Nền tảng khoa học máy tính'},
        tags: [
            {en: 'Data structures', vi: 'Cấu trúc dữ liệu'},
            {en: 'Algorithms', vi: 'Giải thuật'},
            {en: 'Team projects', vi: 'Dự án nhóm'}
        ]
    },
    {
        id: '02',
        number: '02',
        period: {en: 'Year 1–2 · 2027–2028', vi: 'Năm 1–2 · 2027–2028'},
        focus: {en: 'Production ownership', vi: 'Làm chủ sản phẩm thực tế'},
        tags: [
            {en: 'Backend APIs', vi: 'Backend API'},
            {en: 'Relational data', vi: 'Dữ liệu quan hệ'},
            {en: 'Automated tests', vi: 'Kiểm thử tự động'}
        ]
    },
    {
        id: '03',
        number: '03',
        period: {en: 'Year 2–4 · 2028–2030', vi: 'Năm 2–4 · 2028–2030'},
        focus: {en: 'AI-integrated systems', vi: 'Hệ thống tích hợp AI'},
        tags: [
            {en: 'Distributed systems', vi: 'Hệ thống phân tán'},
            {en: 'LLM workflows', vi: 'Luồng LLM'},
            {en: 'Cloud deployment', vi: 'Triển khai đám mây'}
        ]
    },
    {
        id: '04',
        number: '04',
        period: {en: 'Year 4–6 · 2030–2032', vi: 'Năm 4–6 · 2030–2032'},
        focus: {en: 'System architecture', vi: 'Kiến trúc hệ thống'},
        tags: [
            {en: 'Scalability', vi: 'Khả năng mở rộng'},
            {en: 'Security', vi: 'Bảo mật'},
            {en: 'Mentorship', vi: 'Hướng dẫn kỹ thuật'}
        ]
    },
    {
        id: '05',
        number: '05',
        period: {en: 'Year 6–7 · 2032–2033', vi: 'Năm 6–7 · 2032–2033'},
        focus: {en: 'Product direction and reliability', vi: 'Định hướng sản phẩm và độ tin cậy'},
        tags: [
            {en: 'Technical leadership', vi: 'Dẫn dắt kỹ thuật'},
            {en: 'Architecture', vi: 'Kiến trúc'},
            {en: 'Reliability', vi: 'Độ tin cậy'}
        ]
    }
]
