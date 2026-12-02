# 07 — Foundations

## Border Radius

Bo góc 10px là ngôn ngữ control chủ đạo của Loon; không dùng pill từ ảnh tham khảo.

| Radius | Component | Ghi chú |
| --- | --- | --- |
| 0px | Divider, nội dung biên tập | Không bo mọi khối văn bản |
| 6px | Focus wrapper wordmark / chi tiết legacy | Ngoại lệ hiện có, không phải radius button |
| 10px · --studio-radius | Button, tab, input, tag, icon overlay, principle card, client grid | Giữ cùng bán kính ở hover/selected/mobile |
| 12px | Một số study/media và confirmation surface | Giữ khi tái sử dụng component tương ứng |
| 20px · --studio-radius-lg | Dialog | Không dùng cho button thông thường |
| 50% | Dot và particle trang trí | Chỉ hình tròn mang tính visual, không phải control |

### Quy tắc sử dụng

- Không dùng 64px/100px/9999px cho CTA hoặc tab. Các ví dụ pill trong ảnh là bố cục tham khảo, không phải quy chuẩn site.
- Bo góc media nằm ở wrapper overflow:hidden; ảnh con không cần thêm border để tránh chồng stroke.
- Client grid dùng một border 1px và gap 1px cùng màu, padding 0.

### Nguồn triển khai

styles/site.css: rectangular control contract, dialog, logo grid

Cập nhật: 02/12/2026 · [Trang Design System](https://new-loon-studio.vercel.app/design-system#border-radius) · [Mục lục](README.md)
