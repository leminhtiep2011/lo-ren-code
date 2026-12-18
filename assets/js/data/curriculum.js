/* ============================================================
   GIÁO ÁN TỔNG THỂ — "Lò Rèn Code"
   52 tuần, 9 giai đoạn. Mỗi giai đoạn: mục tiêu đo được,
   bài học tương tác trong web, nguồn đào sâu, dự án cột mốc.
   ============================================================ */
window.TRACKS = {
  start:  { name: 'Khởi động',  color: '#ff7a2f', icon: '◆', desc: 'Cách học, cách máy tính chạy code.' },
  python: { name: 'Python',     color: '#5aa2e6', icon: 'Py', desc: 'Ngôn ngữ đầu tiên: dễ đọc, mạnh mẽ, thống trị AI & dữ liệu.' },
  html:   { name: 'HTML & CSS', color: '#f0653a', icon: '</>', desc: 'Khung xương và giao diện của mọi trang web.' },
  js:     { name: 'JavaScript', color: '#f2d33b', icon: 'JS', desc: 'Ngôn ngữ duy nhất chạy trực tiếp trong trình duyệt.' },
  c:      { name: 'C',          color: '#9fb4d6', icon: 'C', desc: 'Hiểu bộ nhớ, con trỏ — máy tính thực sự hoạt động thế nào.' },
  sql:    { name: 'SQL',        color: '#4fd1c5', icon: 'DB', desc: 'Ngôn ngữ của dữ liệu — mọi ứng dụng đều cần.' },
  git:    { name: 'Git',        color: '#f05a43', icon: '⑂', desc: 'Lưu lịch sử, cộng tác, đưa code lên GitHub.' }
};

window.WHY_LANGS = [
  { lang: 'Python', why: 'Cú pháp gần tiếng Anh nhất → bạn tập trung vào TƯ DUY thay vì dấu chấm phẩy. Là ngôn ngữ số 1 cho AI, dữ liệu, tự động hoá, backend.' },
  { lang: 'HTML & CSS', why: 'Thấy kết quả ngay lập tức trên màn hình — động lực cực lớn. Là nền móng của mọi sản phẩm web bạn sẽ tạo.' },
  { lang: 'JavaScript', why: 'Ngôn ngữ duy nhất trình duyệt hiểu. Biến trang tĩnh thành ứng dụng; chạy cả server (Node.js) lẫn mobile.' },
  { lang: 'C', why: 'Học C là học cách máy tính thật sự vận hành: bộ nhớ, con trỏ, biên dịch. Kiến thức này làm bạn giỏi hơn ở MỌI ngôn ngữ khác.' },
  { lang: 'SQL', why: 'Dữ liệu là trung tâm của mọi sản phẩm. SQL 50 tuổi và vẫn là kỹ năng được tuyển dụng nhiều nhất.' },
  { lang: 'Git', why: 'Không phải ngôn ngữ nhưng bắt buộc: lưu lịch sử, làm việc nhóm, và portfolio GitHub chính là CV của lập trình viên.' },
  { lang: 'TypeScript', why: '(Giai đoạn chuyên ngành) JavaScript có kiểu — tiêu chuẩn công nghiệp cho frontend hiện đại.' },
  { lang: 'Rust / Go / Kotlin', why: '(Tuỳ chọn) Rust cho hệ thống an toàn, Go cho backend/cloud, Kotlin cho Android. Chọn khi đã vững nền.' }
];

