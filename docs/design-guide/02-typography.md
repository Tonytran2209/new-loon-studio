# 02 — Foundations

## Typography

Inter là font chính, phục vụ từ assets/fonts/fonts.css. Phân cấp dựa vào size, khoảng cách và weight vừa phải; không chuyển heading sang bold 600 theo ảnh tham khảo.

| Vai trò | Size / line-height | Weight / tracking |
| --- | --- | --- |
| Page H1 | .studio-page-title: clamp(36px, 4.6vw, 58px) / 1.1 | 500 / −0.028em |
| Section H2 | clamp(28px, 2.6vw, 32px) / 1.2 | 400 / −0.02em |
| Component H3 | 20px / 1.35 | 500 / −0.02em |
| Body | 16px / 1.6 | 400 / normal |
| Card title | 16px / 1.5 | 500 / normal |
| CTA / nav / label | 14px / 20–22px | 500 cho CTA; 400 cho bộ lọc Blog |
| Metadata | 13–14px / 1.5–1.6 | 400 / normal |
| Article body | 18px / 1.85; mobile 16px / 1.85 | 400 / normal |
| Process counter | 14px / 1.5 · JetBrains Mono, monospace | Chỉ dùng cho số bước |

### Quy tắc sử dụng

- Mỗi trang một H1; H2 cho section, H3 cho component. Blog, bài viết, Work và About dùng chung .studio-page-title; H1 homepage giữ cấu hình hero riêng.
- Root hiện là 16px !important; đây là hiện trạng của site, không phải khuyến nghị chặn cỡ chữ người dùng. Kiểm tra zoom 200% và dùng rem cho nội dung mới.
- Body .loonlab-body và wrapper nội dung dùng 16px cố định theo rem; nhãn con CTA kế thừa cỡ chữ button. Đoạn văn và mô tả dùng text-wrap: pretty để hạn chế dòng cuối quá ngắn. Một số subheading ngắn dùng text-wrap: balance để chia đều các dòng; giữ wrap tự nhiên theo chiều rộng. “A point of view. A way of working.” không có ngắt dòng cứng; vẫn được wrap tự nhiên nếu thiếu chỗ.

### Nguồn triển khai

styles/site.css: .studio-page-title, .studio-post-content; assets/fonts/fonts.css

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#typography) · [Mục lục](README.md)
