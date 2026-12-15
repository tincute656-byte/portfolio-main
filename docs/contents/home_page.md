# Home Page Content — Personal Portfolio

This document defines the English-first bilingual copy (`EN` primary, `VI` secondary), temporary placeholder assets, and navigation actions for the **Home** page (`/`). It is structured to match the finalized Hero, Featured Projects, About Me, and Footer sections, mapping into `src/content/profile.ts`, `src/content/projects.ts`, and `src/messages/{en,vi}.json`.

---

## 1. Shared Profile Metadata

Core identity and contact data displayed on the Home page and reused across `About`, `Contact`, and the downloadable `.vcf` vCard:

- **Primary Name (EN):** Doan Xuan Tin
- **Native Name (VI):** Đoàn Xuân Tín
- **Target Role:** Software Engineer (Intern / Fresher)
- **Location &amp; Timezone:** Ho Chi Minh City, Vietnam (`UTC +7`)
- **University:**
    - **EN:** University of Transport and Communications – Campus in Ho Chi Minh City (UTC2)
    - **VI:** Trường Đại học Giao thông Vận tải – Phân hiệu TP.HCM (UTC2)
- **Major:**
    - **EN:** Information Technology
    - **VI:** Công nghệ thông tin
- **Email:** `tincute656@gmail.com`
- **GitHub:** `https://github.com/tincute656-byte` (Username: `tincute656-byte`)
- **Facebook:** `https://www.facebook.com/share/1HWtV9WBpg/?mibextid=wwXIfr`
- **Instagram:** `https://www.instagram.com/_xuantinnn?lqvp=MTlhbWdmOGMxOGNzaA%3D%3D&utm_source=qr`
- **LinkedIn:** _(Pending — shown as `LinkedIn (Soon)` / placeholder until URL is available)_
- **Phone (for vCard):** _(Omitted from public data and default vCard until explicitly approved)_
- **Resume / CV File:** `/files/Tran-Trong-Nguyen-CV.pdf`

---

## 2. Global Navigation

Four primary navigation links accompanied by a language toggle (`EN` default / `VI`):

- **Desktop &amp; Tablet:** Centered unified pill container holding the 4 navigation links (`Home`, `Projects`, `About`, `Contact`), a vertical divider, and the `EN / VI` language switcher.
- **Mobile:** Unified pill container holding a hamburger menu button (opens a full-width slide-over navigation sidebar with large-type links) on the left and the `EN / VI` language switcher on the right.

| English (Default) | Vietnamese | Route       |
| :---------------- | :--------- | :---------- |
| Home              | Trang chủ  | `/`         |
| Projects          | Dự án      | `/projects` |
| About             | Giới thiệu | `/about`    |
| Contact           | Liên hệ    | `/contact`  |

---

## 3. Home Page Content (Top-to-Bottom Flow)

### Section 1: Hero

- **Eyebrow:**
    - **EN:** `Software Engineer (Intern / Fresher) · Ho Chi Minh City`
    - **VI:** `Software Engineer (Intern / Fresher) · TP. Hồ Chí Minh`
- **Greeting / Display Headline:**
    - **EN:** `Hi, I'm Doan Xuan Tin (Đoàn Xuân Tín)`
    - **VI:** `Chào, mình là Đoàn Xuân Tín (Doan Xuan Tin)`
- **Short Bio (2 sentences):**
    - **EN:** I'm an Information Technology student at the University of Transport and Communications – Campus in Ho Chi Minh City. Aspiring to become a Software Engineer, I focus on building well-structured applications with thoughtful user experiences.
    - **VI:** Mình là sinh viên ngành Công nghệ thông tin tại Trường Đại học Giao thông Vận tải – Phân hiệu TP.HCM. Mình định hướng trở thành Software Engineer, tập trung xây dựng các ứng dụng có cấu trúc rõ ràng và trải nghiệm chỉn chu.
- **Primary Action (CTA):**
    - **EN:** `Scroll to view more ↓`
    - **VI:** `Cuộn để xem thêm ↓`
    - **Behavior:** Smooth-scrolls down to the `#featured-projects` section on the Home page.
- **Hero Media Container &amp; Overlays:**
    - **Image Asset (Temporary Placeholder):** `/images/placeholders/avatar-vector.svg` _(Illustrated avatar gallery with a top-center `1 / 3` multi-photo indicator)_.
    - **Top-Left University Card:** `UTC2` — `Information Technology · HCMC`
    - **Bottom-Right Motivational Quote Card:** `Favorite Quote` — `“Make it work, make it right, make it fast.” — Kent Beck`
    - **Bottom-Center Concave Cutout Strip:** Direct links for `Email`, `GitHub`, and `LinkedIn` (icons + labels on Desktop/Tablet; icons-only on Mobile).

---

### Section 2: Featured Projects (`#featured-projects`)

- **Section Heading (Centered):**
    - **EN:** `Featured Projects`
    - **VI:** `Dự án nổi bật`
