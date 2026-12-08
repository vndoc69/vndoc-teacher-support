# Nhật ký cổng hỗ trợ giáo viên VnDoc

- 03/12/2026: Tạo preview tổng quan; bổ sung tìm kiếm và bộ lọc nhóm, môn, lớp 1–12. Tạo thiết kế Canva chỉnh sửa được.
- 03/12/2026: Kiểm tra GitHub connector: chưa có repo riêng cho cổng giáo viên và connector không có thao tác tạo repository. Workspace không có `gh`, Wrangler CLI hoặc credentials Cloudflare.
- 03/12/2026: Tạo `.github/workflows/pages-deployment.yml` cho GitHub Actions → Cloudflare Pages. Workflow chuẩn bị static `dist/`, tự tạo Pages project qua API khi chưa tồn tại, deploy bằng Wrangler Action v4 và ghi URL vào Actions summary.
- 03/12/2026: Thêm `README.md`, `DEPLOYMENT.md`; cập nhật hướng dẫn duy trì project-state để đồng bộ CURRENT/JOURNAL/HANDOFF sau cả kết quả thành công lẫn thất bại.
- 03/12/2026: Chưa push/chạy workflow vì chưa có repo riêng và chưa cấu hình hai GitHub Actions secrets Cloudflare. Ghi nhận blocker, chưa tuyên bố đã deploy.
- 03/12/2026: Thử mở GitHub trong trình duyệt tích hợp để tạo repository theo yêu cầu; trang không mở được và không có tab nào được tạo. Không có thay đổi bên ngoài. Hiện không có API GitHub tạo repo hoặc thông tin xác thực cục bộ để dùng phương án khác.
- 03/12/2026: Thử lưu `BAN_GIAO_CHAT_MOI.md` vào Library qua writer được cung cấp; thao tác không hoàn tất. Theo quy trình an toàn, không thử ghi lại lần nữa; giữ bản Markdown trong thư mục dự án để tải/mở.

## 2026-12-03 — Chuẩn bị triển khai tự động

- Hoàn tất cấu hình workflow GitHub Actions → Cloudflare Pages và tài liệu thiết lập.
- Tạo commit cục bộ `d07ccda` trên nhánh `main`; working tree đã được commit.
- Tạo Site Work owner-only và lưu project ID trong `.openai/hosting.json`.
- Chưa thể tạo repo/push hoặc chạy deployment: GitHub connector không cung cấp thao tác tạo repository, trình duyệt tích hợp timeout; chưa có GitHub Actions secrets Cloudflare được xác minh.
- Cập nhật `CURRENT.md` và `HANDOFF.md` theo trạng thái thực tế; không ghi nhận publish thành công.
- 03/12/2026: Đã đẩy nguồn lên repo `vndoc69/vndoc-teacher-support` nhánh `main`. Hai run đầu báo YAML sai cú pháp dòng 82; đã đổi lệnh ghi URL thành block scalar và cập nhật workflow ở commit `ef21cbfb5ca174a4e7f274c433f16b41fb7c9b20`.
- 03/12/2026: Workflow run `47038196029` đã checkout và chuẩn bị `dist/` thành công; bước Cloudflare API trả `Authentication error`, nên deploy bị skip. Log chỉ hiển thị secrets dạng masked; chưa thể xác nhận token/account ID. Cần người dùng thay/kiểm tra token và đối chiếu account ID rồi chạy lại.

- 03/12/2026: Người dùng cập nhật Cloudflare secret; chạy lại failed job trong workflow `47038196029`. Lần chạy thứ hai thành công toàn bộ: tạo/kiểm tra Pages project, upload 1 file tĩnh và deploy hoàn tất. URL preview: https://494596f7.vndoc-teacher-support.pages.dev. Bằng chứng: https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47038196029; không đọc/ghi secrets.

- 03/12/2026: Kết nối thẻ giao diện tới các sản phẩm đã có URL xác minh: đề thi/ôn thi, cổng game, English Tank, Trường Làng và trang luyện viết. Công cụ Toán vẫn hiển thị trong danh mục nhưng có nhãn chưa có link công khai. Commit `0974c19df6a06848cca83f3bd490d0c8a341d5a6` đã đẩy lên `main`, kích hoạt Cloudflare Pages deploy; chờ kết quả Actions.

