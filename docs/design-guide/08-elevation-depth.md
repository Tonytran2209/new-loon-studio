# 08 — Foundations

## Elevation & Depth

Độ nổi có chọn lọc: CTA nổi nhẹ, card nội dung phẳng, menu và dialog nằm trên nội dung.

| Lớp | Treatment | Cách dùng |
| --- | --- | --- |
| Flat | Không shadow | Principle cards, logo grid, editorial cards và secondary button |
| Primary CTA | --studio-shadow | Inset highlight + 2 lớp shadow nhỏ; không áp lên mọi surface |
| Image overlay | Nền trắng 95%; border trắng 70%; z-index 1 | Nút plus / LinkedIn; tương phản trên ảnh |
| Dialog | 0 16px 48px #142C4B26 | Native top layer; backdrop dim; không blur toàn trang |
| Navigation | Runtime Webflow + lớp menu hiện tại | Không tùy ý tăng z-index để che lỗi stacking |
| Decorative canvas | isolation:isolate; lớp visual dưới nội dung | Không chặn pointer của control; pause khi offscreen |

### Quy tắc sử dụng

- Primary shadow: inset 0 1px 1px #FFFFFF33, inset 0 6px 12px #FFFFFF1F, 0 1px 2px #08080833, 0 4px 4px #08080814.
- Dùng border hoặc surface trước shadow. Không tạo “elevated card” mới chỉ để đủ số mẫu trong guide.
- Menu đóng khi click ngoài, kể cả padding hai bên và vùng canvas iframe; Escape và điều hướng bằng bàn phím phải hoạt động.
- Dialog dừng motion phía sau, không resize layout (scrollbar-gutter:stable), trả focus về trigger khi đóng.

### Nguồn triển khai

styles/site.css: --studio-shadow, dialog refinements; scripts/site.js

Cập nhật: 02/12/2026 · [Trang Design System](https://new-loon-studio.vercel.app/design-system#elevation-depth) · [Mục lục](README.md)
