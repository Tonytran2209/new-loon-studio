# 06 — Foundations

## Spacing Scale

Hệ khoảng cách ưu tiên bội số 4px; token --studio-space hiện là 8px. Không ép mọi chi tiết vào một bước 8px.

| Giá trị | Vai trò | Áp dụng |
| --- | --- | --- |
| 4 / 8 / 12px | Khoảng nhỏ | Metadata, label/input, icon/text |
| 16 / 20 / 24px | Khoảng nội dung | Padding control, gap card, gutter |
| 28 / 32 / 40 / 48px | Khoảng nhóm | Form padding, dialog, header → grid |
| 64 / 80px | Section | Section chuẩn: 80 desktop / 64 tablet / 48 mobile |
| 96px | Section đặc biệt | Keep reading dùng padding-top 96px desktop; không phải spacing mặc định |
| 1440px | Container tối đa | Border-box; padding trang nằm bên trong |
| clamp(16px, 1.67vw, 24px) | Page gutter desktop | Navbar / footer / các trang dùng chung biến |
| 20px ≤991px | Page gutter tablet/mobile | Align nội dung với navbar |
| 24 / 20 / 32px | Gap .studio-grid | Desktop / tablet / mobile xếp dọc |

### Quy tắc sử dụng

- Header, section và footer dùng cùng container/gutter, không thêm một lớp horizontal padding lồng nhau ngoài chủ đích component.
- Một số section homepage cũ dùng wrapper 64px desktop / 48px mobile; section .studio-section dùng 80/64/48. Giữ phân biệt này khi tái sử dụng.
- Dùng minmax(0,1fr), min-width:0, wrap; không dùng margin âm hoặc fixed width để chữa một viewport.
- Explore more: gap giữa danh sách bài và điều hướng là 32px, không cộng margin controls. Khoảng trống trong card khác với lề trang. Card 32/24px không cộng thêm vào container của toàn section.

### Nguồn triển khai

styles/site.css: :root, .studio-container, .studio-section, shared alignment

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#spacing-scale) · [Mục lục](README.md)
