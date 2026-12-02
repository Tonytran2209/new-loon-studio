# 02 — Foundations

## Typography

Inter là font chính, phục vụ từ assets/fonts/fonts.css. Phân cấp dựa vào size, khoảng cách và weight vừa phải; không chuyển heading sang bold 600 theo ảnh tham khảo.

| Vai trò | Size / line-height | Weight / tracking |
| --- | --- | --- |
| Hero H1 | .loonlab-heading-1: clamp(36px, 4.6vw, 58px) / 1.1 | 500 / −0.028em |
| H1 ≤767 / ≤420px | 40px / 36px; line-height 1.1 | 500 / −0.028em |
| Section H2 | clamp(28px, 2.6vw, 32px) / 1.2 | 400 / −0.02em |
| Component H3 | 20px / 1.35 | 500 / −0.02em |
| Body | 16px / 1.6 | 400 / normal |
| Card title | 16px / 1.5 | 500 / normal |
| CTA / nav / label | 14px / 20–22px | 500 cho CTA; 400 cho bộ lọc Blog |
| Metadata | 13–14px / 1.5–1.6 | 400 / normal |
| Article body | 18px / 1.85; mobile 16px / 1.85 | 400 / normal |
| Process counter | 14px / 1.5 · JetBrains Mono, monospace | Chỉ dùng cho số bước |

### Quy tắc sử dụng

- Mỗi trang một H1; H2 cho section, H3 cho component. Nội dung biên tập có thể dùng size riêng: post hero và blog hero không ép bằng H1 homepage.
- Root hiện là 16px !important; đây là hiện trạng của site, không phải khuyến nghị chặn cỡ chữ người dùng. Kiểm tra zoom 200% và dùng rem cho nội dung mới.
- Text phải wrap theo khung; không dùng nowrap cho headline trên mobile. “A point of view. A way of working.” không có ngắt dòng cứng; vẫn được wrap tự nhiên nếu thiếu chỗ.

### Nguồn triển khai

styles/site.css: heading classes, .studio-post-content; assets/fonts/fonts.css

Cập nhật: 02/12/2026 · [Trang Design System](https://new-loon-studio.vercel.app/design-system#typography) · [Mục lục](README.md)
