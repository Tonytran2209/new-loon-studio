# 09 — Responsive

## Responsive Behavior

Breakpoint dựa trên code hiện hành: 991, 767, 600, 479 và 420px. Không thay thành 1024/1280 chỉ để giống bảng tham khảo.

| Viewport | Layout | Thay đổi chính |
| --- | --- | --- |
| ≥992px | Desktop | Grid chung 3 cột; leadership 2; logo 4; contact 2; container tối đa 1440px |
| 768–991px | Tablet | Section 64px; contact xếp 1 cột; perspective vẫn 2 cột; carousel 2 card; nav thu gọn |
| ≤767px | Mobile | Section 48px; grid chính, perspective và leadership 1 cột; logo 2; bài viết bỏ TOC sticky |
| ≤600px | Carousel mobile | Carousel dùng card rộng 88% khung, gap 16px; để lộ card tiếp theo |
| ≤479px | Narrow mobile | Contact padding 24px 16px; form name/email 1 cột; overlay inset 12px |
| ≤420px | Compact mobile | H1 36px; confirmation actions full-width; không ép nowrap |
| Mọi viewport | Không phụ thuộc hover | LinkedIn luôn hiện với hover:none; focus-visible thay thế hover bằng bàn phím |

### Quy tắc sử dụng

- QA tối thiểu: 375/390, 768, 991/992, 1024, 1440 và màn hình rộng 1920px; thử zoom 200% và text dài. Đây là ma trận kiểm tra, không phải các breakpoint CSS mới.
- Không crop mặt người để ép ảnh ngang; leadership luôn 3:4. Logo contain, lưới đổi số cột.
- Carousel phải hỗ trợ nút điều hướng và scroll native; không giữ danh sách blog cố định ba bài.
- Canvas tương tác ở hero trang chủ cao 480–760px trên desktop, 380–540px trên tablet và 300–470px trên mobile. Khung ngoài bám theo canvas, thao tác vuốt dọc vẫn cuộn trang. Trên tablet/mobile, vùng bơm màu và bán kính tương tác thu theo diện tích hero để giữ nhiều khoảng chuyển sắc; desktop và CTA giữ tỷ lệ riêng.
- Tôn trọng reduced motion: bỏ zoom/transform không thiết yếu; canvas dùng fallback tĩnh. Không tuyên bố WCAG compliant nếu chưa audit đầy đủ.

### Nguồn triển khai

styles/site.css media queries; scripts/insights-carousel.js, scripts/hero-sand.js

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#responsive-behavior) · [Mục lục](README.md)
