# Projects Page Content — Personal Portfolio

This document defines the English-first bilingual copy (`EN` primary, `VI` secondary), **Sticky List** layout structure, and temporary placeholder assets for the **Projects** page (`/projects`). It is structured to map directly into `src/content/projects.ts` and `src/messages/{en,vi}.json` without any styling definitions.

## 1. Page Header & Sticky List Interaction Behavior

### Header Copy

- **Page Heading:**
    - **EN:** Projects
    - **VI:** Dự án
- **Page Subtitle:**
    - **EN:** A collection of academic and personal software projects—from low-level C++ systems to hybrid desktop and web applications.
    - **VI:** Tổng hợp các dự án học thuật và cá nhân—từ hệ thống C++ tầng thấp đến ứng dụng desktop lai và web.

### Sticky List Layout & Navigation Labels

The page uses a two-column **Sticky List** layout:

- **Left Column (Sticky Preview Panel):**
    - Displays the active project's preview image, followed immediately by the **My Role** card and an action navigation row.
    - **Role Label:** `My Role` (EN) / `Vai trò của tôi` (VI)
    - **Action Buttons:**
        - `View Source Code` (EN) / `Xem mã nguồn` (VI)
        - `Visit Website` (EN) / `Truy cập trang web` (VI)
- **Right Column (Independently Scrollable Project List):**
    - Compact, independently scrollable list (with hidden scrollbar) of project summary cards.
    - Clicking or focusing any project card updates the left sticky preview image, **My Role** description, and action links.
- **Deep-Linking Behavior:**
    - Navigating to `/projects#<project-id>` (such as `/projects#wordsprint` from the Home page) automatically selects and highlights that project in the Sticky List.

---

## 2. Project Entries

### Project 1: WordSprint (`id: "wordsprint"`)

- **Featured on Home:** `true`
- **Anchor URL:** `/projects#wordsprint`
- **Image Asset (Temporary Placeholder):** `/images/placeholders/wordsprint-preview.png` _(Gameplay screen showing puzzle cards, countdown timer, and stage HUD)_
- **Title:**
    - **EN:** WordSprint
    - **VI:** WordSprint
- **Subtitle / Classification:**
    - **EN:** Desktop English Vocabulary Puzzle Game · Team Course Project (OOP)
    - **VI:** Game giải đố từ vựng tiếng Anh trên Desktop · Đồ án nhóm (Lập trình hướng đối tượng)
- **Summary (1–2 sentences):**
    - **EN:** An offline-capable Windows desktop game combining a C++20/Qt 6 shell with a React UI to turn CEFR vocabulary practice (A1–C2) into timed puzzle challenges.
    - **VI:** Ứng dụng game desktop chạy độc lập trên Windows kết hợp nền tảng C++20/Qt 6 với giao diện React, biến việc luyện từ vựng chuẩn CEFR (A1–C2) thành các thử thách giải đố tính giờ.
- **Highlight Tags:** `C++20` · `Qt 6 / QML` · `React 19` · `TypeScript` · `SQLite`
- **My Role:**
    - **EN:** Selected the hybrid technology stack (C++20 / Qt 6 / QML / Qt WebEngine paired with React 19, Vite, Tailwind CSS 4, Zustand, TanStack Query and SQLite), designed the end-to-end UI/UX, established repository conventions and team workflows, and built reusable frontend UI components communicating with the native C++ backend via Qt WebChannel.
    - **VI:** Lựa chọn kiến trúc công nghệ lai (C++20 / Qt 6 / QML / Qt WebEngine kết hợp React 19, Vite, Tailwind CSS 4, Zustand, TanStack Query và SQLite), trực tiếp thiết kế UI/UX, thiết lập quy ước mã nguồn cùng workflow làm việc cho cả nhóm, và phát triển các thành phần giao diện (UI components) giao tiếp với backend C++ qua Qt WebChannel.
- **Links:**
    - **View Source Code:** `https://github.com/TTNguyen2505/WordSprint`
    - **Visit Website:** `#wordsprint-website`

---

### Project 2: BMP24 Processor (`id: "bmp24-processor"`)

- **Featured on Home:** `false`
- **Anchor URL:** `/projects#bmp24-processor`
- **Image Asset (Temporary Placeholder):** `/images/placeholders/bmp24-preview.png` _(Before/after comparison of transformed BMP images alongside CLI execution output)_
- **Title:**
    - **EN:** BMP24 Processor
    - **VI:** BMP24 Processor
- **Subtitle / Classification:**
    - **EN:** Command-Line 24-Bit Image Processing Tool · Team Course Project (DSA, 5 Members)
    - **VI:** Công cụ xử lý ảnh BMP 24-bit dòng lệnh · Đồ án môn CTDL & Giải thuật (Nhóm 5 thành viên)
