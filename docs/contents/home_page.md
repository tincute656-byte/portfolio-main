# Home Page Content — Personal Portfolio

This document defines the English-first bilingual copy (`EN` primary, `VI` secondary), temporary placeholder assets, and navigation actions for the **Home** page (`/`). It is structured to match the finalized Hero, Featured Projects, About Me, and Footer sections.

---

## 1. Shared Profile Metadata

Core identity and contact data displayed on the Home page and reused across `About`, `Contact`, and the downloadable `.vcf` vCard:

- **Primary Name (EN):** Nathan Tran
- **Native Name (VI):** Trần Trọng Nguyên
- **Target Role:** Software Engineer (Intern / Fresher)
- **Location &amp; Timezone:** Ho Chi Minh City, Vietnam (`UTC +7`)
- **University:**
    - **EN:** University of Transport and Communications – Campus in Ho Chi Minh City (UTC2)
    - **VI:** Trường Đại học Giao thông Vận tải – Phân hiệu TP.HCM (UTC2)
- **Major:**
    - **EN:** Information Technology
    - **VI:** Công nghệ thông tin
- **Email:** `trtrnguyen2505@gmail.com`
- **GitHub:** `https://github.com/TTNguyen2505` (Username: `TTNguyen2505`)
- **LinkedIn:** _(Pending — shown as `LinkedIn (Soon)` / placeholder until URL is available)_
- **Phone (for vCard):** `(+84) 386 093 067`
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
    - **EN:** `Hi, I'm Nathan Tran (Trần Trọng Nguyên)`
    - **VI:** `Chào, mình là Trần Trọng Nguyên (Nathan)`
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

#### Project Card 1: Object-Oriented Programming (OOP) Project

- **Anchor ID:** `oop-project` (Links directly to `/projects#oop-project`)
- **Project Title:**
    - **EN:** Object-Oriented Programming (OOP) Project _(Replace with specific topic title later)_
    - **VI:** Đồ án Lập trình hướng đối tượng (OOP)
- **Role Summary (1 sentence):**
    - **EN:** Led overall project planning, class architecture design, and initial repository setup for the team.
    - **VI:** Chịu trách nhiệm lên kế hoạch tổng thể, thiết kế cấu trúc lớp và khởi tạo nền tảng mã nguồn cho nhóm.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/oop-diagram.png` _(UML class diagram or application screenshot)_.

#### Project Card 2: Personal Portfolio &amp; NFC Digital Card

- **Anchor ID:** `personal-portfolio` (Links directly to `/projects#personal-portfolio`)
- **Project Title:**
    - **EN:** Personal Portfolio &amp; NFC Digital Card
    - **VI:** Portfolio cá nhân &amp; Danh thiếp số NFC
- **Role Summary (1 sentence):**
    - **EN:** Architected a bilingual, single-file configuration system and a Next.js template enabling teammates to fork and customize effortlessly.
    - **VI:** Thiết kế kiến trúc dữ liệu tập trung song ngữ và nền tảng Next.js giúp các thành viên trong nhóm dễ dàng fork và cá nhân hóa.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/portfolio-preview.png` _(Homepage preview or data architecture diagram)_.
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
    1. **Identity (`Nathan Tran`):**
        - `Software Engineer`
            - `↳ UTC2 · Information Technology`
            - `Ho Chi Minh City, Vietnam`
    2. **Navigation (2×2 Grid on Desktop/Tablet; vertical list on Mobile):**
        - `Home` (`/`)
            - `Projects` (`/projects`)
            - `About` (`/about`)
            - `Contact` (`/contact`)
    3. **Connect (2×2 Grid on Desktop/Tablet; vertical list on Mobile):**
        - `Email` (`mailto:trtrnguyen2505@gmail.com`)
            - `GitHub` (`https://github.com/TTNguyen2505`)
            - `LinkedIn (Soon)` _(Pending URL)_
            - `View my CV` (`/files/Tran-Trong-Nguyen-CV.pdf`)
- **Oversized Wordmark:** `nathan tran`
- **Bottom Pill Bar:**
    - **Left:** `©2026 NATHAN TRAN` · `Trần Trọng Nguyên`
    - **Right:** `UTC +7`
