# Bàn giao cổng hỗ trợ giáo viên VnDoc

Tiếp tục trong repo [vndoc69/vndoc-teacher-support](https://github.com/vndoc69/vndoc-teacher-support), nhánh `main`. Đọc `project-state/CURRENT.md`, `JOURNAL.md`, tệp này, rồi `HUONG_DAN_DU_AN.md`.

## Mục tiêu

Hoàn thiện cổng công cụ dạy học, game giáo dục, học liệu cho giáo viên lớp 1–12. Triển khai tự động GitHub Actions → Cloudflare Pages.

## Trạng thái hiện tại

- Preview đã được deploy thành công lên [https://494596f7.vndoc-teacher-support.pages.dev](https://494596f7.vndoc-teacher-support.pages.dev).
- Pages project: `vndoc-teacher-support`.
- Workflow run thành công: [https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47038196029](https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47038196029), run ID `47038196029`, lần chạy lại thứ hai. Wrangler log xác nhận “Deployment complete” và báo URL trên.
- Workflow YAML đã sửa; repo main tự động triển khai các lần cập nhật nguồn.
- Canva edit: https://www.canva.com/d/HI17gwsE2FjOqwL

## Tiếp tục

1. Mở URL preview để duyệt giao diện.
2. Ghi nhận góp ý của chủ dự án và chỉnh sửa đúng phạm vi.
3. Sau khi duyệt, có thể cấu hình domain riêng trong Cloudflare Pages; các cập nhật mã trên `main` tự deploy.

Không đưa secrets Cloudflare vào mã nguồn, log công khai hoặc tài liệu.

## Kết nối sản phẩm

Thẻ điều hướng trên portal đã nối tới các URL chạy công khai: games.vndoc.edu.vn, vndoc-tank-english.pages.dev, vndoc-on-thi worker, vndoc-truong-lang worker và hoclieu.app/tap-viet-chu. Công cụ Toán chưa có URL production được xác minh và được đánh dấu “Chưa có link”. Commit giao diện `0974c19df6a06848cca83f3bd490d0c8a341d5a6`; kiểm tra Actions trước khi báo deployment hoàn tất.


## Kết quả deploy mới nhất

Portal đã deploy sau khi nối các liên kết: https://85333e8a.vndoc-teacher-support.pages.dev. Run thành công: https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47040945780.


English 9 Vocabulary Quest cũng đã được thêm vào portal, URL: https://vndoc-english9.vndoc-reports-094bdb.workers.dev/. Commit `0b9a8b2e5a9f5b28a01c101a1c40a2b70afcc37c`; kiểm tra run `47041165557` để xác nhận deploy mới nhất.


Bản mới nhất có English 9 Vocabulary Quest đã deploy thành công tại https://6a4150f6.vndoc-teacher-support.pages.dev; Actions run: https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47041165557.
