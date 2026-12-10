# 04 — Components

## Cards & Surfaces

Phần lớn nội dung nằm trên nền trắng. Chỉ dùng surface khi cần nhóm thông tin; không thêm shadow cho tất cả card.

| Component | Cấu trúc / hình ảnh | Quy tắc |
| --- | --- | --- |
| Service card | Ảnh 4:3; gap 20px; title 20px; mô tả 16px | CTA See more full-width, cùng baseline; chi tiết trong dialog |
| Work cover | Ảnh vuông 1:1 trong Featured work và danh sách Work; logo mono trên nền texture | Ảnh hoàn chỉnh quản lý bằng coverImage trong Sanity; không ghi đè bằng logo local |
| Exploration / editorial | Ảnh 4:3 desktop; exploration 16:10 mobile | Radius 10–12px; zoom nhẹ trong khung; không layout shift |
| What guides us | Surface #F5F6F8; radius 10px; padding 32px / 24px | 3 cột desktop, 1 mobile; icon xanh 24px ở trên title; không shadow |
| Our leadership | Ảnh 3:4 ở mọi breakpoint; object-fit cover | 2 cột desktop, 1 mobile; tôn trọng crop/hotspot Sanity |
| LinkedIn overlay | Nút trên ảnh ở góc phải dưới | Hiện hover/focus; touch luôn hiện; chỉ render nếu có URL hồ sơ hợp lệ |
| Client logo grid | 4 cột desktop, 2 mobile; gap 1px; border 1px | Padding container 0 để không chồng stroke; ảnh contain 44px / 40px cao |
| Contact panel | Radius 10px; padding 48px desktop, 32px tablet | Copy + form nền trắng trên fluid; 1 cột dưới 992px |
| Dialog | Radius 20px; width tối đa 760–800px; max-height 90dvh | Sticky header; cuộn bên trong; Escape/backdrop đóng, trả focus |

### Quy tắc sử dụng

- Khai báo kích thước hoặc aspect-ratio để giữ chỗ cho hình. Ảnh người dùng object-fit:cover; logo dùng contain, không crop.
- Hover logo: nền radial xanh nhạt, logo translateY(-6px) scale(1.045), caption xuất hiện. Chỉ áp dụng fine pointer; reduced motion bỏ transform.
- Leadership dùng ảnh tông ấm hiện tại từ Sanity, không thêm lớp duotone xanh cũ. Light-loop ở Our perspective; logo-fluid và vòng cát ở story.
- Mô tả Featured work hiển thị tối đa 2 dòng bằng CSS line-clamp; HTML giữ đủ nội dung. Card có link thì vùng click rõ ràng. Không thêm chevron/hover lift vào card nguyên tắc không có action.

### Nguồn triển khai

styles/site.css: service, study, about và contact; scripts/about-content.mjs

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#cards-surfaces) · [Mục lục](README.md)
