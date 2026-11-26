# learning-eng

**Từ Trong Câu**: trang tự học từ vựng và ngữ pháp tiếng Anh qua câu thật, hướng TOEIC (550 → 900).

Mở trang: **https://dvnam1605.github.io/learning-eng/**

## Có gì trong trang

| Phần | Nội dung |
|---|---|
| Thẻ ghi nhớ | 228 từ / cụm từ (68 từ nhóm Nâng cao 800+), mỗi thẻ là một câu thật. Ba kiểu thẻ: Nhớ từ (gõ chỗ trống), Nghe & gõ, Hiểu nghĩa. Thẻ được hẹn ôn lại theo mức độ nhớ; chọn 10–30 từ mới mỗi ngày. |
| Trắc nghiệm | 98 câu ngữ pháp kiểu Part 5 (có nhóm Câu khó 800+) cùng câu hỏi từ vựng. Tự gõ hoặc chọn A–B–C–D, có giải thích bằng tiếng Việt. |
| Lộ trình 900 | Lộ trình 550 → 900, 8 nguyên tắc nhớ lâu, chiến thuật từng Part và danh sách việc mỗi ngày. |
| Ghép câu | Xếp từ thành câu đúng trật tự. |
| Nghe chép | Nghe câu rồi gõ lại; đánh dấu những từ chưa nghe ra. |
| Hỏi – Đáp | 30 câu kiểu Part 2, có dạng trả lời gián tiếp của mức 800+. |
| Đặt câu | Tự viết câu với từ đang học (AI chấm câu chỉ chạy trên bản claude.ai). |
| Kho từ | Tra cứu, thêm từ của riêng bạn. |
| Giọng đọc | Chọn giọng Mỹ / Anh / Úc / Canada có trên máy, chỉnh tốc độ, đổi giọng ngẫu nhiên mỗi câu. |

Tiến độ học được lưu trong trình duyệt của từng máy (điện thoại và máy tính lưu riêng).

## Cập nhật nội dung

1. Sửa `tu-trong-cau.html`. Dữ liệu nằm ở đầu phần `<script>`: `VOCAB` (từ vựng), `GRAMMAR` (ngữ pháp), `ORDER` (ghép câu), `PART2` (hỏi đáp).
2. Chạy `sh build.sh` để tạo lại `index.html`.
3. Commit và push lên nhánh `main`. GitHub Pages tự cập nhật sau khoảng 1 phút.

Logo và biểu tượng (thư mục `icons/`) được tạo bằng `node make-icons.js`.

Cách nhanh nhất: mở Claude Code, nhờ *"clone repo dvnam1605/learning-eng, thêm 30 từ TOEIC về chủ đề X rồi deploy lại"*.
