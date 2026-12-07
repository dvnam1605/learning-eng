# learning-eng

**Từ Trong Câu**: trang tự học từ vựng và ngữ pháp tiếng Anh qua câu thật, hướng TOEIC (550 → 900).

Mở trang: **https://dvnam1605.github.io/learning-eng/**

## Có gì trong trang

| Phần | Nội dung |
|---|---|
| Thẻ ghi nhớ | 297 thẻ: từ TOEIC (có 68 từ Nâng cao 800+) và bộ thẻ đời sống (du lịch, ăn uống, sức khỏe, công nghệ, cảm xúc, thành ngữ, mẫu câu giao tiếp). Ba kiểu thẻ: Nhớ từ, Nghe & gõ, Hiểu nghĩa. Chọn 10–30 từ mới mỗi ngày. |
| Trắc nghiệm | 98 câu ngữ pháp kiểu Part 5 cùng câu hỏi từ vựng, lọc theo chủ đề hoặc bộ thẻ. Có chế độ Thi thử Part 5 (30 câu / 10 phút). |
| Đọc hiểu | 11 bài Part 7 (email, thông báo, tin nhắn, bài báo, bài kép), có đồng hồ và tô vàng câu chứa đáp án. |
| Nghe hiểu | Part 2 (30 câu) và Part 3–4 (12 bài hội thoại, bài nói, mỗi người một giọng). |
| Trò chơi | Ghép cặp từ – nghĩa có tính giờ, Xếp chữ thành từ. |
| Tiến độ | Điểm yếu theo chủ đề, hoạt động 30 ngày, lịch sử thi thử, sao lưu / khôi phục tiến độ. |
| Lộ trình 900 | Lộ trình 550 → 900, 8 nguyên tắc nhớ lâu, chiến thuật từng Part và danh sách việc mỗi ngày. |
| Ghép câu | Xếp từ thành câu đúng trật tự. |
| Nghe chép | Nghe câu rồi gõ lại; đánh dấu những từ chưa nghe ra. |
| Đặt câu | Tự viết câu với từ đang học (AI chấm câu chỉ chạy trên bản claude.ai). |
| Kho từ | Tra cứu, thêm từ của riêng bạn. |
| Giọng đọc | Chọn giọng Mỹ / Anh / Úc / Canada có trên máy, chỉnh tốc độ, đổi giọng ngẫu nhiên mỗi câu. |

Tiến độ học được lưu trong trình duyệt của từng máy (điện thoại và máy tính lưu riêng).

## Cập nhật nội dung

1. Sửa `tu-trong-cau.html`. Dữ liệu nằm ở đầu phần `<script>`: `VOCAB` (từ vựng), `GRAMMAR` (ngữ pháp), `ORDER` (ghép câu), `PART2` (hỏi đáp), `READING` (Part 7), `TALKS` (Part 3–4), `VOCAB_EXTRA` (bộ thẻ đời sống).
2. Chạy `sh build.sh` để tạo lại `index.html`.
3. Commit và push lên nhánh `main`. GitHub Pages tự cập nhật sau khoảng 1 phút.

Logo và biểu tượng (thư mục `icons/`) được tạo bằng `node make-icons.js`.

Cách nhanh nhất: mở Claude Code, nhờ *"clone repo dvnam1605/learning-eng, thêm 30 từ TOEIC về chủ đề X rồi deploy lại"*.
