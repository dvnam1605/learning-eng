# learning-eng

**Từ Trong Câu**: trang tự học từ vựng và ngữ pháp tiếng Anh qua câu thật, hướng TOEIC (550 → 700+).

Mở trang: **https://dvnam1605.github.io/learning-eng/**

## Có gì trong trang

| Phần | Nội dung |
|---|---|
| Thẻ ghi nhớ | 160 từ / cụm từ, mỗi thẻ là một câu thật. Gõ từ còn thiếu vào chỗ trống, lật thẻ xem nghĩa, cụm hay đi cùng, lưu ý. Thẻ được hẹn ôn lại theo mức độ nhớ. |
| Trắc nghiệm | 78 câu ngữ pháp kiểu Part 5 cùng câu hỏi từ vựng. Tự gõ hoặc chọn A–B–C–D, có giải thích bằng tiếng Việt. |
| Ghép câu | Xếp từ thành câu đúng trật tự. |
| Nghe chép | Nghe câu rồi gõ lại; đánh dấu những từ chưa nghe ra. |
| Hỏi – Đáp | Kiểu Part 2: nghe câu hỏi, chọn câu đáp hợp lý. |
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