window.METHOD = [
  { icon: '🔮', title: 'Dự đoán trước khi chạy (PRIMM)', text: 'Mỗi bài bắt đầu bằng việc ĐOÁN kết quả một đoạn code. Đoán sai không sao — chính khoảnh khắc “ơ, sao lại thế?” khắc sâu kiến thức nhất. Quy trình: Predict → Run → Investigate → Modify → Make.' },
  { icon: '🔨', title: 'Học bằng tay, không bằng mắt', text: 'Đọc ít, gõ nhiều. Mỗi bài có bài tập chạy code thật ngay trong trình duyệt với bộ kiểm tra tự động — phản hồi tức thì, như có giáo viên ngồi cạnh.' },
  { icon: '🧠', title: 'Truy xuất chủ động', text: 'Câu hỏi kiểm tra sau mỗi bài buộc não “lôi” kiến thức ra — hiệu quả gấp nhiều lần đọc lại (retrieval practice, Roediger & Karpicke).' },
  { icon: '🔁', title: 'Lặp lại ngắt quãng', text: 'Thẻ ghi nhớ tự lên lịch ôn theo hộp Leitner: 1 → 2 → 4 → 8 → 16 ngày. Ôn đúng lúc sắp quên = nhớ lâu với ít công nhất.' },
  { icon: '🪜', title: 'Gợi ý theo tầng, lời giải có điều kiện', text: 'Kẹt? Xem gợi ý trước. Lời giải chỉ mở sau 2 lần thử — đủ “khó một cách đáng giá” (desirable difficulty) mà không làm bạn bỏ cuộc.' },
  { icon: '🚀', title: 'Dự án là đích đến', text: 'Mỗi giai đoạn kết thúc bằng một sản phẩm thật. 25 dự án xếp theo thang từ máy tính bỏ túi tới ứng dụng AI full-stack — portfolio của bạn tự hình thành.' }
];

window.RULES = [
  'Học mỗi ngày 45–90 phút tốt hơn 8 tiếng vào Chủ nhật.',
  'Quy tắc 20 phút: kẹt quá 20 phút → xem gợi ý / hỏi cộng đồng. Kẹt 5 phút thì cố thêm.',
  'Tự gõ lại code, KHÔNG copy-paste. Ngón tay cũng cần học.',
  'Sau mỗi giai đoạn: viết lại một bài học bằng lời của bạn (kỹ thuật Feynman).',
  'Hỏi AI để được GIẢI THÍCH, đừng để AI viết hộ bài tập. Bạn đang rèn não, không phải nộp bài.',
  'Đọc thông báo lỗi từ dòng cuối lên. Lỗi là thầy giáo miễn phí.',
  'Đưa mọi thứ lên GitHub — kể cả code xấu. Tiến bộ nhìn thấy được là động lực.'
];

