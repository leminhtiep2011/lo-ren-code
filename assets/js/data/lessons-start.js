/* ============================================================
   BÀI HỌC — cấu trúc mỗi bài (theo PRIMM + truy xuất chủ động):
   goals → body (đọc hiểu + ví dụ mẫu) → predict (đoán kết quả)
   → exercise (tự làm, chấm tự động) → quiz → cards (thẻ ôn tập)
   ------------------------------------------------------------
   C`...` : viết code nguyên văn (giữ \n). Trong code JS dùng \` và $\{
   ============================================================ */
window.C = (s, ...v) => String.raw(s, ...v).replace(/\\`/g, '`').replace(/\$\\\{|\\\$\{/g, '${').replace(/^\n/, '');
window.LESSONS = window.LESSONS || [];

LESSONS.push(
{
  id: 'start-01', track: 'start', title: 'Học cách học lập trình', minutes: 10, xp: 30,
  goals: ['Hiểu vì sao người mới hay bỏ cuộc và cách tránh', 'Nắm quy trình học của Lò Rèn Code', 'Lập kế hoạch học cho riêng bạn'],
  body: [
    'Lập trình không phải là thuộc lòng cú pháp. Nó là kỹ năng **giải quyết vấn đề** bằng cách chia nhỏ bài toán thành các bước mà máy tính làm theo được. Giống như học bơi, bạn không thể giỏi bằng cách chỉ đọc sách về bơi.',
    { h: 'Ba cái bẫy kinh điển' },
    { ul: [
      '**Bẫy xem hướng dẫn (tutorial hell):** xem video thấy hiểu hết, tự làm thì trống rỗng. Cách thoát: mỗi 15 phút xem phải đi kèm 30 phút tự gõ.',
      '**Bẫy nhảy ngôn ngữ:** hôm nay Python, mai Rust, tuần sau Go. Nền tảng tư duy giống nhau — hãy đi sâu một ngôn ngữ trước.',
      '**Bẫy cầu toàn:** chờ “hiểu hết” rồi mới làm dự án. Không ai hiểu hết. Làm dự án chính là cách để hiểu.'
    ]},
    { h: 'Vòng lặp học của mỗi bài' },
    { table: [['Bước', 'Bạn làm gì', 'Vì sao hiệu quả'],
      ['1. Dự đoán', 'Đọc code, đoán kết quả', 'Kích hoạt tư duy, lộ ra hiểu lầm'],
      ['2. Đọc hiểu', 'Đọc giải thích + ví dụ mẫu', 'Ví dụ mẫu (worked example) giảm tải nhận thức'],
      ['3. Thực hành', 'Tự viết code, chấm tự động', 'Học bằng làm + phản hồi tức thì'],
      ['4. Kiểm tra', 'Trả lời câu hỏi', 'Truy xuất chủ động giúp nhớ lâu'],
      ['5. Ôn tập', 'Thẻ ghi nhớ theo lịch', 'Lặp lại ngắt quãng chống quên'],
      ['6. Dự án', 'Xây sản phẩm thật', 'Kết nối mọi thứ lại với nhau']] },
    { tip: 'Mẹo vàng: học **mỗi ngày một chút**. 45 phút × 7 ngày đánh bại 6 tiếng dồn vào Chủ nhật, vì não củng cố trí nhớ khi bạn NGỦ.' },
    'Và hãy nhớ: cảm giác bối rối là **bình thường** — đó là cảm giác của não đang mọc ra kết nối mới. Mọi lập trình viên giỏi đều đã từng nhìn chằm chằm vào lỗi hàng giờ.'
  ],
  quiz: [
    { q: 'Bạn xem xong một video 2 tiếng về Python và thấy “hiểu hết”. Bước tiếp theo tốt nhất là gì?', options: ['Xem tiếp video phần 2', 'Đóng video, tự viết lại một chương trình tương tự mà không nhìn', 'Chuyển sang học JavaScript', 'Đọc lại ghi chú'], a: 1, explain: 'Cảm giác “hiểu” khi xem là ảo giác trôi chảy (fluency illusion). Chỉ khi tự làm lại bạn mới biết mình thật sự hiểu gì.' },
    { q: 'Lịch học nào hiệu quả hơn?', options: ['7 tiếng vào Chủ nhật', '1 tiếng mỗi ngày'], a: 1, explain: 'Học phân tán (spacing) + giấc ngủ giữa các buổi giúp củng cố trí nhớ tốt hơn hẳn học dồn.' },
    { q: 'Kẹt một bài 5 phút, bạn nên làm gì?', options: ['Xem lời giải ngay', 'Cố thêm, thử in ra giá trị biến, đọc lại đề', 'Bỏ bài'], a: 1, explain: 'Sự vật lộn vừa đủ (productive struggle) là nơi học xảy ra. Quy tắc 20 phút: kẹt quá 20 phút mới xem gợi ý.' }
  ],
  cards: [['Quy tắc 20 phút là gì?', 'Kẹt dưới 20 phút: tự vật lộn tiếp. Quá 20 phút: xem gợi ý / hỏi người khác.'], ['PRIMM là gì?', 'Predict → Run → Investigate → Modify → Make: đoán, chạy, tìm hiểu, sửa, tự làm.']],
  resources: ['learnhowtolearn', 'missing']
},
{
  id: 'start-02', track: 'start', title: 'Máy tính chạy code như thế nào?', minutes: 12, xp: 30,
  goals: ['Phân biệt mã nguồn, trình biên dịch, trình thông dịch', 'Biết terminal là gì và vài lệnh cơ bản', 'Cài đặt môi trường lập trình'],
  body: [
    'CPU chỉ hiểu **mã máy** — những dãy số 0 và 1. Con người viết **mã nguồn** bằng ngôn ngữ dễ đọc như Python hay C. Cần một “phiên dịch viên” để chuyển mã nguồn thành thứ CPU chạy được.',
    { table: [['', 'Trình biên dịch (Compiler)', 'Trình thông dịch (Interpreter)'],
      ['Cách làm', 'Dịch TOÀN BỘ chương trình ra file chạy được, rồi mới chạy', 'Đọc và chạy từng dòng một'],
      ['Ví dụ', 'C, C++, Rust, Go', 'Python, JavaScript (thực tế dùng JIT)'],
      ['Ưu điểm', 'Chạy rất nhanh, bắt nhiều lỗi sớm', 'Thử nghiệm nhanh, linh hoạt'],
      ['Lỗi phát hiện', 'Lúc biên dịch', 'Lúc chạy tới dòng lỗi']] },
    { h: 'Terminal — bảng điều khiển của lập trình viên' },
    'Terminal (dòng lệnh) cho phép ra lệnh cho máy tính bằng chữ. Nó nhanh, tự động hoá được, và mọi công cụ lập trình đều dùng nó.',
    { code: C`
pwd              # in thư mục hiện tại (Windows PowerShell cũng hiểu)
ls               # liệt kê file
cd du-an         # đi vào thư mục du-an
cd ..            # quay lại thư mục cha
mkdir hoc-code   # tạo thư mục mới
python hello.py  # chạy chương trình Python
gcc main.c -o main && ./main   # biên dịch rồi chạy chương trình C`, lang: 'bash' },
    { h: 'Bộ đồ nghề tối thiểu' },
    { ul: [
      '**VS Code** — trình soạn code (cài thêm extension Python, C/C++).',
      '**Python 3** từ python.org (Windows: tick ô “Add Python to PATH”).',
      '**Git** từ git-scm.com và một tài khoản GitHub.',
      '**Trình biên dịch C**: macOS `xcode-select --install`, Linux `sudo apt install build-essential`, Windows dùng WSL hoặc MSYS2.',
      'Trong lúc chưa cài, bạn có thể làm MỌI bài tập ngay trên web này — code chạy thật trong trình duyệt.'
    ]},
    { tip: 'Trên trang này: Python chạy bằng Pyodide (Python biên dịch sang WebAssembly), SQL bằng SQLite WebAssembly, HTML/JS chạy trực tiếp, còn C được biên dịch bằng GCC trên máy chủ Wandbox.' }
  ],
  quiz: [
    { q: 'Python thường được chạy bởi…', options: ['Trình biên dịch tạo file .exe', 'Trình thông dịch', 'Trực tiếp bởi CPU'], a: 1, explain: 'Lệnh `python file.py` gọi trình thông dịch CPython để đọc và thực thi code.' },
    { q: 'Lệnh nào đưa bạn về thư mục cha?', options: ['cd ..', 'ls', 'pwd', 'mkdir ..'], a: 0, explain: '`..` nghĩa là thư mục cha.' },
    { q: 'Với C, lỗi sai cú pháp được phát hiện khi nào?', options: ['Khi chạy tới dòng đó', 'Khi biên dịch', 'Không bao giờ'], a: 1, explain: 'Trình biên dịch phân tích cả chương trình trước khi tạo file chạy, nên lỗi cú pháp lộ ra ngay.' }
  ],
  cards: [['Trình biên dịch vs trình thông dịch?', 'Biên dịch: dịch toàn bộ ra mã máy rồi chạy (C). Thông dịch: đọc & chạy từng dòng (Python).'], ['Lệnh terminal: liệt kê file, đổi thư mục, tạo thư mục?', 'ls · cd ten-thu-muc · mkdir ten']],
  resources: ['missing', 'vscode', 'overthewire']
}
);
