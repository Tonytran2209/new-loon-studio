# 01 — Foundations

## Color Palette

Nền trắng, chữ trung tính và xanh hành động. Gradient nằm trong visual asset; không thay màu chữ hoặc CTA bằng màu trang trí.

| Tên / token | Giá trị | Cách dùng |
| --- | --- | --- |
| Brand blue · --studio-blue | #146EF5 | CTA chính, link, focus và icon nhấn. |
| Blue hover · --studio-blue-hover | #0B55C7 | Hover CTA chính. |
| Ink · --studio-text | #171717 | Heading và nội dung chính. |
| Secondary text · --studio-muted | #595959 | Mô tả, metadata và nhãn phụ. |
| Canvas · background | #FFFFFF | Nền trang, form và dialog. |
| Surface · --studio-surface | #F5F6F8 | Card nguyên tắc và bề mặt phụ. |
| Hairline · --studio-line | #E6E8ED | Viền, đường chia và hover secondary. |
| Soft blue · --studio-soft-blue | #EFF5FF | Hover menu và điểm nhấn nhẹ. |
| Secondary control · secondary background | #F1F1F1 | Nút phụ, nút đóng và bộ lọc. |
| Control ink · secondary foreground | #333333 | Nhãn của secondary control. |
| Field border · field border | #D4D8E1 | Viền input, select và textarea. |
| Selected blue · selected control | #E7F0FF | Nền bộ chuyển chế độ Blog khi được chọn. |

### Quy tắc sử dụng

- Header Design System dùng assets/brand/loon-studio-wordmark.png (213:30). Footer dùng assets/brand/loon-trademark.svg (1:1), hiển thị 64×64px. Không gõ lại bằng font hoặc kéo méo logo.
- Giữ chữ chính #171717 và mô tả #595959 trên nền trắng. Không giảm opacity của đoạn văn cần đọc.
- Không dùng border nhạt làm tín hiệu lỗi duy nhất; thông báo cần có câu chữ và liên kết với field. Site hiện chưa có token semantic success/warning/error riêng; không coi các màu trong ảnh tham khảo là token của Loon.
- Visual palette được lấy từ ảnh trừu tượng, light-loop và logo-fluid hiện có. Màu nền fluid #DCE3FB là màu hỗ trợ asset, không phải CTA mới.

### Nguồn triển khai

styles/site.css: :root, .studio-blog-tools, .studio-field

Cập nhật: 02/12/2026 · [Trang Design System](https://new-loon-studio.vercel.app/design-system#color-palette) · [Mục lục](README.md)
