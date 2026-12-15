# Kế hoạch triển khai Portfolio — Osmo Editorial v1.0

## 1. Mục tiêu và phạm vi

Xây dựng website portfolio cá nhân hoàn chỉnh cho **Đoàn Xuân Tín (Doan Xuan Tin)**, hướng đến nhà tuyển dụng Software Engineer Intern/Fresher, dựa trên hệ thống thiết kế Osmo Editorial và 24 wireframe hiện có.

Phiên bản v1.0 cần đạt các mục tiêu sau.

- Hoàn thiện 4 trang Home, Projects, About và Contact.
- Hỗ trợ đầy đủ tiếng Anh và tiếng Việt.
- Responsive trên Desktop, Tablet và Mobile.
- Tích hợp danh thiếp điện tử NFC và tải vCard.
- Có hệ thống component và design token dễ bảo trì.
- Đạt yêu cầu về SEO, accessibility và hiệu năng.
- Build production thành công, sẵn sàng triển khai nhưng chưa đưa lên mạng.

**Thời gian dự kiến:** 15–22 ngày làm việc cho một lập trình viên, chưa tính thời gian chờ hình ảnh và CV chính thức.

## 2. Kiến trúc kỹ thuật

### Công nghệ

Giữ nguyên nền tảng hiện có và bổ sung những thành phần cần thiết.

| Công nghệ       | Quyết định                                      |
| --------------- | ----------------------------------------------- |
| Next.js 16.5    | App Router, Server Components, Cache Components |
| React 19        | Component và quản lý trạng thái tương tác       |
| TypeScript      | Strict mode                                     |
| Tailwind CSS v4 | Ánh xạ semantic design tokens                   |
| next-intl       | Bổ sung để quản lý đa ngôn ngữ                  |
| Motion          | Hiệu ứng tương tác và chuyển trạng thái         |
| Lenis, OGL      | Chưa kích hoạt trong v1.0                       |
| Playwright, Axe | Kiểm thử E2E và accessibility                   |
| Node.js, pnpm   | Node.js 26+, pnpm 12.26.0                       |

Dữ liệu được lưu trực tiếp trong TypeScript và JSON. Phiên bản đầu chưa cần database, CMS hoặc backend quản trị.

### Cấu trúc thư mục mục tiêu

```text
portfolio/
├── docs/
├── sketch/
├── public/
│   ├── images/
│   │   ├── placeholders/
│   │   ├── profile/
│   │   └── projects/
│   └── files/
│
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── contact.vcf/route.ts
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── composite/
│   │   ├── sections/
│   │   │   ├── home/
│   │   │   ├── projects/
│   │   │   ├── about/
│   │   │   └── contact/
│   │   └── layout/
│   │
│   ├── content/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── roadmap.ts
│   │
│   ├── i18n/
│   │   ├── routing.ts
│   │   ├── request.ts
│   │   └── navigation.ts
│   ├── messages/
│   │   ├── en.json
│   │   └── vi.json
│   ├── styles/
│   │   └── tokens.css
│   ├── lib/
│   └── proxy.ts
│
└── tests/
    └── e2e/
```

### Routing và đa ngôn ngữ

| Trang    | English        | Tiếng Việt     |
| -------- | -------------- | -------------- |
| Home     | `/en`          | `/vi`          |
| Projects | `/en/projects` | `/vi/projects` |
| About    | `/en/about`    | `/vi/about`    |
| Contact  | `/en/contact`  | `/vi/contact`  |

- `/` mặc định chuyển đến `/en`.
- `/contact` chuyển đến `/en/contact`, giữ URL ổn định cho thẻ NFC.
- `/projects` và `/about` chuyển đến phiên bản tiếng Anh tương ứng.
- Chuyển ngôn ngữ phải giữ nguyên trang, query parameters và project đang được chọn.
- Dùng `generateStaticParams` cho hai locale và trả về 404 đối với locale không hợp lệ.
- Dùng chung component giữa hai ngôn ngữ.

### Quản lý nội dung

