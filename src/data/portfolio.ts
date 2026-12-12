export type Locale = 'en' | 'vi'
export type LocalizedText = Record<Locale, string>
export type ProjectVisual = 'wordsprint' | 'bmp24' | 'portfolio'

export interface PortfolioProject {
    id: string
    featured: boolean
    title: LocalizedText
    classification: LocalizedText
    summary: LocalizedText
    role: LocalizedText
    imageAlt: LocalizedText
    tags: string[]
    sourceUrl: string
    websiteUrl?: string
    visual: ProjectVisual
}

export const profile = {
    name: 'Xuân Tín',
    nativeName: 'Đoàn Xuân Tín',
    initials: 'XT',
    role: {
        en: 'Software Engineer · Intern / Fresher',
        vi: 'Software Engineer · Intern / Fresher'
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
    email: 'tincute656@gmail.com',
    github: 'https://github.com/tincute656-byte',
    quote: 'Make it work, make it right, make it fast.',
    quoteAuthor: 'Kent Beck',
    timezone: 'UTC +7'
}

export const homeContent = {
    introduction: {
        en: "I'm an Information Technology student at the University of Transport and Communications in Ho Chi Minh City. I focus on building well-structured applications and thoughtful user experiences.",
        vi: 'Mình là sinh viên ngành Công nghệ thông tin tại Trường Đại học Giao thông Vận tải – Phân hiệu TP. Hồ Chí Minh. Mình tập trung xây dựng ứng dụng có cấu trúc rõ ràng và trải nghiệm chỉn chu.'
    } satisfies LocalizedText,
    aboutTitle: {
        en: 'Structured, scalable, and built for teams.',
        vi: 'Có cấu trúc, dễ mở rộng và tối ưu cho làm việc nhóm.'
    } satisfies LocalizedText,
    aboutCopy: {
        en: 'I start each project with clear boundaries and shared conventions, so the code stays understandable, maintainable, and ready to grow.',
        vi: 'Mình bắt đầu mỗi dự án bằng cấu trúc và quy ước rõ ràng để mã nguồn dễ hiểu, dễ bảo trì và sẵn sàng mở rộng.'
    } satisfies LocalizedText
}

export const projects: PortfolioProject[] = [
    {
        id: 'wordsprint',
        featured: true,
        title: {en: 'WordSprint', vi: 'WordSprint'},
        classification: {
            en: 'Desktop vocabulary puzzle game · Team course project',
            vi: 'Game giải đố từ vựng trên desktop · Đồ án nhóm'
        },
        summary: {
            en: 'An offline-capable Windows game pairing a C++20 and Qt 6 shell with a React interface to turn CEFR vocabulary practice into timed puzzle challenges.',
            vi: 'Game Windows có thể chạy ngoại tuyến, kết hợp nền tảng C++20 và Qt 6 với giao diện React để biến việc luyện từ vựng CEFR thành thử thách giải đố tính giờ.'
        },
        role: {
            en: 'Selected the hybrid technology stack, designed the end-to-end experience, established repository conventions and team workflows, and built reusable interface components connected to the native C++ backend through Qt WebChannel.',
            vi: 'Lựa chọn kiến trúc công nghệ lai, thiết kế trải nghiệm đầu cuối, thiết lập quy ước mã nguồn và workflow nhóm, đồng thời phát triển các thành phần giao diện tái sử dụng, giao tiếp với backend C++ qua Qt WebChannel.'
        },
        imageAlt: {
            en: 'Illustrated WordSprint game screen with vocabulary cards and a countdown timer',
            vi: 'Minh họa màn hình WordSprint với thẻ từ vựng và đồng hồ đếm ngược'
        },
        tags: ['C++20', 'Qt 6 / QML', 'React 19', 'TypeScript', 'SQLite'],
        sourceUrl: profile.github,
        visual: 'wordsprint'
    },
    {
        id: 'bmp24-processor',
        featured: false,
        title: {en: 'BMP24 Processor', vi: 'BMP24 Processor'},
        classification: {
            en: '24-bit image processing CLI · Team course project',
            vi: 'Công cụ xử lý ảnh BMP 24-bit · Đồ án nhóm'
        },
        summary: {
            en: 'A zero-dependency C++17 command-line tool that parses raw BMP structures and applies pixel-level filters and matrix-based geometric transformations.',
            vi: 'Công cụ dòng lệnh C++17 không phụ thuộc thư viện ngoài, đọc cấu trúc BMP và xử lý bộ lọc màu theo pixel cùng các phép biến đổi hình học bằng ma trận.'
        },
        role: {
            en: 'Shaped the project concept, coordinated a five-member team, implemented the geometric transformation modules, and refactored the code into a clean modular architecture built with CMake and Ninja.',
            vi: 'Đề xuất ý tưởng dự án, phối hợp nhóm năm thành viên, trực tiếp triển khai các module biến đổi hình học và tổ chức lại mã nguồn theo kiến trúc module rõ ràng, biên dịch bằng CMake và Ninja.'
        },
        imageAlt: {
            en: 'Illustrated before-and-after BMP image processing with a color grid and transform controls',
            vi: 'Minh họa xử lý ảnh BMP trước và sau với lưới màu và điều khiển biến đổi'
        },
        tags: ['C++17', 'CMake', 'Ninja', 'Linear algebra', 'CLI'],
        sourceUrl: profile.github,
        visual: 'bmp24'
    },
    {
        id: 'personal-portfolio',
        featured: true,
        title: {
            en: 'Personal Portfolio & Digital Contact Card',
            vi: 'Portfolio cá nhân & Danh thiếp số'
        },
        classification: {
            en: 'Bilingual developer portfolio · Personal project',
            vi: 'Portfolio lập trình viên song ngữ · Dự án cá nhân'
        },
        summary: {
            en: 'A bilingual Next.js portfolio with centralized profile and project content, designed to make customization and sharing straightforward.',
            vi: 'Portfolio Next.js song ngữ với hồ sơ và nội dung dự án được quản lý tập trung, giúp việc tùy chỉnh và chia sẻ trở nên đơn giản.'
        },
        role: {
            en: 'Designed and built the Next.js and TypeScript application, created its English and Vietnamese content system, and organized portfolio data so the site can be customized from one place.',
            vi: 'Thiết kế và xây dựng ứng dụng Next.js, TypeScript, thiết lập hệ thống nội dung tiếng Anh và tiếng Việt, đồng thời gom dữ liệu portfolio về một nơi để dễ tùy chỉnh.'
        },
        imageAlt: {
            en: 'Illustrated responsive portfolio page with an editorial hero and project cards',
            vi: 'Minh họa portfolio responsive với phần mở đầu kiểu editorial và các thẻ dự án'
        },
        tags: ['Next.js', 'TypeScript', 'React', 'Bilingual', 'Tailwind CSS'],
        sourceUrl: profile.github,
        visual: 'portfolio'
    }
]

export const aboutContent = {
    headline: {
        en: 'Turning unstructured problems into clean, maintainable systems.',
        vi: 'Biến những bài toán rời rạc thành hệ thống rõ ràng và dễ bảo trì.'
    } satisfies LocalizedText,
    story: {
        en: 'What draws me to Software Engineering is the craft of turning complex problems into clean, maintainable systems—whether that means parsing raw binary image data in C++ or designing responsive web and desktop interfaces.',
        vi: 'Điều khiến mình gắn bó với Kỹ thuật phần mềm là quá trình biến những bài toán phức tạp thành hệ thống có cấu trúc rõ ràng, dễ bảo trì—từ xử lý dữ liệu nhị phân bằng C++ đến thiết kế giao diện web và desktop responsive.'
    } satisfies LocalizedText,
    workflowHeadline: {
        en: 'Clear structure early prevents integration bottlenecks later.',
        vi: 'Cấu trúc rõ ràng từ đầu giúp tránh xung đột về sau.'
    } satisfies LocalizedText,
    workflow: {
        en: 'Great software starts with alignment among people. I establish shared conventions and clean boundaries early so teammates can work independently, review constructively, and move forward together.',
        vi: 'Phần mềm tốt bắt đầu từ sự đồng thuận giữa các thành viên. Mình thiết lập quy ước chung và ranh giới rõ ràng ngay từ đầu để cả nhóm làm việc độc lập, review mang tính xây dựng và cùng tiến lên.'
    } satisfies LocalizedText,
    roadmapSubtitle: {
        en: 'From strong fundamentals to technical leadership.',
        vi: 'Từ nền tảng vững chắc đến dẫn dắt kỹ thuật.'
    } satisfies LocalizedText,
    roadmapContext: {
        en: "As AI automates routine code generation, an engineer's value increasingly comes from framing problems, designing systems, verifying outcomes, and making sound decisions.",
        vi: 'Khi AI tự động hóa các tác vụ viết mã lặp lại, giá trị của kỹ sư ngày càng nằm ở khả năng phân tích bài toán, thiết kế hệ thống, kiểm chứng kết quả và đưa ra quyết định đúng đắn.'
    } satisfies LocalizedText,
    milestones: [
        {
            period: '2026–2027',
            title: {
                en: 'CS fundamentals & first engineering role',
                vi: 'Nền tảng CNTT & vị trí kỹ sư đầu tiên'
            },
            body: {
                en: 'Complete my IT degree at UTC2 and join a team as an intern or fresher. Strengthen data structures, algorithms, OOP, operating systems, and networking while verifying what I learn.',
                vi: 'Hoàn thành chương trình CNTT tại UTC2 và gia nhập đội ngũ ở vị trí thực tập hoặc fresher. Củng cố cấu trúc dữ liệu, giải thuật, OOP, hệ điều hành và mạng máy tính, đồng thời kiểm chứng những gì mình học.'
            }
        },
        {
            period: '2027–2028',
            title: {
                en: 'Production ownership & full-stack execution',
                vi: 'Làm chủ sản phẩm & thực thi full-stack'
            },
            body: {
                en: 'Move from academic prototypes to production systems, taking work from backend APIs and databases through frontend UI with reliable tests and clear documentation.',
                vi: 'Chuyển từ đồ án học thuật sang hệ thống vận hành thực tế, đảm nhận công việc từ backend API, cơ sở dữ liệu đến frontend với kiểm thử tin cậy và tài liệu rõ ràng.'
            }
        },
        {
            period: '2028–2030',
            title: {
                en: 'Distributed systems & AI-integrated products',
                vi: 'Hệ thống phân tán & sản phẩm tích hợp AI'
            },
            body: {
                en: 'Deepen expertise in distributed systems, API performance, and cloud delivery. Integrate LLM workflows, semantic search, and evaluation into dependable product flows.',
                vi: 'Đào sâu về hệ thống phân tán, hiệu năng API và triển khai đám mây. Tích hợp workflow LLM, tìm kiếm ngữ nghĩa và đánh giá vào luồng sản phẩm đáng tin cậy.'
            }
        },
        {
            period: '2030–2032',
            title: {
                en: 'System architecture & technical mentorship',
                vi: 'Kiến trúc hệ thống & hướng dẫn kỹ thuật'
            },
            body: {
                en: 'Lead architecture for multi-service applications, balance scale, latency, security, and maintainability, and mentor teammates on code quality and debugging.',
                vi: 'Dẫn dắt kiến trúc ứng dụng đa dịch vụ, cân bằng khả năng mở rộng, độ trễ, bảo mật và bảo trì, đồng thời hướng dẫn đồng đội về chất lượng mã nguồn và gỡ lỗi.'
            }
        },
        {
            period: '2032–2033',
            title: {
                en: 'Senior Software Engineer',
                vi: 'Senior Software Engineer'
            },
            body: {
                en: 'Connect software architecture to long-term product goals, solve high-impact challenges, protect reliability, and help the whole team move faster.',
                vi: 'Gắn kết kiến trúc phần mềm với mục tiêu sản phẩm dài hạn, giải quyết bài toán có tác động lớn, bảo vệ độ tin cậy và giúp cả đội ngũ làm việc hiệu quả hơn.'
            }
        }
    ]
} satisfies {
    headline: LocalizedText
    story: LocalizedText
    workflowHeadline: LocalizedText
    workflow: LocalizedText
    roadmapSubtitle: LocalizedText
    roadmapContext: LocalizedText
    milestones: {
        period: string
        title: LocalizedText
        body: LocalizedText
    }[]
}