window.CURRICULUM = [
  {
    id: 'p0', n: 0, weeks: 'Tuần 1', title: 'Khởi động', subtitle: 'Học cách học & chuẩn bị đồ nghề',
    goals: ['Hiểu chương trình, trình biên dịch, trình thông dịch là gì', 'Cài VS Code, dùng được terminal cơ bản', 'Thiết lập thói quen học hàng ngày'],
    lessons: ['start-01', 'start-02'],
    resources: ['learnhowtolearn', 'missing', 'vscode', 'cs50x', 'khan'],
    milestone: { title: 'Chương trình đầu tiên trên máy bạn', text: 'Cài Python + VS Code, tạo file hello.py, chạy bằng terminal: `python hello.py`. Chụp màn hình và tự thưởng cho mình.' }
  },
  {
    id: 'p1', n: 1, weeks: 'Tuần 2–7', title: 'Tư duy lập trình với Python', subtitle: 'Biến, rẽ nhánh, vòng lặp, hàm, cấu trúc dữ liệu, OOP',
    goals: ['Viết được chương trình 100+ dòng giải bài toán thực tế', 'Chia bài toán lớn thành hàm nhỏ', 'Dùng list/dict thành thạo', 'Đọc hiểu traceback và tự sửa lỗi'],
    lessons: ['py-01', 'py-02', 'py-03', 'py-04', 'py-05', 'py-06', 'py-07', 'py-08', 'py-09', 'py-10'],
    resources: ['pytutorial', 'cs50p', 'futurecoder', 'automate', 'py4e', 'thinkpython', 'pythontutor', 'exercism-py', 'mit6100', 'fcc'],
    milestone: { title: 'Dự án: Sổ chi tiêu dòng lệnh', text: 'Ứng dụng CLI thêm/xoá/thống kê chi tiêu theo danh mục, lưu ra file JSON. (Xem dự án #3 trong Thang dự án.)' }
  },
  {
    id: 'p2', n: 2, weeks: 'Tuần 8–11', title: 'Web nền tảng: HTML & CSS', subtitle: 'Cấu trúc ngữ nghĩa, box model, Flexbox, Grid, responsive',
    goals: ['Dựng trang web ngữ nghĩa, dễ tiếp cận (a11y)', 'Bố cục bằng Flexbox & Grid không cần framework', 'Trang hiển thị đẹp trên điện thoại lẫn máy tính'],
    lessons: ['html-01', 'html-02', 'html-03', 'html-04', 'css-01', 'css-02', 'css-03'],
    resources: ['mdn-learn', 'fcc', 'webdev-html', 'webdev-css', 'odin', 'froggy', 'gridgarden', 'cssdiner', 'csstricks-flex', 'csstricks-grid', 'kevinpowell', 'frontendmentor'],
    milestone: { title: 'Dự án: Portfolio cá nhân responsive', text: 'Trang giới thiệu bản thân, danh sách dự án, form liên hệ. Deploy lên GitHub Pages — bạn đã có website đầu tiên trên Internet!' }
  },
  {
    id: 'p3', n: 3, weeks: 'Tuần 12–17', title: 'JavaScript & tương tác', subtitle: 'Ngôn ngữ, mảng/object, DOM, sự kiện, bất đồng bộ, gọi API',
    goals: ['Viết logic bằng JS hiện đại (ES2015+)', 'Thao tác DOM, xử lý sự kiện', 'Gọi API bằng fetch + async/await', 'Lưu dữ liệu với localStorage'],
    lessons: ['js-01', 'js-02', 'js-03', 'js-04', 'js-05', 'js-06', 'js-07'],
    resources: ['javascriptinfo', 'eloquent', 'mdn-js', 'fcc', 'odin', 'javascript30', 'ydkjs', 'jschallenger'],
    milestone: { title: 'Dự án: Todo app + App thời tiết', text: 'Todo lưu localStorage, lọc/sửa/xoá; App thời tiết gọi Open-Meteo API (không cần key).' }
  },
  {
    id: 'p4', n: 4, weeks: 'Tuần 18–22', title: 'Hiểu máy tính với C', subtitle: 'Biên dịch, kiểu dữ liệu, bộ nhớ, con trỏ, struct',
    goals: ['Giải thích được stack vs heap, con trỏ là gì', 'Viết chương trình C nhiều hàm, dùng mảng & struct', 'Dùng trình biên dịch gcc/clang và đọc lỗi biên dịch'],
    lessons: ['c-01', 'c-02', 'c-03', 'c-04', 'c-05', 'c-06'],
    resources: ['cs50x', 'beej-c', 'learnc', 'cppref-c', 'godbolt', 'exercism-c', 'nguyenvanhieu', 'pythontutor', 'nand2tetris'],
    milestone: { title: 'Dự án: Quản lý sinh viên bằng C', text: 'Mảng struct, thêm/tìm/sắp xếp sinh viên, ghi đọc file. Bonus: dùng malloc để mảng tự giãn.' }
  },
  {
    id: 'p5', n: 5, weeks: 'Tuần 23–25', title: 'Dữ liệu & cộng tác: SQL + Git', subtitle: 'Truy vấn, JOIN, thiết kế bảng; commit, branch, pull request',
    goals: ['Viết truy vấn SELECT/JOIN/GROUP BY', 'Thiết kế lược đồ CSDL đơn giản', 'Quy trình Git: branch → commit → push → pull request'],
    lessons: ['sql-01', 'sql-02', 'sql-03', 'sql-04', 'git-01', 'git-02'],
    resources: ['sqlbolt', 'sqlzoo', 'selectstar', 'sqlmystery', 'cs50sql', 'pgexercises', 'learngitbranching', 'progit', 'githubskills', 'ohshitgit'],
    milestone: { title: 'Dự án: Tất cả lên GitHub', text: 'Đưa mọi dự án trước đó lên GitHub với README đẹp. Thiết kế CSDL cho một thư viện sách (sách, độc giả, phiếu mượn).' }
  },
  {
    id: 'p6', n: 6, weeks: 'Tuần 26–31', title: 'Thuật toán & Cấu trúc dữ liệu', subtitle: 'Big-O, đệ quy, sắp xếp, tìm kiếm, stack/queue, cây, đồ thị, quy hoạch động',
    goals: ['Phân tích độ phức tạp Big-O', 'Cài đặt các CTDL kinh điển', 'Giải 75+ bài theo mẫu (two pointers, sliding window, BFS/DFS, DP)'],
    lessons: [],
    resources: ['neetcode', 'leetcode', 'visualgo', 'vnoi', 'cses', 'thealgorithms', 'cs50x', 'codewars', 'projecteuler', 'aoc'],
    milestone: { title: 'Thử thách: NeetCode 150 / Blind 75', text: 'Mỗi ngày 1–2 bài. Ghi chú MẪU (pattern) của mỗi bài thay vì nhớ lời giải. Tham gia Advent of Code tháng 12.' }
  },
  {
    id: 'p7', n: 7, weeks: 'Tuần 32–44', title: 'Chuyên ngành — chọn 1 nhánh', subtitle: 'Đi sâu vào một hướng nghề nghiệp',
    goals: ['Thành thạo stack công nghệ của một nhánh', 'Hoàn thành 2–3 dự án cấp độ 5', 'Biết đọc tài liệu chính thức thay vì chỉ xem video'],
    lessons: [],
    branches: [
      { name: 'Frontend', stack: 'TypeScript · React · Tailwind · Next.js', resources: ['tshandbook', 'react', 'fso', 'nextjs', 'tailwind', 'frontendmentor', 'webdev-a11y'] },
      { name: 'Backend', stack: 'Python FastAPI/Django hoặc Node.js · PostgreSQL · Docker · REST', resources: ['fastapi', 'django', 'nodejs', 'fso', 'postgres', 'docker', 'roadmap', 'sysdesign'] },
      { name: 'Data & AI', stack: 'NumPy · pandas · scikit-learn · PyTorch · LLM API', resources: ['kaggle', 'numpy', 'pandas', 'fastai', 'karpathy', 'huggingface', 'd2l', 'cs50ai'] },
      { name: 'Hệ thống', stack: 'C/C++ · Rust · Go · Linux · mạng', resources: ['rustbook', 'rustlings', 'gotour', 'gobyexample', 'learncpp', 'ostep', 'beej-net', 'nand2tetris'] },
      { name: 'Mobile', stack: 'Flutter (Dart) hoặc Kotlin/Android hoặc React Native', resources: ['flutter', 'kotlin', 'reactnative'] },
      { name: 'Bảo mật', stack: 'Web security · Linux · mạng · CTF', resources: ['portswigger', 'overthewire', 'missing'] }
    ],
    resources: ['roadmap', 'fso', 'teachyourselfcs', 'ossu'],
    milestone: { title: 'Dự án cấp 5 của nhánh bạn chọn', text: 'Xem dự án #17–#23 trong Thang dự án.' }
  },
  {
    id: 'p8', n: 8, weeks: 'Tuần 45–52', title: 'Capstone & Sự nghiệp', subtitle: 'Sản phẩm thật, người dùng thật, open source, phỏng vấn',
    goals: ['Ra mắt một sản phẩm có người dùng thật', 'Có ít nhất 1 pull request được merge vào dự án open source', 'Sẵn sàng phỏng vấn kỹ thuật'],
    lessons: [],
    resources: ['byox', 'codecrafters', 'appideas', 'goodfirstissue', 'techinterview', 'sysdesign', 'ghpages', 'vercel'],
    milestone: { title: 'Ra mắt sản phẩm “siêu đỉnh” của bạn', text: 'Giải quyết một vấn đề THẬT của bạn hoặc người quen. Deploy, thu thập phản hồi, lặp lại. Viết bài blog kể hành trình.' }
  }
];
