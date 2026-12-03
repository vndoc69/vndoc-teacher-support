# Bàn giao — Cổng hỗ trợ giáo viên VnDoc

## Mục tiêu

Hoàn thiện cổng tổng hợp công cụ hỗ trợ giáo viên VnDoc, sau đó tự động triển khai miễn phí theo luồng GitHub Actions → Cloudflare Pages.

## Tệp chính

- `index.html`: giao diện preview độc lập.
- `.github/workflows/pages-deployment.yml`: workflow deploy Cloudflare Pages khi push nhánh `main`.
- `DEPLOYMENT.md`: hướng dẫn repository secrets và deploy.
- `HUONG_DAN_DU_AN.md`: quy tắc cập nhật trạng thái.
- `project-state/CURRENT.md`: trạng thái chuẩn; đọc trước khi làm.
- `project-state/JOURNAL.md`: nhật ký sự kiện.
- `BAN_GIAO_CHAT_MOI.md`: nội dung bàn giao tự chứa để mở chat mới.

## Việc đã thực hiện

- Tạo giao diện HTML với tìm kiếm và bộ lọc.
- Tạo Site Work owner-only; project ID nằm trong `.openai/hosting.json`.
- Tạo workflow CI/CD có khả năng khởi tạo Cloudflare Pages project nếu project chưa tồn tại.
- Tạo hướng dẫn `project-state` và các tệp trạng thái.

## Việc còn thiếu / blocker

- Đã commit cục bộ `d07ccda`; chưa push lên GitHub.
- Phiên này không có connector/API tạo repository GitHub; trình duyệt tích hợp bị timeout tại trang GitHub tạo repo.
- Chưa có xác nhận Cloudflare account ID/API token trong GitHub secrets; không thể chạy workflow thành công nếu secrets chưa được thêm.
- Chưa publish Site Work và chưa có URL production xác nhận.

## Tiếp tục không hỏi lại thông tin đã có

1. Đọc `project-state/CURRENT.md`.
2. Tạo repository riêng cho project bằng giao diện GitHub hoặc bật API tạo repository.
3. Push mã nguồn lên `main`; workflow đang chờ secrets Cloudflare.
4. Thêm `CLOUDFLARE_ACCOUNT_ID` và `CLOUDFLARE_API_TOKEN` (Pages Edit) vào Actions secrets, chạy workflow.
5. Kiểm tra deployment URL rồi cập nhật `CURRENT.md`, `HANDOFF.md`, `JOURNAL.md`.

Không đưa token vào code, file trạng thái, commit hoặc log. Không ghi là đã deploy trước khi có URL và trạng thái thành công.