- **Showcase Annotation:**
    - **EN:** `2 core projects ready to inspect` _(Mobile: `2 core projects · swipe to inspect`)_
    - **VI:** `2 dự án tiêu biểu sẵn sàng khám phá`
- **Layout:** Fanned card deck with tilted side preview cards flanking a central highlighted showcase card (interactive card switching on Desktop/Tablet; touch-swipeable fanned deck on Mobile).

#### Project Card 1: WordSprint

- **Anchor ID:** `wordsprint` (Links directly to `/projects#wordsprint`)
- **Project Title:**
    - **EN:** WordSprint
    - **VI:** WordSprint
- **Role Summary (1 sentence):**
    - **EN:** Selected the hybrid C++20/Qt 6 + React stack, designed the UI/UX, set team conventions, and built frontend components connected via Qt WebChannel.
    - **VI:** Lựa chọn kiến trúc lai C++20/Qt 6 + React, thiết kế UI/UX, thiết lập quy ước nhóm và xây dựng giao diện kết nối qua Qt WebChannel.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/wordsprint-preview.png` _(Gameplay screen showing puzzle cards, countdown timer, and stage HUD)_.

#### Project Card 2: Personal Portfolio &amp; NFC Digital Card

- **Anchor ID:** `personal-portfolio` (Links directly to `/projects#personal-portfolio`)
- **Project Title:**
    - **EN:** Personal Portfolio &amp; NFC Digital Card
    - **VI:** Portfolio cá nhân &amp; Danh thiếp số NFC
- **Role Summary (1 sentence):**
    - **EN:** Built a bilingual Next.js portfolio with `next-intl`, layered `src/content/` and `src/messages/` data, Osmo Editorial design tokens, and a `/contact` NFC vCard flow.
    - **VI:** Xây dựng portfolio Next.js song ngữ với `next-intl`, dữ liệu tách lớp `src/content/` và `src/messages/`, hệ thống design token Osmo Editorial và luồng danh thiếp số NFC/vCard tại `/contact`.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/portfolio-preview.png` _(Homepage preview or digital business card preview)_.
- **Secondary Action (CTA):**
    - **EN:** `View all projects →`
    - **VI:** `Xem tất cả dự án →`
    - **Behavior:** Navigates to the top of `/projects`.

---

### Section 3: About Me

- **Top-Left Pill Badge:** `About Me`
- **Tagline:**
    - **EN:** `Structured, scalable, and built for teams.`
    - **VI:** `Có cấu trúc, dễ mở rộng và tối ưu cho làm việc nhóm.`
- **Section Heading:**
    - **EN:** `A Bit About Me & My Craft`
    - **VI:** `Một chút về mình & cách làm việc`
- **Story Copy:**
    - **EN:** I start every project by designing clear structures and boundaries so the codebase stays clean, maintainable, and ready to scale.
    - **VI:** Mình bắt đầu mỗi dự án bằng việc thiết kế cấu trúc và ranh giới rõ ràng để mã nguồn luôn sạch sẽ, dễ bảo trì và sẵn sàng mở rộng.
- **Image Asset (Full-Bleed Background Visual):** `/images/placeholders/architecture-sketch.png` _(Full-bleed portrait or data-flow / directory architecture visual)_.
- **Action (CTA):**
    - **EN:** `More about me →`
    - **VI:** `Thêm về mình →`
    - **Behavior:** Navigates to `/about`.

---

### Section 4: Footer

- **Closing Note (Top-Left):**
    - **EN:** `Thanks for stopping by to see what I'm building.`
    - **VI:** `Cảm ơn bạn đã ghé xem những gì mình đang làm.`
- **Back-to-Top Action (Top-Right):** `↑` _(Smooth-scrolls to `#top`)_
- **Directory Columns (3-Column Grid on Desktop/Tablet):**
    1. **Identity (`Doan Xuan Tin`):**
        - `Software Engineer`
            - `↳ UTC2 · Information Technology`
            - `Ho Chi Minh City, Vietnam`
    2. **Navigation (2×2 Grid on Desktop/Tablet; vertical list on Mobile):**
        - `Home` (`/`)
            - `Projects` (`/projects`)
            - `About` (`/about`)
            - `Contact` (`/contact`)
    3. **Connect (2×2 Grid on Desktop/Tablet; vertical list on Mobile):**
        - `Email` (`mailto:tincute656@gmail.com`)
            - `GitHub` (`https://github.com/tincute656-byte`)
            - `Facebook` (`https://www.facebook.com/share/1HWtV9WBpg/?mibextid=wwXIfr`)
            - `Instagram` (`https://www.instagram.com/_xuantinnn?lqvp=MTlhbWdmOGMxOGNzaA%3D%3D&utm_source=qr`)
            - `LinkedIn (Soon)` _(Pending URL)_
            - `View my CV` (`/files/Doan-Xuan-Tin-CV.pdf`)
- **Oversized Wordmark:** `doan xuan tin`
- **Bottom Pill Bar:**
    - **Left:** `©2026 DOAN XUAN TIN` · `Đoàn Xuân Tín`
    - **Right:** `UTC +7`
