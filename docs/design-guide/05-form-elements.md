# 05 — Components

## Form Elements

Label nằm trên field; placeholder chỉ là ví dụ. Form liên hệ hiện là demo cục bộ, không gửi dữ liệu ra server.

| Thành phần | Thông số hiện hành | Hành vi |
| --- | --- | --- |
| Field shell | Nền trắng; border #D4D8E1 1px; radius 10px | Text #171717; focus xanh; không chỉ dùng placeholder |
| Standalone input/select | Min-height 48px; padding 12px 14px; 16px / 1.5 | Select dùng chevron inset, không sát mép |
| Contact input/select | Min-height 44px; padding 10px 12px; 14px / 22px | Label 14/20; gap 6px; kiểm tra zoom trên thiết bị thật |
| Contact textarea | Min-height 104px; padding 10px 12px; resize vertical | Nội dung dài được cuộn; không fixed-height cho text |
| Contact form surface | Padding 28px desktop; 20px 16px ≤479px; gap 16px | Name/email 2 cột; 1 cột ≤479px; submit full-width |
| Validation | Name, email và project message required | HTML constraints + kiểm tra chỉ có khoảng trắng |
| Confirmation | Role/status; copy/download brief; cập nhật thông báo | Nói rõ Nothing is sent; chỉnh dữ liệu thì ẩn brief cũ |

### Quy tắc sử dụng

- Giữ label liên kết input bằng for/id hoặc nesting. Required và error phải có câu chữ; không truyền đạt chỉ bằng màu.
- Demo gồm name, email, service, project message. Không khôi phục company/timeline từ bản cũ.
- Không báo gửi thành công hoặc tạo loading giả khi chưa có backend. Không lưu dữ liệu cá nhân trong Design System demo.
- Contact hiện dùng chữ field 14px; khi áp dụng form mới trên mobile ưu tiên 16px để tránh tự zoom. Đây là khuyến nghị cho mở rộng, không phải thay đổi âm thầm site hiện tại.

### Nguồn triển khai

styles/site.css: .studio-field, .studio-contact .studio-form; scripts/site.js

Cập nhật: 02/12/2026 · [Trang Design System](https://new-loon-studio.vercel.app/design-system#form-elements) · [Mục lục](README.md)
