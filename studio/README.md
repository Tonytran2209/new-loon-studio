# Loon Studio CMS

Standalone Sanity Studio for project `eeqvvhno`, dataset `production`.

## Local development

```sh
npm ci
npm run dev
```

## Deploy on Vercel

Import `Tonytran2209/new-loon-studio` as a separate Vercel project. Set Root Directory to `studio`, Framework Preset to Other, Build Command to `npm run build`, Output Directory to `dist`, Install Command to `npm ci`, and Node.js to 24.x. The local `vercel.json` enables SPA deep links.

Project ID and dataset are public configuration in `sanity.config.ts`; no API token is needed to build this Studio. After deployment, add its exact HTTPS origin in Sanity Manage → API → CORS origins, with Allow credentials enabled. Sign in with an account that has access to the Sanity project.

The Structure tool contains Trang chủ, Dịch vụ, Studio exploration, Bài viết, FAQ and Cài đặt chung. Homepage and settings use fixed document IDs; ordinary documents use Sanity-generated IDs. The website consumes published content during its build. See ../docs/SANITY-CMS.md for migration and publish/deploy-hook workflow.

Do not commit node_modules, dist, .sanity, cache folders, .env files or tokens.

### Trang Giới thiệu (About)
Mục **Giới thiệu** quản lý intro, Our perspective, hai CTA, thông điệp/câu chuyện BON, hai lãnh đạo và ảnh chân dung, ba nguyên tắc, danh sách logo khách hàng (kéo để đổi thứ tự), và SEO. Nội dung đã nhập từ bản About hiện tại bằng `sanity exec setup-about.cjs --with-user-token`; chạy lại không ghi đè bản đã xuất bản hoặc draft. Ảnh dùng Sanity assets. Layout, hover logo, canvas light-loop/logo-fluid và vòng cát được giữ trong source để bảo toàn UI guide. Publish kích hoạt webhook Vercel hiện có; website cập nhật sau khi build hoàn tất. Banner liên hệ và footer dùng dữ liệu chung từ Trang chủ/Cài đặt chung.

### Domain và SEO
Domain chính được quản lý tại Cài đặt chung → Domain website chính và phải khớp SITE_URL trên Vercel production. Blog có nhóm SEO riêng; Home/About/Post có tùy chọn noIndex. Canonical, social metadata, JSON-LD, sitemap và robots được tạo lúc build. Xem [SEO operations](../docs/SEO-OPERATIONS.md).