| Nguồn dữ liệu        | Trách nhiệm                                             |
| -------------------- | ------------------------------------------------------- |
| `profile.ts`         | Thông tin cá nhân, học vấn, email, mạng xã hội, CV      |
| `projects.ts`        | Danh sách dự án, công nghệ, vai trò, hình ảnh, liên kết |
| `roadmap.ts`         | Các cột mốc phát triển nghề nghiệp                      |
| `en.json`, `vi.json` | Nhãn giao diện, nội dung từng trang và metadata         |

Chuẩn hóa ba project ID thành `wordsprint`, `bmp24-processor` và `personal-portfolio`. Home sử dụng trực tiếp dữ liệu dự án có thuộc tính `isFeatured`.

## 3. Lộ trình thực thi

### Phase 0 — Chuẩn hóa dự án

**Thời gian:** 0,5–1 ngày

- [x] Thống nhất tài liệu sử dụng `/projects` thay cho `/work`.
- [x] Thay nội dung OOP tạm thời bằng WordSprint.
- [x] Đồng bộ quy ước dữ liệu với cấu trúc `src/content/`.
- [x] Cập nhật mô tả Personal Portfolio theo kiến trúc dữ liệu đã chọn.
- [x] Bổ sung đặc tả nội dung và bố cục Contact.
- [x] Chuẩn hóa LF (`.gitattributes` + `pnpm format`) cho các file bị lỗi Prettier.
- [x] Kiểm tra các hướng dẫn Next.js trong phiên bản đã cài đặt (`node_modules/next/dist/docs/`).
- [x] Xác nhận trạng thái ban đầu của lint, typecheck, test (`pnpm test:unit`, `pnpm test:e2e`) và build.

**Điều kiện hoàn thành:** Tài liệu thống nhất, môi trường phát triển và các lệnh kiểm tra hoạt động.

### Phase 1 — App Router và Internationalization

**Thời gian:** 1–2 ngày

- [x] Cài đặt và cấu hình `next-intl`.
- [x] Thiết lập `src/proxy.ts` và locale routing.
- [x] Chuyển root layout vào `[locale]`.
- [x] Tạo dictionary tiếng Anh và tiếng Việt.
- [x] Tự host `Inter`, `JetBrains Mono` và `Caveat` với các glyph tiếng Việt.
- [x] Xây dựng cấu trúc dữ liệu TypeScript.
- [x] Tạo khung của cả bốn trang và bộ chuyển ngôn ngữ.
- [x] Loại bỏ nội dung và giao diện khởi tạo mặc định.

**Điều kiện hoàn thành:** Cả 8 URL chính đều truy cập được, chuyển ngôn ngữ đúng trang và thuộc tính `html lang` chính xác.

### Phase 2 — Design System

**Thời gian:** 2–3 ngày

Triển khai theo thứ tự trong [DESIGN.md](./DESIGN.md), [Design Tokens](./docs/design-tokens.md) và [Tailwind v4](./docs/tailwind-v4.md).

```text
Seed
  ↓
Primitive
  ↓
Semantic
  ↓
Tailwind Utilities
  ↓
UI Components
```

| Nhóm       | Nội dung                                                |
| ---------- | ------------------------------------------------------- |
| Color      | Surface, text, border, primary, secondary, error        |
| Typography | Display, headline, title, body, label, mono, annotation |
| Spacing    | Hệ khoảng cách dựa trên đơn vị 4px                      |
| Layout     | Container tối đa 1200px, grid và gutter                 |
| Shape      | Radius, pill, image frame                               |
| Motion     | Duration, easing, reduced motion                        |
| Theme      | Light và Dark theo từng section                         |

- [x] Xây dựng `tokens.css`.
- [x] Ánh xạ token qua `@theme inline`.
- [x] Thiết lập typography co giãn với `clamp()`.
- [x] Kiểm tra khả năng hiển thị dấu tiếng Việt.
- [x] Kiểm tra theme lồng nhau và độ tương phản _(đã kiểm thử biến màu theme lồng nhau ở `design-tokens.spec.ts`; còn đo độ tương phản trên component thực tế)_.

**Điều kiện hoàn thành:** Các giá trị giao diện truy xuất được về semantic token, đồng nhất với đặc tả thiết kế trên cả hai ngôn ngữ.

### Phase 3 — Component Library và App Shell

