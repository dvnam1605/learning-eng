#!/bin/sh
# Tạo index.html (bản chạy trên GitHub Pages) từ tu-trong-cau.html.
# tu-trong-cau.html là bản gốc duy nhất: sửa nội dung ở đó rồi chạy:  sh build.sh
set -e
cd "$(dirname "$0")"

SRC=tu-trong-cau.html
# Dòng <style> đầu tiên: mọi thứ phía trên (title, font) đưa vào <head>.
n=$(grep -n -m1 '^<style>' "$SRC" | cut -d: -f1)

{
cat <<'EOF'
<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="Học từ vựng và ngữ pháp tiếng Anh qua câu thật, hướng TOEIC: thẻ ghi nhớ, trắc nghiệm Part 5, ghép câu, nghe chép, hỏi đáp Part 2.">
<meta name="theme-color" content="#5A3BC6">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Từ Trong Câu">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%235A3BC6'/%3E%3Ctext x='32' y='43' font-family='Georgia,serif' font-style='italic' font-size='30' text-anchor='middle' fill='white'%3EAa%3C/text%3E%3C/svg%3E">
<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px/1.5 system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
EOF
head -n $((n - 1)) "$SRC"
printf '</head>\n<body>\n'
tail -n +"$n" "$SRC"
printf '\n</body>\n</html>\n'
} > index.html

echo "Đã tạo index.html từ $SRC"