- **Summary (1–2 sentences):**
    - **EN:** A zero-dependency C++17 CLI tool built from scratch to parse raw 24-bit BMP binary structures and apply pixel-level color filters and matrix-based geometric transformations.
    - **VI:** Công cụ dòng lệnh viết thuần bằng C++17 từ đầu để đọc cấu trúc nhị phân ảnh BMP 24-bit, thực hiện lọc màu từng điểm ảnh và biến đổi hình học bằng ma trận mà không dùng thư viện đồ họa ngoài.
- **Highlight Tags:** `C++17` · `CMake` · `Ninja` · `Linear Algebra` · `CLI`
- **My Role:**
    - **EN:** Initiated the project concept around making mathematical graphics documentation accessible, divided tasks across the 5-member team, implemented the geometric transformation modules (core/transform, math/matrix, math/interpolation, math/geometry in C++17), and refactored the codebase into a clean modular architecture separating public headers (include/) from implementations (src/) built via CMake, Ninja, and PowerShell.
    - **VI:** Lên ý tưởng đề tài gắn với việc phổ biến tài liệu toán học ứng dụng, phân chia công việc cho nhóm 5 thành viên, trực tiếp cài đặt phần biến hình (core/transform, math/matrix, math/interpolation, math/geometry bằng C++17), và refactor toàn bộ dự án sang kiến trúc module rõ ràng tách biệt file tiêu đề (include/) với mã nguồn (src/) biên dịch bằng CMake, Ninja và PowerShell.
- **Links:**
    - **View Source Code:** `https://github.com/TTNguyen2505/bmp24-processor`
    - **Visit Website:** `#bmp24-website`

---

### Project 3: Personal Portfolio (`id: "personal-portfolio"`)

- **Featured on Home:** `true`
- **Anchor URL:** `/projects#personal-portfolio`
- **Image Asset (Temporary Placeholder):** `/images/placeholders/portfolio-preview.png` _(Homepage overview and digital business card preview)_
- **Title:**
    - **EN:** Personal Portfolio
    - **VI:** Personal Portfolio
- **Subtitle / Classification:**
    - **EN:** Forkable Bilingual Developer Portfolio · Personal & Team Template Project
    - **VI:** Mẫu Portfolio song ngữ dễ tùy biến · Dự án cá nhân & Nền tảng dùng chung cho nhóm
- **Summary (1–2 sentences):**
    - **EN:** An English-first bilingual Next.js portfolio built with `next-intl`, layered content modules, Osmo Editorial design tokens, and an NFC-ready digital contact card.
    - **VI:** Website portfolio song ngữ ưu tiên tiếng Anh xây dựng bằng Next.js, `next-intl`, cấu trúc dữ liệu tách lớp, hệ thống design token Osmo Editorial và danh thiếp số hỗ trợ NFC.
- **Highlight Tags:** `Next.js` · `TypeScript` · `Tailwind CSS` · `next-intl` · `vCard / NFC`
- **My Role:**
    - **EN:** Architected and built the Next.js and TypeScript application with `next-intl` routing (`/en`, `/vi`), separated shared profile, project, and roadmap data under `src/content/` from UI dictionaries in `src/messages/`, implemented the Osmo Editorial Seed-Primitive-Semantic token system, and built the `/contact` digital business card with UTF-8 `.vcf` vCard generation (`GET /contact.vcf`) for NFC sharing.
    - **VI:** Thiết kế và xây dựng ứng dụng Next.js và TypeScript với định tuyến đa ngôn ngữ `next-intl` (`/en`, `/vi`), tách riêng dữ liệu hồ sơ, dự án và lộ trình trong `src/content/` khỏi từ điển giao diện ở `src/messages/`, triển khai hệ thống token Osmo Editorial theo 3 tầng Seed-Primitive-Semantic và xây dựng trang danh thiếp số `/contact` kèm tạo tệp vCard UTF-8 (`GET /contact.vcf`) cho thẻ NFC.
- **Links:**
    - **View Source Code:** `https://github.com/tincute656-byte`
    - **Visit Website:** `#personal-portfolio-website`

---

## 3. Data Mapping Note for `src/content/projects.ts`

To drive the **Sticky List** layout from a single source of truth, each project entry in `src/content/projects.ts` should expose:

- **List Card Fields:** `id`, `isFeatured`, `title`, `classification`, `summary`, `tags`.
- **Sticky Preview Panel Fields:** `thumbnail`, `role`, `links` (`sourceUrl`, `websiteUrl`). Shared UI labels (`My Role`, `View Source Code`, `Visit Website`) belong in `src/messages/{en,vi}.json`.
