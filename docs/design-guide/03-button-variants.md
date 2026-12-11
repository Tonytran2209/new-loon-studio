# 03 — Components

## Button Variants

Một hình dạng control xuyên suốt: chữ nhật bo 10px, cao 44px. Primary có độ nổi nhẹ; secondary phẳng.

| Biến thể | Thông số | State / hành vi |
| --- | --- | --- |
| Primary · .studio-button / .loonlab-primary-cta | 44px; padding 0 16px; gap 8px; Inter 14/20, 500 | Blue → blue-hover; shadow gốc; không translateY |
| Secondary · .studio-button.secondary | #F1F1F1; chữ #333; radius 10px; không shadow | Hover #E6E8ED; cùng chiều cao primary |
| Secondary + chevron | .loonlab-secondary-button; icon box 20×20px | Chevron nằm sau nhãn; không thay bằng pill |
| Icon overlay · .studio-study-plus | 44×44px; radius 10px; icon 20px; inset 16px | Nền trắng 95%; hover xanh; mobile inset 12px |
| Menu toggle · .navbar_menu-button | 24×24px, bằng icon; mép phải theo gutter header | Nút trong suốt, không margin/padding/viền/shadow; hover đổi icon xanh #146EF5; khung header vẫn cao 56px; đóng: vạch ngắn phía trên màu xám; mở: vạch trượt xuống dưới và chuyển xanh #146EF5 trong 280ms; reduced motion bỏ animation; Webflow giữ aria-expanded |
| Blog / Work tools | 44px; Inter 14px, weight 400; gap 8px; label margin 0 | Gom nút căn trái; ≤479px: Search một hàng, sort + view hàng dưới; Selected #E7F0FF + xanh; sort không bold |
| Inline link · .studio-inline-link | Xanh; underline offset 4px | Dùng trong văn bản, không giả button |
| Disabled | opacity .55; cursor not-allowed | Dùng disabled native cho button, không chỉ style |

### Quy tắc sử dụng

- Dùng <a> cho điều hướng, <button type="button"> cho action và type="submit" cho gửi form. Icon-only phải có accessible name.
- Focus chung: outline 3px xanh, offset 4px. Một số control có override 2px; không loại bỏ focus. Mục tiêu thao tác chuẩn là 44×44px, không đồng nghĩa đã được chứng nhận WCAG.
- Nút theo nhãn ở hero; action dịch vụ và submit form full-width. Tab có aria-selected/aria-pressed theo loại tương tác.
- Giữ hover, focus, pressed và disabled riêng. Không dùng một hiệu ứng nâng card cho mọi nút.

### Nguồn triển khai

styles/site.css: Button contract, .studio-button-icon, .studio-study-plus, .studio-blog-control

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#button-variants) · [Mục lục](README.md)