**Thời gian:** 2–3 ngày

Xây dựng component từ nhỏ đến lớn.

| Tầng      | Component                                                         |
| --------- | ----------------------------------------------------------------- |
| UI        | Button, IconButton, Badge, Tag, Heading, Divider, Container, Icon |
| Composite | ProjectCard, MediaFrame, SocialLinks, TimelineItem, ProfileCard   |
| Layout    | Navbar, MobileMenu, LanguageSwitcher, Footer, BackToTop           |

- [x] Navbar dạng pill theo wireframe.
- [x] Mobile menu dạng slide-over, hỗ trợ đóng bằng Escape và quản lý focus.
- [x] Trạng thái điều hướng hiện tại.
- [x] Footer có thông tin cá nhân, liên kết và wordmark.
- [x] Khung ảnh tạm theo wireframe.
- [x] Focus, hover, active và disabled states.

Ưu tiên Server Components. Chỉ sử dụng Client Components tại những vị trí cần tương tác hoặc browser API.

**Điều kiện hoàn thành:** Bốn trang dùng chung layout, điều hướng đầy đủ bằng chuột, bàn phím và cảm ứng.

### Phase 4 — Home Page

**Thời gian:** 2–3 ngày

Triển khai theo [đặc tả Home](./docs/contents/home_page.md) và các wireframe trong `sketch/`.

**Hero**

- [x] Tên, vị trí ứng tuyển, địa điểm và phần giới thiệu.
- [x] Khung ảnh đại diện, thông tin UTC2 và trích dẫn.
- [x] Liên kết mạng xã hội.
- [x] Nút cuộn đến Featured Projects.

**Featured Projects**

- [x] Bộ thẻ xếp chồng dạng quạt.
- [x] Hai dự án nổi bật WordSprint và Personal Portfolio.
- [x] Điều hướng bằng nút, bàn phím và swipe.
- [x] Liên kết trực tiếp đến project tương ứng.
- [x] Nút xem toàn bộ dự án.

**About Me**

- [x] Bố cục hình ảnh toàn chiều rộng.
- [x] Nội dung giới thiệu ngắn.
- [x] Điều hướng đến trang About.

**Điều kiện hoàn thành:** Người dùng có thể hiểu hồ sơ cá nhân, khám phá dự án và truy cập các trang tiếp theo từ Home.

### Phase 5 — Projects Page

**Thời gian:** 2–3 ngày

Triển khai theo [đặc tả Projects](./docs/contents/projects_page.md).

| Desktop và Tablet                | Mobile                       |
| -------------------------------- | ---------------------------- |
| Hai cột từ 768px                 | Một cột                      |
| Preview cố định bên trái         | Hình ảnh trong từng project  |
| Danh sách bên phải               | Danh sách cuộn tự nhiên      |
| Chọn project để cập nhật preview | Hiển thị đầy đủ từng project |

- [x] Hiển thị ba dự án và thông tin công nghệ.
- [x] Cập nhật preview, vai trò và liên kết khi chọn hoặc focus dự án.
- [x] Đồng bộ project đang chọn với URL hash.
- [x] Hỗ trợ mở trực tiếp, reload và Back/Forward.
- [x] Giữ project đang chọn khi đổi ngôn ngữ.
- [x] Chỉ hiển thị liên kết mã nguồn và website hợp lệ.

Ví dụ luồng sử dụng:

```text
/en
  ↓ Chọn WordSprint
/en/projects#wordsprint
  ↓ Chuyển sang tiếng Việt
/vi/projects#wordsprint
```

**Điều kiện hoàn thành:** Mỗi dự án truy cập trực tiếp được bằng URL và nội dung chính xuất hiện trong HTML ban đầu.

### Phase 6 — About Page

**Thời gian:** 1,5–2 ngày

Triển khai theo [đặc tả About](./docs/contents/about_page.md).

- [x] Introduction với typography lớn và khung ảnh nghiêng.
- [x] How I Work với bố cục đảo chiều.
- [x] Timeline định hướng nghề nghiệp.
- [x] CTA liên hệ và xem CV.

