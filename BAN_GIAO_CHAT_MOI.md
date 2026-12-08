# Góc giáo viên VnDoc

Cổng chính https://vndoc-teacher-support.pages.dev/
Bản phát hành đã nghiệm thu https://afdeec50.vndoc-teacher-support.pages.dev
Mã phát hành `13fa5f3fd137a281a13a221053b7cc068facfa8a` trên main. [GitHub Actions](https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47159142973).

16 lối vào. Đối chiếu 12 repo GitHub, 4 dự án Cloudflare Pages và 14 Worker trong phạm vi quyền hiện có. Đã thêm Toán tư duy thông minh cho lớp 2–5 và nối Bịt mắt bắt dê tới Worker. Tìm được bằng mã batde hoặc toan-tu-duy. Với dữ liệu Bịt mắt bắt dê đã lưu tại cổng, thẻ tự mở bản tương thích cùng địa chỉ lưu trữ.

Chrome đã kiểm tra ở năm chiều rộng 320–1440px, sau đó mở lại địa chỉ công khai ở 390px, tìm hai thẻ, mở đúng trò và bắt đầu phiên 10 câu của Toán tư duy lớp 5. [Danh mục và đối chiếu](https://github.com/vndoc69/vndoc-teacher-support/blob/main/AUDIT.md).

## Bàn giao

Repo `vndoc69/vndoc-teacher-support`, nhánh main. Đọc AUDIT.md, project-state/CURRENT.md và HUONG_DAN_DU_AN.md. Chỉnh danh mục trong index.html, bộ lọc ở assets/portal.js. Push mã lên main sẽ kiểm tra Chrome và triển khai Cloudflare Pages. Khi thêm hoạt động, tra repo lẫn tên miền thực tế, kiểm tra từ khóa và lớp, cập nhật kiểm tra trình duyệt và ba hồ sơ project-state. Mốc còn mở của EduGames là đường dẫn riêng cho từng trò trong bộ chọn ba trò.


## Bàn giao microsite mô phỏng Khoa học — PASS

Đã phát hành thành công từ GitHub sang Cloudflare Pages.

- Repo: https://github.com/vndoc69/vndoc-teacher-support
- URL miễn phí: https://vndoc-khoa-hoc-mo-phong.pages.dev
- Deployment: https://37720e0d.vndoc-khoa-hoc-mo-phong.pages.dev
- Actions: https://github.com/vndoc69/vndoc-teacher-support/actions/runs/48037692134
- Commit: `21cc1afd68347d229b312f3fc09c8121e73535d3`

Tệp chính là `khoa-hoc-mo-phong/index.html`. Workflow `khoa-hoc-mo-phong-deploy.yml` tự tạo Pages project nếu thiếu rồi deploy thư mục này. Đọc ba tệp trong `project-state/` trước khi tiếp tục.


Lưu ý xác minh: Actions và Cloudflare API đã PASS. Cần mở URL từ trình duyệt người dùng để hoàn tất smoke check trực tiếp.
