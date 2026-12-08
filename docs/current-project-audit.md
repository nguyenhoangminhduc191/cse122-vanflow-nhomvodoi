# Kiểm kê hiện trạng dự án VănFlow

Cập nhật: 08/12/2026 · dùng để đối chiếu trước mỗi mốc nộp bài.

## 1. Kho mã nguồn và nhánh

| Hạng mục | Hiện trạng |
| --- | --- |
| Repo public `cse122-vanflow-nhomvodoi` | Hoàn thành |
| Nhánh `main`, `dev`, `feature/milestone-1` | Hoàn thành |
| Nhánh `gh-pages` (phục vụ GitHub Pages) | Chuẩn bị xong bộ file, chờ upload |
| Cộng tác viên | SV2 đã nhận lời mời; SV3 chưa xác nhận |

## 2. Tài liệu (docs/)

| File | Hiện trạng |
| --- | --- |
| project-proposal.md | Hoàn thành, đã commit |
| screen-list.md | Hoàn thành, đã commit; còn ô "Chưa phân công" chờ nhóm chốt |
| team-assignment.md | SV1, SV2 đã xác nhận; SV3 "Chờ xác nhận" |
| current-project-audit.md | File này |

## 3. Thiết kế (design/)

| Hạng mục | Hiện trạng |
| --- | --- |
| Mockup Canva 6 màn (5 desktop + 1 mobile) | Hoàn thành, ảnh xuất ở design/screens/ |
| design-system.svg | Hoàn thành |
| ui-design/: ui-student, ui-shared-01, ui-teacher-admin | Hoàn thành |
| wireframe/: wireframe-student, wireframe-shared, wireframe-teacher-admin | Hoàn thành |
| sitemap.svg, user-flow.svg | Hoàn thành |
| canva-link.txt | Có link sửa; link xem công khai chờ chủ repo bật chia sẻ |

## 4. Demo tương tác (demo/)

| Hạng mục | Hiện trạng |
| --- | --- |
| Đăng nhập 3 vai trò + chọn nhanh | Hoàn thành, đã kiểm tra trong trình duyệt |
| Học sinh: lớp + giáo viên phụ trách, bài tập cần làm, hạn nộp, bảng điểm, thư viện | Hoàn thành |
| Giáo viên: sửa bảng điểm, giao bài có hạn, chấm bài, quản lý lớp | Hoàn thành |
| Quản trị: người dùng, cấu hình web trực tiếp, khôi phục dữ liệu | Hoàn thành |
| Trắc nghiệm tự chấm, toast hoàn tác, responsive mobile | Hoàn thành |
| Dữ liệu | Mẫu, lưu localStorage từng trình duyệt; chưa có backend thật |

## 5. Khoảng hở so với screen-list.md (dành cho mốc sau)

- Nhánh Guest (trang chủ khách, xem trước tác phẩm, đăng ký) chưa dựng.
- Các màn quên mật khẩu, hồ sơ cá nhân, thông báo, 403/404 chưa dựng.
- Chưa nối JSON Server / API thật như proposal nêu; demo hiện dùng dữ liệu cục bộ.
- Video giải thích phần việc của từng thành viên: chưa quay.

## 6. Việc cần người thật làm (không tự động hoá được)

1. Upload bộ `repo-full/` lên nhánh chính và bộ `pages-upload/` lên `gh-pages`, bật GitHub Pages.
2. SV3 xác nhận vai trò trước khi sửa các ô "Chờ xác nhận".
3. Chủ repo bật chia sẻ Canva chế độ Viewer và dán link vào README.
4. Cập nhật bảng công việc và nộp báo cáo trên LMS của môn.