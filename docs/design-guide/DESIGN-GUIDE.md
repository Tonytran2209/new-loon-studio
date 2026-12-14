# Loon Studio — Design Guide

Phiên bản 2.0 · 02/12/2026 · [Design System trực quan](https://www.loonlab.co/design-system)

Bộ quy chuẩn UI/UX được đối chiếu với source hiện hành của homepage, About, Blog và post template. Ảnh tham khảo chỉ định hướng cấu trúc trình bày; Loon tiếp tục dùng Inter, xanh #146EF5, control bo 10px và container 1440px.

## Mục lục

1. [Color Palette](01-color-palette.md) — Foundations
2. [Typography](02-typography.md) — Foundations
3. [Button Variants](03-button-variants.md) — Components
4. [Cards & Surfaces](04-cards-surfaces.md) — Components
5. [Form Elements](05-form-elements.md) — Components
6. [Spacing Scale](06-spacing-scale.md) — Foundations
7. [Border Radius](07-border-radius.md) — Foundations
8. [Elevation & Depth](08-elevation-depth.md) — Foundations
9. [Responsive Behavior](09-responsive-behavior.md) — Responsive
10. [Motion, interaction & accessibility](10-motion-accessibility.md)

## Nguồn sự thật

- styles/site.css: cascade và tokens thực tế, bao gồm override phía cuối file.
- assets/fonts/fonts.css: font local.
- templates/index.html: cấu trúc homepage và control gốc.
- scripts/about.mjs, scripts/about-content.mjs, scripts/blog.mjs, scripts/cms.mjs: template các trang.
- scripts/site.js, scripts/hero-sand.js, scripts/about.js: interaction và motion.
- scripts/design-system-data.mjs: catalog tài liệu; scripts/design-system.mjs: mẫu trực quan dùng lại shared CSS.

Mô tả hiện trạng và khuyến nghị được ghi riêng. Guide không tự thay đổi toàn bộ legacy CSS và không tuyên bố đã audit WCAG đầy đủ. Khi CSS thay đổi, cập nhật catalog và tạo lại Markdown; không sửa thủ công bảng đã sinh.

## Quy tắc mở rộng

1. Tái sử dụng component đúng vai trò, không sao chép nguyên layout homepage cho mọi trang.
2. Giữ lề thẳng với navbar/footer và breakpoint thực tế 991/767/600/479/420px.
3. Không đổi CTA thành pill, tăng heading weight hoặc thêm shadow chỉ để giống ảnh tham khảo.
4. Dùng nội dung thật từ CMS; không tạo logo, chỉ số, testimonial hoặc hành vi gửi form giả.
5. Kiểm tra bàn phím, touch, reduced motion và responsive trước khi publish.


---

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
| Selected blue · --studio-selected-blue | #E7F0FF | Nền bộ chuyển chế độ Blog khi được chọn. |

### Quy tắc sử dụng

- Header Design System dùng assets/brand/loon-studio-wordmark.png (213:30). Footer dùng assets/brand/loon-trademark.svg (1:1), hiển thị 64×64px. Không gõ lại bằng font hoặc kéo méo logo.
- Giữ chữ chính #171717 và mô tả #595959 trên nền trắng. Không giảm opacity của đoạn văn cần đọc.
- Không dùng border nhạt làm tín hiệu lỗi duy nhất; thông báo cần có câu chữ và liên kết với field. Site hiện chưa có token semantic success/warning/error riêng; không coi các màu trong ảnh tham khảo là token của Loon.
- Visual palette được lấy từ ảnh trừu tượng, light-loop và logo-fluid hiện có. Màu nền fluid #DCE3FB là màu hỗ trợ asset, không phải CTA mới.

### Nguồn triển khai

styles/site.css: :root, .studio-blog-tools, .studio-field

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#color-palette) · [Mục lục](README.md)


---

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


---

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


---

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


---

# 05 — Components

## Form Elements

Label nằm trên field; placeholder chỉ là ví dụ. Form liên hệ dùng mẫu đã Publish trong Sanity (text/email/tel/textarea/select/checkbox), gửi qua API server, lưu riêng tư và gửi email qua Resend. Design System specimen vẫn là demo cục bộ.

| Thành phần | Thông số hiện hành | Hành vi |
| --- | --- | --- |
| Field shell | Nền trắng; border #D4D8E1 1px; radius 10px | Text #171717; focus xanh; không chỉ dùng placeholder |
| Standalone input/select | Min-height 48px; padding 12px 14px; 16px / 1.5 | Select dùng chevron inset, không sát mép |
| Contact input/select | Min-height 44px; padding 10px 12px; 14px / 22px | Label 14/20; gap 6px; kiểm tra zoom trên thiết bị thật |
| Contact textarea | Min-height 104px; padding 10px 12px; resize vertical | Nội dung dài được cuộn; không fixed-height cho text |
| Contact form surface | Padding 28px desktop; 20px 16px ≤479px; gap 16px | Name/email 2 cột; 1 cột ≤479px; submit full-width |
| Validation | Required theo từng field; text/tel/textarea có chế độ không giới hạn hoặc min/max tùy chỉnh | Browser và API chặn giá trị bắt buộc trống/khoảng trắng; optional có thể để trống |
| Confirmation | Role/status; loading, error và xác nhận nhận yêu cầu | Chỉ xác nhận sau khi server lưu thành công; retry dùng cùng request ID |

### Quy tắc sử dụng

- Giữ label liên kết input bằng for/id hoặc nesting. Required và error phải có câu chữ; không truyền đạt chỉ bằng màu.
- Form gồm name, email, service, project message. Không khôi phục company/timeline từ bản cũ.
- Không báo gửi thành công hoặc tạo loading giả khi chưa có backend. Không lưu dữ liệu cá nhân trong Design System demo.
- Contact hiện dùng chữ field 14px; khi áp dụng form mới trên mobile ưu tiên 16px để tránh tự zoom. Đây là khuyến nghị cho mở rộng, không phải thay đổi âm thầm site hiện tại.

### Nguồn triển khai

styles/site.css: .studio-field, .studio-contact .studio-form; scripts/site.js

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#form-elements) · [Mục lục](README.md)


---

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


---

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

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#border-radius) · [Mục lục](README.md)


---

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

Cập nhật: 02/12/2026 · [Trang Design System](https://www.loonlab.co/design-system#elevation-depth) · [Mục lục](README.md)


---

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


---

# Motion, interaction & accessibility

## Chuyển động

- Control chuyển màu 280ms với cubic-bezier(.22,.61,.36,1); không nhấc button làm đổi baseline. Chevron secondary dịch ngang 2px trên fine pointer.
- Card image zoom nhẹ 400–600ms, trong wrapper overflow hidden. Không dùng zoom làm layout shift.
- Entrance chạy một lần khi vào vùng nhìn: 620ms desktop / 460ms mobile, stagger 75ms giới hạn 3 bước.
- Hero sand: text thật giữ semantic; canvas trang trí. Khi rời viewport, reset vị trí/lực và dựng lại khi quay về. Không reset toàn trang.
- Light-loop ở Our perspective chạy tốc độ 1.6×; logo-fluid + vòng cát ở story. Vòng cát quay liên tục, phản ứng với pointer rồi hồi phục.
- Canvas dừng khi offscreen, tab ẩn hoặc dialog mở. Reduced motion dùng fallback tĩnh và bỏ chuyển động không thiết yếu.

## Điều hướng và focus

- Một main, một H1; có skip link. Heading theo cấp nội dung. Link dùng a, action dùng button.
- Mega menu do Webflow điều khiển. Click ngoài nội dung, gồm padding hai bên hoặc canvas iframe, phải đóng. Không thêm controller cạnh tranh open state.
- Dialog native: focus trap, Escape/backdrop đóng, trả focus về trigger; nền dừng motion.
- LinkedIn chỉ render khi có URL hồ sơ hợp lệ; hover/focus hiện, touch luôn hiện. Có aria-label nói rõ người và tab mới.
- Carousel có nút điều hướng và scroll native; FAQ dùng details/summary; icon trang trí aria-hidden.
- Các tương tác không được chỉ dựa vào hover hoặc màu sắc. Target ưu tiên 44×44px, focus rõ và có text thay thế. Đây là tiêu chí kiểm tra, không phải chứng nhận WCAG.

## Checklist trước khi thêm trang

- Dùng container 1440px và gutter chung; align với navbar và footer.
- Kiểm tra 375/390, 768, 991/992, 1024, 1440, 1920px; zoom 200%, text dài và không tràn ngang.
- Thử Tab, Shift+Tab, Enter/Space, Escape, click ngoài/padding và thiết bị touch.
- Check contrast của màu/text thực tế, focus, disabled, invalid và thông báo screen reader.
- Ảnh có dimensions/aspect-ratio; ảnh dưới fold lazy. Không crop mặt người hoặc kéo méo logo.
- Kiểm tra reduced motion và tab background; không dùng animation che trạng thái lỗi.

## CMS và phạm vi quy chuẩn

- Nội dung, chân dung, logo và URL LinkedIn quản lý trong Sanity. Layout, typography, responsive và canvas được quản lý trong source.
- Publish mọi document biên tập trong production kích hoạt webhook build chung; draft, versions, asset upload và system docs bị loại trừ.
- Loại trang mới vẫn cần schema/query/template mới; webhook chung không tự tạo frontend.
- Trang Design System và Markdown dùng catalog scripts/design-system-data.mjs; khi đổi CSS phải audit catalog, chạy node scripts/write-design-guide.mjs rồi build.

Cập nhật: 02/12/2026.
