# Hướng dẫn duy trì dự án VnDoc

## Hồ sơ trạng thái bắt buộc

Trong mỗi dự án, tạo thư mục `project-state/` với ba tệp sau:

- `CURRENT.md`: nguồn sự thật ngắn gọn về trạng thái hiện tại, mục tiêu, những gì đã hoàn thành và bước tiếp theo.
- `JOURNAL.md`: nhật ký ghi theo thứ tự thời gian các lần hoàn thành, kiểm tra, sự cố và thất bại.
- `HANDOFF.md`: bản bàn giao tự chứa cho chat mới, gồm mục tiêu, trạng thái, cấu trúc dự án, lệnh/cách chạy, bằng chứng đã kiểm tra, blockers và việc tiếp theo.

## Sau mỗi lần làm việc

1. Đọc CURRENT trước khi thay đổi dự án. Chỉ đọc các tệp liên quan đến việc cần làm.
2. Sau mỗi nhóm việc hoàn thành hoặc thất bại, cập nhật đủ `CURRENT.md`, `JOURNAL.md` và `HANDOFF.md`. Ghi cả lần kiểm tra đạt/không đạt, lý do bị chặn, bằng chứng và bước tiếp theo.
3. Nếu chat dài hoặc dự kiến chạm giới hạn, cập nhật HANDOFF ngay để người tiếp quản không phải đọc lại lịch sử chat.
4. Không tuyên bố đã chạy thành công, phát hành, xuất bản hay đồng bộ nếu thiếu bằng chứng tương ứng. Ghi rõ nguyên nhân khi bị chặn và bước cụ thể để tiếp tục.
5. Không ghi bí mật, token, khóa, mật khẩu hay thông tin nhạy cảm vào tệp trạng thái hoặc nhật ký.

## Chuẩn bị bàn giao chat mới

Trước khi kết thúc luồng chat vì giới hạn:

- Hoàn thiện `project-state/HANDOFF.md`.
- Đồng bộ trạng thái cuối trong CURRENT và JOURNAL.
- Tạo một tệp Markdown riêng `BAN_GIAO_CHAT_MOI.md` nếu chat mới cần bản dán độc lập.
- Kiểm tra đường dẫn, tên nhánh, mã commit, trạng thái triển khai và lỗi còn mở.
- Lưu bản bàn giao Markdown vào Thư viện và trả link để người dùng có thể copy/mở ở chat mới.

## Triển khai GitHub sang Cloudflare

Mã nguồn được lưu trên GitHub. Workflow GitHub Actions triển khai nhánh đã chọn lên Cloudflare khi có thay đổi. Dùng GitHub Secrets cho `CLOUDFLARE_API_TOKEN` và `CLOUDFLARE_ACCOUNT_ID`. Không lưu credential trong mã hoặc nhật ký. Sau khi chạy, xác nhận workflow xanh, URL production mở được và cập nhật CURRENT/JOURNAL.

Nếu môi trường không có quyền tạo repository hoặc chưa có Cloudflare secrets, vẫn chuẩn bị mã/workflow và ghi blocker cụ thể trong cả ba hồ sơ trạng thái; không giả định đã đồng bộ/deploy. Chỉ yêu cầu đúng quyền hoặc đầu vào còn thiếu sau khi phần độc lập đã hoàn tất.


## Microsite mô phỏng Khoa học

Microsite nằm ở `khoa-hoc-mo-phong/` và được triển khai bởi `.github/workflows/khoa-hoc-mo-phong-deploy.yml` vào Pages project `vndoc-khoa-hoc-mo-phong`. Workflow tự tạo Pages project khi chưa có, dùng hai GitHub Actions secrets hiện có và phát hành URL `pages.dev`. Sau mỗi lần thay đổi microsite phải cập nhật `CURRENT.md`, `JOURNAL.md`, `HANDOFF.md` và `BAN_GIAO_CHAT_MOI.md`. Chỉ ghi URL, commit và run khi có bằng chứng từ GitHub Actions hoặc Cloudflare. Không ghi token, account secret hoặc dữ liệu học sinh.
