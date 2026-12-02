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
