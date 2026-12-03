# Cổng hỗ trợ giáo viên VnDoc

Cập nhật: 03/12/2026

## Trạng thái

- Preview và mã nguồn đã được đẩy lên repo công khai [vndoc69/vndoc-teacher-support](https://github.com/vndoc69/vndoc-teacher-support), nhánh `main`.
- Thiết kế Canva chỉnh sửa: https://www.canva.com/d/HI17gwsE2FjOqwL
- GitHub Actions workflow `.github/workflows/pages-deployment.yml` đã nhận commit `ef21cbfb5ca174a4e7f274c433f16b41fb7c9b20`; lỗi YAML ban đầu đã được sửa.
- Run `47038196029`: checkout và chuẩn bị `dist/` thành công; gọi Cloudflare API thất bại với `Authentication error` ở bước kiểm tra/tạo Pages project. Deploy bị skip; chưa có Pages URL.
- Log xác nhận cả hai secret đều được truyền dưới dạng masked/non-empty; giá trị không đọc được. Cần thay/kiểm tra `CLOUDFLARE_API_TOKEN` và đối chiếu account ID với cùng tài khoản Cloudflare.

## Bước tiếp theo

1. Trong GitHub repo Settings → Secrets and variables → Actions, cập nhật `CLOUDFLARE_API_TOKEN` bằng token value mới, có quyền Account → Cloudflare Pages → Edit và áp dụng cho đúng account.
2. Xác nhận `CLOUDFLARE_ACCOUNT_ID` là Account ID của chính account được chọn trong token.
3. Re-run run `47038196029` hoặc nhắn để em chạy lại sau khi secret được sửa.
4. Khi workflow xanh, xác minh URL Pages và cập nhật trạng thái.

## Bằng chứng

- Repo: https://github.com/vndoc69/vndoc-teacher-support
- Workflow run: https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47038196029
- Không có token/Account ID nào được đọc hoặc ghi vào mã nguồn.