- 03/12/2026: GitHub Actions run `47040945780` thành công sau commit giao diện `0974c19df6a06848cca83f3bd490d0c8a341d5a6`; Wrangler xác nhận Cloudflare Pages deployment complete. Preview mới: https://85333e8a.vndoc-teacher-support.pages.dev.

- 03/12/2026: Thêm English 9 Vocabulary Quest vào danh mục với URL đang chạy xác minh từ README dự án. Commit `0b9a8b2e5a9f5b28a01c101a1c40a2b70afcc37c`; workflow run `47041165557` đang chạy.

- 03/12/2026: Run `47041165557` thành công; Cloudflare xác nhận deployment complete cho commit `0b9a8b2e5a9f5b28a01c101a1c40a2b70afcc37c`. URL mới: https://6a4150f6.vndoc-teacher-support.pages.dev.

- 03/12/2026 · Audit toàn cổng. Phép đọc Python bị 403. Chrome mở được 12 trang đích đúng sản phẩm. Đã ghép 15 lối vào, sửa Nét chữ và hai công cụ Toán, bổ sung hoạt động lớp học, phân lớp lại Soạn đề. QA năm chiều rộng đạt. Kiểm tra trên cổng công khai sau deploy đạt ở 390px. Commit 82e44eee8bdbafa4323d8fbd9b9d04b4de7d981c, https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47046589782, bản https://d14a28ea.vndoc-teacher-support.pages.dev.

- Đối chiếu 12 repo, 4 Pages, 14 Worker. Lượt kiểm kê Pages đầu bị lỗi kích thước trang, đã sửa và đọc đủ. Bản đầu deploy xong nhưng trang chính còn hiện 15 mục khi kiểm tra. Chỉ định nhánh production và đợi phiên bản mới trước khi xác minh. Đã phát hành 16 mục, gồm hai Worker batde và toan-tu-duy và giữ lối vào dữ liệu batde cũ. https://github.com/vndoc69/vndoc-teacher-support/actions/runs/47159142973. https://afdeec50.vndoc-teacher-support.pages.dev.

## Brand Shell rollout 05/12/2026
Đã thay chrome cũ bằng Brand Shell chung, đổi toàn bộ link chính sang subdomain `vndoc.edu.vn`, bỏ Trường Làng và giảm danh mục còn 15 mục. Commit cuối `4c4bd2c85fd20a1a3c4febbb5c15bf1b0fb8ad91`; Actions `47461246546` PASS; live QA `iteachers.vndoc.edu.vn` PASS. Rollback về `f7643e6` nếu cần.


- 08/12/2026: Thêm `khoa-hoc-mo-phong/index.html` và workflow `.github/workflows/khoa-hoc-mo-phong-deploy.yml` vào `vndoc69/vndoc-teacher-support` bằng GitHub API. Hai commit tạo file là `66b9f803192f1deeb230000a94c53c166d060416` và `21cc1afd68347d229b312f3fc09c8121e73535d3`.
- 08/12/2026: Workflow [48037692134](https://github.com/vndoc69/vndoc-teacher-support/actions/runs/48037692134) PASS. Bước kiểm tra secrets, tạo Pages project và deploy Wrangler đều thành công. Cloudflare trả URL `https://vndoc-khoa-hoc-mo-phong.pages.dev` và deployment `https://37720e0d.vndoc-khoa-hoc-mo-phong.pages.dev`.
- 08/12/2026: Không ghi token hoặc account secret vào repo. Microsite hiện là bản thử nghiệm học liệu, chưa phải bộ bài đã thẩm định toàn bộ chương trình.

- 08/12/2026: HTTP probe không phân giải được `pages.dev` trong môi trường hiện tại. Giữ PASS cho GitHub Actions và Cloudflare API, chờ browser smoke check để xác nhận truy cập trực tiếp.
