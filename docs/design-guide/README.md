# Loon Studio — Design Guide

Phiên bản 2.0 · 02/12/2026 · [Design System trực quan](https://new-loon-studio.vercel.app/design-system)

Bộ quy chuẩn UI/UX được đối chiếu với source hiện hành của homepage, About, Blog và post template. Ảnh tham khảo chỉ định hướng cấu trúc trình bày; Loon tiếp tục dùng Inter, xanh #146EF5, control bo 10px và container 1440px.

## Mục lục

1. [Color Palette](01-color-palette.md) — Foundations
2. [Typography](02-typography.md) — Foundations
3. [Button Variants](03-button-variants.md) — Components
4. [Cards & Surfaces](04-cards-surfaces.md) — Components
5. [Form Elements](05-form-elements.md) — Components
6. [Spacing Scale](06-spacing-scale.md) — Foundations
7. [Border Radius](07-border-radius.md) — Foundations
8. [Elevation & Depth](08-elevation-depth.md) — Foundations
9. [Responsive Behavior](09-responsive-behavior.md) — Responsive
10. [Motion, interaction & accessibility](10-motion-accessibility.md)

## Nguồn sự thật

- styles/site.css: cascade và tokens thực tế, bao gồm override phía cuối file.
- assets/fonts/fonts.css: font local.
- templates/index.html: cấu trúc homepage và control gốc.
- scripts/about.mjs, scripts/about-content.mjs, scripts/blog.mjs, scripts/cms.mjs: template các trang.
- scripts/site.js, scripts/hero-sand.js, scripts/about.js: interaction và motion.
- scripts/design-system-data.mjs: catalog tài liệu; scripts/design-system.mjs: mẫu trực quan dùng lại shared CSS.

Mô tả hiện trạng và khuyến nghị được ghi riêng. Guide không tự thay đổi toàn bộ legacy CSS và không tuyên bố đã audit WCAG đầy đủ. Khi CSS thay đổi, cập nhật catalog và tạo lại Markdown; không sửa thủ công bảng đã sinh.

## Quy tắc mở rộng

1. Tái sử dụng component đúng vai trò, không sao chép nguyên layout homepage cho mọi trang.
2. Giữ lề thẳng với navbar/footer và breakpoint thực tế 991/767/600/479/420px.
3. Không đổi CTA thành pill, tăng heading weight hoặc thêm shadow chỉ để giống ảnh tham khảo.
4. Dùng nội dung thật từ CMS; không tạo logo, chỉ số, testimonial hoặc hành vi gửi form giả.
5. Kiểm tra bàn phím, touch, reduced motion và responsive trước khi publish.
