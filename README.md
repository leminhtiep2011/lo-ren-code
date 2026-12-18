# 🔥 Lò Rèn Code

Nền tảng học lập trình **từ số 0 đến sản phẩm thật** — website tĩnh, không cần backend, deploy miễn phí trong 2 phút.

## Có gì bên trong

| Phần | Nội dung |
|---|---|
| **Lộ trình 52 tuần** | 9 giai đoạn: Khởi động → Python → HTML/CSS → JavaScript → C → SQL + Git → Thuật toán → Chuyên ngành (Frontend / Backend / Data-AI / Hệ thống / Mobile / Bảo mật) → Capstone & sự nghiệp |
| **38 bài học tương tác** | Mỗi bài theo PRIMM: *dự đoán* → *đọc hiểu* → *thực hành có chấm tự động* → *kiểm tra nhanh* → *đào sâu* |
| **Chạy code thật trong trình duyệt** | Python (Pyodide/WebAssembly), JavaScript (Web Worker), HTML/CSS (iframe), SQL (SQLite WebAssembly), C (biên dịch GCC qua API Wandbox) |
| **Ôn tập ngắt quãng** | 77 thẻ ghi nhớ, lịch ôn theo hộp Leitner (1-2-4-8-16-32 ngày) |
| **Thang 25 dự án** | 6 bậc, mỗi dự án có MVP bắt buộc + thử thách mở rộng + nguồn tham khảo |
| **Thư viện 124 nguồn học** | devdocs.io, freeCodeCamp, MDN, CS50, The Odin Project, javascript.info, Full Stack Open, VNOI Wiki, F8… có lọc theo ngôn ngữ, loại, trình độ, chi phí, tiếng Việt |
| **Sân chơi** | Viết & chạy tự do cả 5 ngôn ngữ, có stdin |
| **Gamification** | XP, cấp độ, chuỗi ngày học, 12 huy hiệu, xuất/nhập tiến độ |

Tiến độ người học lưu trong `localStorage` của trình duyệt (không cần tài khoản, không thu thập dữ liệu).

## Chạy thử trên máy

```bash
cd lo-ren-code
python -m http.server 8000
# mở http://localhost:8000
```
(Cần chạy qua server vì Web Worker không hoạt động khi mở file trực tiếp bằng `file://`.)

## Deploy

Toàn bộ là file tĩnh — chọn một trong các cách:

- **GitHub Pages:** đẩy thư mục lên một repo → Settings → Pages → Branch `main` / thư mục gốc.
- **Netlify:** kéo-thả thư mục `lo-ren-code` vào https://app.netlify.com/drop
- **Vercel:** `npx vercel` trong thư mục, Framework = *Other*, không có build command.
- **Cloudflare Pages:** Create project → Upload assets.

Không có bước build. Không có biến môi trường.

## Dịch vụ bên ngoài mà trang sử dụng

| Dịch vụ | Dùng cho | Ghi chú |
|---|---|---|
| cdn.jsdelivr.net (Pyodide 0.26.4) | Chạy Python | Tải ~10 MB lần đầu, sau đó trình duyệt cache |
| cdnjs.cloudflare.com (sql.js 1.10.3) | Chạy SQL | ~1 MB |
| wandbox.org API | Biên dịch C | Dịch vụ miễn phí của cộng đồng, có giới hạn tần suất (HTTP 429 nếu gửi quá dồn dập). Nếu site có lượng truy cập lớn, cân nhắc tự host [Judge0](https://github.com/judge0/judge0) và đổi hàm `c()` trong `assets/js/runners.js` |
| Google Fonts | Phông Be Vietnam Pro + JetBrains Mono | Có thể bỏ, trang tự dùng phông hệ thống |

## Cấu trúc thư mục

```
index.html
assets/css/style.css
assets/js/
  ui.js              lưu trữ, markdown mini, tô màu cú pháp, editor
  runners.js         trình chạy Python / JS / HTML / SQL / C
  app.js             router + các trang
  data/
    curriculum.js    lộ trình 9 giai đoạn, phương pháp, lý do chọn ngôn ngữ
    resources.js     thư viện nguồn học
    projects.js      thang dự án
    lessons-*.js     bài học (start, python, web, js, c, sql-git)
```

## Thêm bài học mới

Thêm một object vào `LESSONS.push(...)` trong file `lessons-*.js` tương ứng, rồi thêm `id` vào mảng `lessons` của giai đoạn trong `curriculum.js`:

```js
{
  id: 'py-11', track: 'python', title: '…', minutes: 20, xp: 60,
  goals: ['…'],
  predict: { lang: 'python', code: C`…`, q: '…', options: ['…'], answer: 0, explain: '…' },
  body: ['đoạn văn có `code` và **đậm**', { h: 'Tiêu đề' }, { code: C`…`, lang: 'python' }, { tip: '…' }, { warn: '…' }, { ul: [] }, { table: [[]] }],
  exercise: {
    lang: 'python',            // python | javascript | html | c | sql
    prompt: '…', starter: C`…`, solution: C`…`, hints: ['…'],
    tests: C`assert …`,        // python: biến _out (output), _src (code) | javascript: check(cond, msg), output()
    // html: check: (doc, win) => [[điều_kiện, 'thông báo'], …]
    // c:    expect: 'output mong đợi'
    // sql:  setup: SQL_SCHOOL, ordered: true, verify: 'SELECT …'
  },
  quiz: [{ q: '…', options: ['…'], a: 0, explain: '…' }],
  cards: [['mặt trước', 'mặt sau']],
  resources: ['id-trong-resources.js']
}
```

Viết code trong `` C`...` `` để giữ nguyên `\n`; trong code JavaScript dùng `` \` `` và `\${` cho template literal.

## Kiểm thử đã thực hiện

- Lời giải mẫu của cả 32 bài tập đều được bộ chấm chấp nhận; code khởi đầu đều bị đánh trượt.
- Mọi `id` tham chiếu tới nguồn học / bài học đều tồn tại.
- 124 liên kết nguồn học đã được kiểm tra (một vài trang chặn bot nhưng mở bình thường trên trình duyệt).
- Không tràn ngang ở độ rộng 375px (điện thoại).