| Giai đoạn | Định hướng                           |
| --------- | ------------------------------------ |
| 2026–2027 | CS Fundamentals và Junior Engineer   |
| 2027–2028 | Full-stack và Production Ownership   |
| 2028–2030 | Mid-Level Engineer và AI Integration |
| 2030–2032 | System Architecture và Mentorship    |
| 2032–2033 | Senior Software Engineer             |

**Điều kiện hoàn thành:** Timeline hiển thị đầy đủ năm cột mốc, có thứ tự đọc rõ ràng và hoạt động tốt trên mobile.

### Phase 7 — Contact và NFC Digital Card

**Thời gian:** 1–2 ngày

Thiết kế Contact theo hướng danh thiếp điện tử ưu tiên thiết bị di động, kế thừa hệ thống Osmo Editorial.

- [x] Khung ảnh đại diện, họ tên và vị trí nghề nghiệp.
- [x] Email, GitHub và thông tin liên hệ.
- [x] Nút lưu danh bạ làm hành động chính.
- [x] Nút xem CV khi đã có PDF.
- [x] Tạo Route Handler `GET /contact.vcf`.
- [x] Sinh vCard UTF-8 từ dữ liệu hồ sơ dùng chung.
- [x] Kiểm tra tải và mở danh bạ trên điện thoại.

```text
Thẻ NFC
   ↓
/contact
   ↓
/en/contact
   ↓
Lưu danh bạ
   ↓
/contact.vcf
   ↓
Ứng dụng Contacts
```

Mặc định vCard sử dụng tên, email và GitHub. Số điện thoại được để ngoài dữ liệu công khai cho đến khi có quyết định cho phép.

**Điều kiện hoàn thành:** Người dùng có thể mở Contact từ URL cố định và nhập danh bạ thành công.

### Phase 8 — Hoàn thiện và kiểm thử

**Thời gian:** 2–3 ngày

- [x] Rà soát chuyển động theo thời lượng và easing trong `DESIGN.md`.
- [x] Tắt chuyển động và cuộn mượt khi bật reduced motion.
- [x] Rà soát ảnh, font tự host và ranh giới Client Component.
- [x] Bổ sung metadata, Open Graph, canonical và hreflang theo locale.
- [x] Tạo sitemap, robots.txt và favicon biên tập riêng.
- [x] Bổ sung unit test cho dữ liệu, liên kết, vCard và metadata.
- [x] Bổ sung Playwright E2E cho trang, responsive, SEO và tích hợp Axe.
- [ ] Thay toàn bộ khung ảnh tạm bằng tài nguyên chính thức.
- [x] Cập nhật README và hướng dẫn cấu hình trước triển khai.
- [x] Xác minh production build.

**Điều kiện hoàn thành:** Đạt toàn bộ tiêu chí nghiệm thu bên dưới trước khi đánh dấu v1.0 sẵn sàng phát hành.

## 4. Chiến lược kiểm thử và quản lý công việc

### Ma trận kiểm thử

| Hạng mục      | Tiêu chí                                     |
| ------------- | -------------------------------------------- |
| Mobile        | 320px, 390px                                 |
| Tablet        | 768px, 1024px                                |
| Desktop       | 1280px, 1440px, 1920px                       |
| Ngôn ngữ      | EN và VI trên cả bốn trang                   |
| Typography    | Không mất dấu tiếng Việt hoặc tràn nội dung  |
| Theme         | Light, dark, light bên trong dark            |
| Keyboard      | Tab, Shift+Tab, Enter, Space, Escape         |
| Accessibility | Không còn lỗi Axe mức serious hoặc critical  |
| Motion        | Nội dung sử dụng được khi reduced motion bật |
| SEO           | Metadata và URL tương ứng từng locale        |
| Projects      | Hash, reload, Back/Forward, chuyển ngôn ngữ  |
| Contact       | Tải và nhập vCard trên iOS, Android          |

Đặt mục tiêu Lighthouse trên bản production local đạt Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90 và SEO ≥ 95.

Lighthouse chưa được cài đặt trong workspace; release gate dùng Playwright/Axe và production build, không ghi nhận điểm Lighthouse giả định.

### Lệnh kiểm tra

```bash
pnpm check
pnpm test:unit
pnpm test:e2e
pnpm build
pnpm start
```

