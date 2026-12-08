# Góc giáo viên VnDoc

Cổng chính https://vndoc-teacher-support.pages.dev/
Bản phát hành đã nghiệm thu https://afdeec50.vndoc-teacher-support.pages.dev
Mã phát hành `13fa5f3fd137a281a13a221053b7cc068facfa8a` trên main. [GitHub Actions](https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47159142973).

16 lối vào. Đối chiếu 12 repo GitHub, 4 dự án Cloudflare Pages và 14 Worker trong phạm vi quyền hiện có. Đã thêm Toán tư duy thông minh cho lớp 2–5 và nối Bịt mắt bắt dê tới Worker. Tìm được bằng mã batde hoặc toan-tu-duy. Với dữ liệu Bịt mắt bắt dê đã lưu tại cổng, thẻ tự mở bản tương thích cùng địa chỉ lưu trữ.

Chrome đã kiểm tra ở năm chiều rộng 320–1440px, sau đó mở lại địa chỉ công khai ở 390px, tìm hai thẻ, mở đúng trò và bắt đầu phiên 10 câu của Toán tư duy lớp 5. [Danh mục và đối chiếu](https://github.com/vndoc69/vndoc-teacher-support/blob/main/AUDIT.md).

## Brand Shell rollout 05/12/2026
Đã thay chrome cũ bằng Brand Shell chung, đổi toàn bộ link chính sang subdomain `vndoc.edu.vn`, bỏ Trường Làng và giảm danh mục còn 15 mục. Commit cuối `4c4bd2c85fd20a1a3c4febbb5c15bf1b0fb8ad91`; Actions `47461246546` PASS; live QA `iteachers.vndoc.edu.vn` PASS. Rollback về `f7643e6` nếu cần.


### Microsite mô phỏng Khoa học — PASS (08/12/2026)

- Microsite `khoa-hoc-mo-phong/index.html` đã được ghi vào repo trên nhánh `main`.
- GitHub Actions run [48037692134](https://github.com/vndoc69/vndoc-teacher-support/actions/runs/48037692134) kết thúc `success`.
- Cloudflare Pages project `vndoc-khoa-hoc-mo-phong` đã được tạo tự động.
- URL production: https://vndoc-khoa-hoc-mo-phong.pages.dev
- Deployment cụ thể: https://37720e0d.vndoc-khoa-hoc-mo-phong.pages.dev
- Commit triển khai: `21cc1afd68347d229b312f3fc09c8121e73535d3`.
- Việc tiếp theo: giáo viên rà soát nội dung ba mô phỏng trên máy tính và điện thoại trước khi mở rộng thêm bài.


- Ghi chú xác minh URL: Cloudflare API báo deployment `37720e0d` success. HTTP smoke check từ môi trường hiện tại không phân giải được `pages.dev`, vì vậy cần mở URL bằng trình duyệt người dùng để hoàn tất kiểm tra trực tiếp.
