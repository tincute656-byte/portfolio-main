import type {Locale, LocalizedText} from '@/i18n/routing'

export type ProjectId = 'wordsprint' | 'bmp24-processor' | 'personal-portfolio'
export type ProjectPreview = 'wordsprint' | 'bmp24' | 'portfolio'

export type PortfolioProject = {
    id: ProjectId
    isFeatured: boolean
    title: LocalizedText
    classification: LocalizedText
    summary: LocalizedText
    role: LocalizedText
    tags: string[]
    preview: ProjectPreview
    previewImage?: {
        src: string
        alt: LocalizedText
    }
    links: {
        sourceUrl: string | null
        websiteUrl: string | null
    }
}

export const projects: PortfolioProject[] = [
    {
        id: 'wordsprint',
        isFeatured: true,
        title: {en: 'WordSprint', vi: 'WordSprint'},
        classification: {
            en: 'Desktop English Vocabulary Puzzle Game · Team Course Project (OOP)',
            vi: 'Game giải đố từ vựng tiếng Anh trên Desktop · Đồ án nhóm (Lập trình hướng đối tượng)'
        },
        summary: {
            en: 'An offline-capable Windows desktop game combining a C++20/Qt 6 shell with a React UI to turn CEFR vocabulary practice (A1–C2) into timed puzzle challenges.',
            vi: 'Ứng dụng game desktop chạy độc lập trên Windows kết hợp nền tảng C++20/Qt 6 với giao diện React, biến việc luyện từ vựng chuẩn CEFR (A1–C2) thành các thử thách giải đố tính giờ.'
        },
        role: {
            en: 'Selected the hybrid technology stack, designed the end-to-end UI/UX, established repository conventions and team workflows, and built reusable frontend components connected to the native C++ backend via Qt WebChannel.',
            vi: 'Lựa chọn kiến trúc công nghệ lai, trực tiếp thiết kế UI/UX, thiết lập quy ước mã nguồn cùng workflow làm việc cho cả nhóm, và phát triển các thành phần giao diện giao tiếp với backend C++ qua Qt WebChannel.'
        },
        tags: ['C++20', 'Qt 6 / QML', 'React 19', 'TypeScript', 'SQLite'],
        preview: 'wordsprint',
        previewImage: {
            src: '/images/projects/wordsprint-preview.png',
            alt: {
                en: 'WordSprint desktop game home screen with player and score panels, a Play button, and vocabulary stages.',
                vi: 'Màn hình chính game WordSprint với thông tin người chơi, điểm số, nút Play và các màn chơi từ vựng.'
            }
        },
        links: {
            sourceUrl: 'https://github.com/TTNguyen2505/WordSprint',
            websiteUrl: null
        }
    },
    {
        id: 'bmp24-processor',
        isFeatured: false,
        title: {en: 'BMP24 Processor', vi: 'BMP24 Processor'},
        classification: {
            en: 'Command-Line 24-Bit Image Processing Tool · Team Course Project (DSA, 5 Members)',
            vi: 'Công cụ xử lý ảnh BMP 24-bit dòng lệnh · Đồ án môn CTDL & Giải thuật (Nhóm 5 thành viên)'
        },
        summary: {
            en: 'A zero-dependency C++17 CLI tool built from scratch to parse raw 24-bit BMP binary structures and apply pixel-level color filters and matrix-based geometric transformations.',
            vi: 'Công cụ dòng lệnh viết thuần bằng C++17 từ đầu để đọc cấu trúc nhị phân ảnh BMP 24-bit, thực hiện lọc màu từng điểm ảnh và biến đổi hình học bằng ma trận mà không dùng thư viện đồ họa ngoài.'
        },
        role: {
            en: 'Initiated the project concept, divided tasks across the five-member team, implemented geometric transformation modules, and refactored the codebase into a clean modular architecture built via CMake and Ninja.',
            vi: 'Lên ý tưởng đề tài, phân chia công việc cho nhóm năm thành viên, trực tiếp cài đặt các module biến hình học và refactor dự án sang kiến trúc module rõ ràng, biên dịch bằng CMake và Ninja.'
        },
        tags: ['C++17', 'CMake', 'Ninja', 'Linear Algebra', 'CLI'],
        preview: 'bmp24',
        links: {
            sourceUrl: 'https://github.com/TTNguyen2505/bmp24-processor',
            websiteUrl: null
        }
    },
    {
        id: 'personal-portfolio',
        isFeatured: true,
        title: {en: 'Personal Portfolio', vi: 'Personal Portfolio'},
        classification: {
            en: 'Forkable Bilingual Developer Portfolio · Personal & Team Template Project',
            vi: 'Mẫu Portfolio song ngữ dễ tùy biến · Dự án cá nhân & Nền tảng dùng chung cho nhóm'
        },
        summary: {
            en: 'An English-first bilingual Next.js portfolio built with next-intl, layered content modules, Osmo Editorial design tokens, and an NFC-ready digital contact card.',
            vi: 'Website portfolio song ngữ ưu tiên tiếng Anh xây dựng bằng Next.js, next-intl, cấu trúc dữ liệu tách lớp, hệ thống design token Osmo Editorial và danh thiếp số hỗ trợ NFC.'
        },
        role: {
            en: 'Architected the bilingual Next.js application, separated profile, project, roadmap, and UI data, implemented the Osmo Editorial token system, and built an NFC-ready vCard contact flow.',
            vi: 'Thiết kế ứng dụng Next.js song ngữ, tách dữ liệu hồ sơ, dự án, lộ trình và giao diện, triển khai hệ thống token Osmo Editorial và xây dựng luồng danh thiếp vCard hỗ trợ NFC.'
        },
        tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'next-intl', 'vCard / NFC'],
        preview: 'portfolio',
        previewImage: {
            src: '/images/projects/personal-portfolio-home-preview.png',
            alt: {
                en: 'Screenshot of the bilingual portfolio home page with its portrait hero and navigation.',
                vi: 'Ảnh chụp trang chủ portfolio song ngữ với phần chân dung và thanh điều hướng.'
            }
        },
        links: {
            sourceUrl: 'https://github.com/tincute656-byte',
            websiteUrl: '/en'
        }
    }
]

export function getFeaturedProjects() {
    return projects.filter((project) => project.isFeatured)
}

export function getProject(id: string): PortfolioProject | undefined {
    return projects.find((project) => project.id === id)
}

export function getProjectTitle(project: PortfolioProject, locale: Locale) {
    return project.title[locale]
}