### Git workflow

Chia công việc thành các nhánh nhỏ theo [CONTRIBUTING.md](./CONTRIBUTING.md).

| Thứ tự | Branch                      | Phạm vi                               |
| ------ | --------------------------- | ------------------------------------- |
| 01     | `chore/project-foundation`  | Chuẩn hóa tài liệu và tooling         |
| 02     | `feature/i18n-routing`      | Routing, locale và dữ liệu            |
| 03     | `feature/design-system`     | Tokens, fonts và Tailwind             |
| 04     | `feature/ui-components`     | Component cơ sở                       |
| 05     | `feature/app-shell`         | Navbar, Footer, Mobile Menu           |
| 06     | `feature/home-page`         | Home                                  |
| 07     | `feature/projects-page`     | Projects                              |
| 08     | `feature/about-page`        | About                                 |
| 09     | `feature/contact-vcard`     | Contact và vCard                      |
| 10     | `feature/seo-motion`        | SEO, chuyển động và tối ưu            |
| 11     | `test/portfolio-e2e`        | Kiểm thử toàn bộ                      |
| 12     | `chore/release-preparation` | Tài nguyên thật và chuẩn bị phát hành |

Mỗi nhánh được kiểm tra, review và squash merge vào `main` trước khi bắt đầu nhánh phụ thuộc tiếp theo. Viết test cho từng tính năng ngay trong quá trình triển khai.

## 5. Các mốc bàn giao và tiêu chí nghiệm thu

| Milestone                     | Phạm vi   | Kết quả                                             |
| ----------------------------- | --------- | --------------------------------------------------- |
| **M1 — Foundation**           | Phase 0–2 | Kiến trúc, song ngữ và design system                |
| **M2 — Application Shell**    | Phase 3   | Bộ component và layout dùng chung                   |
| **M3 — Portfolio Experience** | Phase 4–6 | Home, Projects và About hoàn chỉnh                  |
| **M4 — Digital Contact**      | Phase 7   | Contact, vCard và URL dành cho NFC                  |
| **M5 — Release Candidate**    | Phase 8   | Production build đã kiểm thử và sẵn sàng triển khai |

### Tài nguyên cần có trước khi nghiệm thu chính thức

- Ảnh đại diện và ảnh giới thiệu cá nhân.
- Hình ảnh WordSprint, BMP24 Processor và Personal Portfolio.
- Hình minh họa workflow và kiến trúc.
- CV chính thức định dạng PDF.
- Các URL dự án đang hoạt động.
- Domain chính thức để cấu hình metadata khi triển khai.

Trong quá trình phát triển, sử dụng khung ảnh tạm theo wireframe. Những liên kết chưa có đích hợp lệ sẽ không được kích hoạt. LinkedIn có thể hiển thị trạng thái sắp cập nhật.

### Definition of Done

- [x] Hoàn thành 4 trang trên cả hai ngôn ngữ.
- [x] Giao diện bám sát wireframe và `DESIGN.md`.
- [x] Không còn nội dung mẫu hoặc tệp khởi tạo không sử dụng.
- [ ] Không còn placeholder hình ảnh khi nghiệm thu chính thức.
- [x] Không có liên kết hỏng hoặc lỗi console chưa xử lý trong luồng được kiểm thử.
- [x] Chuyển ngôn ngữ giữ đúng ngữ cảnh.
- [x] vCard hoạt động và sử dụng dữ liệu thống nhất.
- [x] Các tiêu chí responsive, accessibility và SEO đạt yêu cầu trong bộ kiểm thử.
- [x] Lint, TypeScript, formatting, unit test, E2E và production build đều đạt.
- [x] README và hướng dẫn triển khai hoàn chỉnh.
- [x] Chưa deploy công khai.

**Nguyên tắc triển khai:** Hoàn thiện nền tảng và design system trước, xây dựng trải nghiệm người dùng theo từng trang, tích hợp danh thiếp số, sau đó kiểm thử và chuẩn bị phát hành. Hiệu ứng WebGL nâng cao, CMS và khả năng tùy biến thành template cho cả nhóm được dành cho các phiên bản sau.
