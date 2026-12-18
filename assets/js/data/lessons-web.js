/* HTML & CSS — 7 bài. check(doc, win) trả về danh sách [điều_kiện, thông_báo_khi_sai]. */
const _cs = (win, el) => el ? win.getComputedStyle(el) : {};
const _px = v => parseFloat(v) || 0;

LESSONS.push(
{
  id: 'html-01', track: 'html', title: 'Khung xương của một trang web', minutes: 12, xp: 40,
  goals: ['Hiểu thẻ (tag), phần tử (element), thuộc tính (attribute)', 'Cấu trúc chuẩn một tài liệu HTML', 'Tiêu đề h1–h6, đoạn văn, nhấn mạnh'],
  predict: { lang: 'html', code: C`
<h1>Tiêu đề</h1>
<p>Đoạn    văn
   có nhiều     khoảng trắng</p>`, q: 'Trình duyệt hiển thị đoạn văn thế nào?', options: ['Giữ nguyên mọi khoảng trắng và xuống dòng', 'Gộp khoảng trắng thành 1 dấu cách, trên một dòng', 'Báo lỗi'], answer: 1, explain: 'HTML gộp mọi khoảng trắng liên tiếp (kể cả xuống dòng) thành một dấu cách. Muốn xuống dòng phải dùng thẻ (p mới, br) hoặc CSS.' },
  body: [
    'HTML (HyperText Markup Language) không phải ngôn ngữ lập trình mà là ngôn ngữ **đánh dấu**: bạn bọc nội dung trong các **thẻ** để nói cho trình duyệt biết “đây là tiêu đề”, “đây là đoạn văn”…',
    { code: C`
<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">                <!-- hiển thị đúng tiếng Việt -->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Tên hiện trên tab</title>
  </head>
  <body>
    <h1>Tiêu đề lớn nhất — mỗi trang chỉ một</h1>
    <h2>Tiêu đề mục</h2>
    <p>Đoạn văn với chữ <strong>quan trọng</strong> và <em>nhấn mạnh</em>.</p>
  </body>
</html>`, lang: 'html' },
    { ul: ['**Thẻ mở** `<p>` + nội dung + **thẻ đóng** `</p>` = một **phần tử**.', 'Một số thẻ tự đóng (rỗng): `<br>`, `<img>`, `<meta>`.', '**Thuộc tính** nằm trong thẻ mở: `<html lang="vi">`.', '`<head>` chứa thông tin về trang (không hiển thị); `<body>` chứa nội dung hiển thị.'] },
    { tip: 'Chuột phải vào bất kỳ trang web nào → “Inspect / Kiểm tra” để xem HTML của nó. Đó là cách học nhanh nhất từ các trang bạn thích.' }
  ],
  exercise: {
    lang: 'html',
    prompt: 'Tạo trang hồ sơ gồm:\n- Một `<h1>` có nội dung **Hồ sơ của tôi**\n- Một `<h2>` bất kỳ\n- Ít nhất **2 đoạn văn** `<p>`\n- Trong một đoạn văn có chữ được bọc bởi `<strong>`',
    starter: C`
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Hồ sơ</title>
</head>
<body>

</body>
</html>`,
    solution: C`
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Hồ sơ</title>
</head>
<body>
  <h1>Hồ sơ của tôi</h1>
  <h2>Giới thiệu</h2>
  <p>Mình là <strong>người học lập trình</strong> tại Lò Rèn Code.</p>
  <p>Mục tiêu: xây sản phẩm thật trong 1 năm.</p>
</body>
</html>`,
    hints: ['<h1>Hồ sơ của tôi</h1>', 'Đặt <strong>...</strong> BÊN TRONG một <p>.'],
    check: (doc) => [
      [doc.querySelectorAll('h1').length === 1, 'Cần đúng MỘT thẻ h1'],
      [doc.querySelector('h1')?.textContent.trim() === 'Hồ sơ của tôi', 'Nội dung h1 phải là "Hồ sơ của tôi"'],
      [!!doc.querySelector('h2'), 'Thiếu thẻ h2'],
      [doc.querySelectorAll('p').length >= 2, 'Cần ít nhất 2 thẻ p'],
      [!!doc.querySelector('p strong'), 'Cần thẻ strong nằm trong một thẻ p']
    ]
  },
  quiz: [
    { q: 'Thẻ nào chứa nội dung HIỂN THỊ cho người dùng?', options: ['<head>', '<body>', '<title>', '<meta>'], a: 1, explain: '<head> chứa siêu dữ liệu; <body> chứa nội dung hiển thị.' },
    { q: 'Vì sao cần `<meta charset="UTF-8">`?', options: ['Để trang nhanh hơn', 'Để hiển thị đúng ký tự như tiếng Việt có dấu', 'Để SEO'], a: 1, explain: 'Thiếu nó, chữ “Việt” có thể thành “Viá»‡t”.' }
  ],
  cards: [['Phần tử HTML gồm những gì?', 'Thẻ mở + nội dung + thẻ đóng, ví dụ <p>Xin chào</p>'], ['head khác body thế nào?', 'head: thông tin về trang (title, meta, css). body: nội dung hiển thị.']],
  resources: ['mdn-learn', 'webdev-html', 'fcc']
},
{
  id: 'html-02', track: 'html', title: 'Liên kết, hình ảnh và danh sách', minutes: 15, xp: 50,
  goals: ['Tạo liên kết với <a href>', 'Chèn ảnh với alt mô tả', 'Danh sách có thứ tự / không thứ tự'],
  predict: { lang: 'html', code: C`
<ol>
  <li>Mở tủ lạnh</li>
  <li>Cho voi vào</li>
  <li>Đóng tủ lạnh</li>
</ol>`, q: 'Trình duyệt hiển thị thế nào?', options: ['Dấu chấm tròn trước mỗi dòng', 'Số 1. 2. 3. trước mỗi dòng', 'Ba dòng không có ký hiệu'], answer: 1, explain: 'ol = ordered list (có thứ tự, đánh số). ul = unordered list (chấm tròn).' },
  body: [
    'Web là “mạng nhện” vì các trang **liên kết** với nhau. Thẻ `<a>` (anchor) là sợi tơ đó.',
    { code: C`
<a href="https://developer.mozilla.org">Đọc MDN</a>
<a href="lien-he.html">Trang liên hệ (đường dẫn tương đối)</a>
<a href="#du-an">Nhảy tới phần có id="du-an"</a>
<a href="https://github.com" target="_blank" rel="noopener">Mở tab mới</a>

<img src="meo.jpg" alt="Chú mèo cam ngủ trên bàn phím" width="300">

<ul>
  <li>Python</li>
  <li>JavaScript</li>
</ul>`, lang: 'html' },
    { warn: 'Thuộc tính `alt` KHÔNG phải tuỳ chọn: người khiếm thị dùng trình đọc màn hình nghe nội dung alt; nó cũng hiện ra khi ảnh lỗi. Ảnh trang trí thuần tuý thì để `alt=""`.' },
    { tip: 'Viết chữ liên kết có nghĩa: “Đọc hướng dẫn cài đặt” tốt hơn “Bấm vào đây”.' }
  ],
  exercise: {
    lang: 'html',
    prompt: 'Tạo mục “Nguồn học yêu thích”:\n- Một `<h2>` tiêu đề\n- Một danh sách `<ul>` có **ít nhất 3** mục `<li>`\n- Mỗi `<li>` chứa một liên kết `<a>` có `href` bắt đầu bằng `https://`\n- Một ảnh `<img>` có `alt` không rỗng (dùng src: `https://picsum.photos/200`)',
    starter: C`
<h2>Nguồn học yêu thích</h2>
`,
    solution: C`
<h2>Nguồn học yêu thích</h2>
<ul>
  <li><a href="https://devdocs.io">DevDocs</a></li>
  <li><a href="https://www.freecodecamp.org">freeCodeCamp</a></li>
  <li><a href="https://developer.mozilla.org">MDN</a></li>
</ul>
<img src="https://picsum.photos/200" alt="Ảnh minh hoạ ngẫu nhiên">`,
    hints: ['<li><a href="https://...">Tên</a></li>', 'alt phải có chữ mô tả.'],
    check: (doc) => {
      const lis = [...doc.querySelectorAll('ul > li')];
      return [
        [!!doc.querySelector('h2'), 'Thiếu h2'],
        [lis.length >= 3, 'Cần ít nhất 3 li trong ul'],
        [lis.length > 0 && lis.every(li => li.querySelector('a[href^="https://"]')), 'Mỗi li cần một a có href bắt đầu bằng https://'],
        [!!doc.querySelector('img[src]'), 'Thiếu thẻ img có src'],
        [(doc.querySelector('img')?.getAttribute('alt') || '').trim().length > 0, 'Ảnh cần alt mô tả (không rỗng)']
      ];
    }
  },
  quiz: [
    { q: '`href="#gioi-thieu"` đưa người dùng tới đâu?', options: ['Trang gioi-thieu.html', 'Phần tử có id="gioi-thieu" trong cùng trang', 'Trang chủ'], a: 1, explain: '# trỏ tới id trong trang hiện tại.' },
    { q: 'Tại sao thêm rel="noopener" khi dùng target="_blank"?', options: ['Bảo mật: trang mới không điều khiển được trang cũ', 'Cho đẹp', 'Để tải nhanh'], a: 0, explain: 'Ngăn trang đích truy cập window.opener.' }
  ],
  cards: [['ul vs ol?', 'ul: danh sách không thứ tự (chấm). ol: có thứ tự (số).'], ['alt của ảnh dùng để làm gì?', 'Mô tả ảnh cho trình đọc màn hình, SEO, và hiện khi ảnh lỗi.']],
  resources: ['mdn-learn', 'webdev-html', 'webdev-a11y']
},
{
  id: 'html-03', track: 'html', title: 'HTML ngữ nghĩa', minutes: 12, xp: 50,
  goals: ['Dùng header, nav, main, section, article, footer', 'Hiểu vì sao ngữ nghĩa quan trọng (a11y, SEO)'],
  predict: { lang: 'html', code: C`
<div class="nut" onclick="mua()">Mua ngay</div>
<button onclick="mua()">Mua ngay</button>`, q: 'Cả hai trông giống nhau sau khi tạo kiểu. Cái nào tốt hơn?', options: ['div — linh hoạt hơn', 'button — dùng được bằng bàn phím (Tab, Enter) và trình đọc màn hình hiểu đó là nút', 'Như nhau'], answer: 1, explain: 'button có sẵn khả năng focus, kích hoạt bằng phím, vai trò “nút”. div phải tự làm lại tất cả và thường làm thiếu.' },
  body: [
    'Thẻ `<div>` và `<span>` không mang ý nghĩa gì. Thẻ **ngữ nghĩa** cho trình duyệt, Google và trình đọc màn hình biết từng vùng của trang là gì.',
    { code: C`
<header>
  <h1>Blog của Lan</h1>
  <nav>
    <a href="/">Trang chủ</a> · <a href="/bai-viet">Bài viết</a>
  </nav>
</header>
<main>
  <article>
    <h2>Hành trình học Python</h2>
    <p>...</p>
  </article>
  <aside>Bài viết liên quan</aside>
</main>
<footer>© 2026 Lan</footer>`, lang: 'html' },
    { table: [['Thẻ', 'Dùng cho'], ['header', 'Phần đầu (logo, tiêu đề, điều hướng)'], ['nav', 'Khối liên kết điều hướng chính'], ['main', 'Nội dung chính — mỗi trang MỘT'], ['article', 'Nội dung độc lập (bài viết, bài đăng)'], ['section', 'Một phần theo chủ đề, thường có tiêu đề'], ['aside', 'Nội dung phụ, bên lề'], ['footer', 'Phần cuối']] }
  ],
  exercise: {
    lang: 'html',
    prompt: 'Dựng khung trang blog: có `<header>` chứa `<nav>` với ít nhất 2 liên kết; một `<main>` chứa **ít nhất 2** `<article>`, mỗi article có một `<h2>`; và một `<footer>`.',
    starter: C`
<!-- Dựng khung ở đây -->
`,
    solution: C`
<header>
  <h1>Blog của tôi</h1>
  <nav><a href="#">Trang chủ</a> <a href="#">Giới thiệu</a></nav>
</header>
<main>
  <article><h2>Bài 1</h2><p>Nội dung</p></article>
  <article><h2>Bài 2</h2><p>Nội dung</p></article>
</main>
<footer>© 2026</footer>`,
    hints: ['header > nav > a', 'main > article > h2'],
    check: (doc) => [
      [!!doc.querySelector('header nav'), 'Cần nav nằm trong header'],
      [doc.querySelectorAll('header nav a').length >= 2, 'nav cần ít nhất 2 liên kết'],
      [doc.querySelectorAll('main').length === 1, 'Cần đúng một main'],
      [doc.querySelectorAll('main article').length >= 2, 'main cần ít nhất 2 article'],
      [[...doc.querySelectorAll('main article')].every(a => a.querySelector('h2')), 'Mỗi article cần một h2'],
      [!!doc.querySelector('footer'), 'Thiếu footer']
    ]
  },
  quiz: [
    { q: 'Một trang nên có bao nhiêu thẻ main?', options: ['Bao nhiêu cũng được', 'Một', 'Không cần'], a: 1, explain: 'main đánh dấu nội dung chính duy nhất của trang.' }
  ],
  cards: [['Vì sao dùng HTML ngữ nghĩa?', 'Trình đọc màn hình, SEO và lập trình viên khác hiểu cấu trúc trang; có sẵn hành vi (button, nav...).']],
  resources: ['webdev-html', 'webdev-a11y', 'validator']
},
{
  id: 'html-04', track: 'html', title: 'Biểu mẫu (form)', minutes: 15, xp: 50,
  goals: ['Tạo form với label, input, button', 'Các kiểu input: text, email, password, number, checkbox', 'Kiểm tra dữ liệu với required, min, max'],
  body: [
    'Form là cách người dùng **gửi dữ liệu** cho bạn: đăng nhập, tìm kiếm, liên hệ…',
    { code: C`
<form>
  <label for="ten">Họ tên</label>
  <input id="ten" name="ten" type="text" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required placeholder="ban@vi-du.com">

  <label for="tuoi">Tuổi</label>
  <input id="tuoi" type="number" min="6" max="120">

  <label><input type="checkbox" name="nhan_tin"> Nhận bản tin</label>

  <button type="submit">Gửi</button>
</form>`, lang: 'html' },
    { tip: '`<label for="x">` gắn với `<input id="x">`: bấm vào chữ cũng focus được ô nhập, và trình đọc màn hình đọc đúng tên ô. Luôn luôn dùng label.' },
    'Thuộc tính `required`, `type="email"`, `min`/`max` giúp trình duyệt tự kiểm tra dữ liệu trước khi gửi — miễn phí, không cần JavaScript.'
  ],
  exercise: {
    lang: 'html',
    prompt: 'Tạo form đăng ký gồm:\n- Ô email: `<input type="email">` có `id="email"`, bắt buộc nhập (`required`), kèm `<label for="email">`\n- Ô mật khẩu `type="password"` có `minlength="8"` kèm label\n- Một nút `<button type="submit">`',
    starter: C`
<form>

</form>`,
    solution: C`
<form>
  <label for="email">Email</label>
  <input id="email" type="email" required>
  <label for="mk">Mật khẩu</label>
  <input id="mk" type="password" minlength="8" required>
  <button type="submit">Đăng ký</button>
</form>`,
    hints: ['<label for="email">Email</label><input id="email" type="email" required>', 'Ô mật khẩu cũng cần id riêng và label for tương ứng.'],
    check: (doc) => {
      const em = doc.querySelector('form input#email');
      const pw = doc.querySelector('form input[type="password"]');
      return [
        [!!em && em.type === 'email', 'Cần input type="email" với id="email" trong form'],
        [!!em && em.required, 'Ô email phải có required'],
        [!!doc.querySelector('label[for="email"]'), 'Thiếu label for="email"'],
        [!!pw, 'Thiếu ô mật khẩu type="password"'],
        [!!pw && pw.minLength === 8, 'Ô mật khẩu cần minlength="8"'],
        [!!pw && !!pw.id && !!doc.querySelector(`label[for="${pw?.id}"]`), 'Ô mật khẩu cần id và label for tương ứng'],
        [!!doc.querySelector('form button[type="submit"]'), 'Thiếu button type="submit"']
      ];
    }
  },
  quiz: [
    { q: 'Thuộc tính nào khiến trình duyệt chặn gửi form khi ô trống?', options: ['placeholder', 'required', 'value'], a: 1, explain: 'required.' },
    { q: 'Kiểm tra dữ liệu ở trình duyệt có đủ an toàn không?', options: ['Đủ', 'Không — luôn phải kiểm tra lại ở server'], a: 1, explain: 'Người dùng có thể tắt/vượt qua kiểm tra phía client dễ dàng.' }
  ],
  cards: [['Gắn label với input thế nào?', '<label for="x"> + <input id="x">'], ['Có nên tin dữ liệu đã kiểm tra ở trình duyệt?', 'Không. Luôn kiểm tra lại ở server.']],
  resources: ['webdev-html', 'mdn-learn']
},
{
  id: 'css-01', track: 'html', title: 'CSS: bộ chọn, màu sắc, box model', minutes: 20, xp: 60,
  goals: ['Viết luật CSS: bộ chọn + thuộc tính', 'Hiểu box model: content, padding, border, margin', 'box-sizing: border-box', 'Biến CSS (custom properties)'],
  predict: { lang: 'html', code: C`
<style>
  .hop { width: 200px; padding: 20px; border: 5px solid; }
</style>
<div class="hop">?</div>`, q: 'Chiều rộng hiển thị thật của hộp (box-sizing mặc định)?', options: ['200px', '240px', '250px'], answer: 2, explain: 'Mặc định content-box: width chỉ tính nội dung. Thật = 200 + 20×2 + 5×2 = 250px. Vì thế ai cũng đặt box-sizing: border-box!' },
  body: [
    { code: C`
/* bộ chọn { thuộc tính: giá trị; } */
h1 { color: #ff7a2f; font-size: 2rem; }      /* theo thẻ */
.the { background: white; }                   /* theo class */
#logo { width: 120px; }                       /* theo id */
nav a:hover { text-decoration: underline; }   /* con cháu + trạng thái */

:root { --mau-chinh: #2563eb; }               /* biến CSS */
button { background: var(--mau-chinh); }

*, *::before, *::after { box-sizing: border-box; }   /* dòng CSS nên có ở mọi dự án */`, lang: 'css' },
    { h: 'Box model — mọi thứ là cái hộp' },
    { table: [['Lớp', 'Ý nghĩa'], ['content', 'nội dung (chữ, ảnh)'], ['padding', 'đệm bên trong, mang màu nền'], ['border', 'viền'], ['margin', 'khoảng cách bên ngoài, trong suốt']] },
    { tip: 'Thứ tự viết tắt 4 cạnh: theo chiều kim đồng hồ từ trên — `padding: trên phải dưới trái`. `padding: 10px 20px` = trên/dưới 10, trái/phải 20.' },
    '**Độ ưu tiên (specificity):** id > class > thẻ. Nếu bằng nhau, luật viết sau thắng. Đây là chữ “Cascading” trong CSS.'
  ],
  exercise: {
    lang: 'html',
    prompt: 'Tạo kiểu cho thẻ `.card` sao cho:\n- `padding: 16px`\n- bo góc `border-radius` ít nhất `8px`\n- có viền (`border`) dày 1px trở lên\n- `box-sizing: border-box` và `width: 300px` → chiều rộng hiển thị phải đúng 300px\n- Tiêu đề `.card h3` có màu `rgb(255, 122, 47)` (tức `#ff7a2f`)',
    starter: C`
<style>
  .card {

  }
</style>

<div class="card">
  <h3>Python</h3>
  <p>Ngôn ngữ đầu tiên tuyệt vời.</p>
</div>`,
    solution: C`
<style>
  .card {
    box-sizing: border-box;
    width: 300px;
    padding: 16px;
    border: 1px solid #ddd;
    border-radius: 12px;
  }
  .card h3 { color: #ff7a2f; }
</style>

<div class="card">
  <h3>Python</h3>
  <p>Ngôn ngữ đầu tiên tuyệt vời.</p>
</div>`,
    hints: ['border: 1px solid #ccc;', '.card h3 { color: #ff7a2f; }'],
    check: (doc, win) => {
      const c = doc.querySelector('.card'); const s = _cs(win, c);
      const h = _cs(win, doc.querySelector('.card h3'));
      return [
        [!!c, 'Không tìm thấy .card'],
        [_px(s.paddingTop) === 16 && _px(s.paddingLeft) === 16, 'padding phải là 16px'],
        [_px(s.borderTopLeftRadius) >= 8, 'border-radius tối thiểu 8px'],
        [_px(s.borderTopWidth) >= 1 && s.borderTopStyle !== 'none', 'Cần border dày ít nhất 1px'],
        [c && Math.round(c.getBoundingClientRect().width) === 300, 'Chiều rộng hiển thị phải đúng 300px (box-sizing: border-box + width: 300px)'],
        [h.color === 'rgb(255, 122, 47)', 'Màu h3 phải là #ff7a2f']
      ];
    }
  },
  quiz: [
    { q: 'Thuộc tính nào tạo khoảng cách BÊN NGOÀI viền?', options: ['padding', 'margin', 'gap'], a: 1, explain: 'margin ở ngoài, padding ở trong.' },
    { q: '`#a` và `.b` cùng trỏ tới một phần tử, đặt màu khác nhau. Cái nào thắng?', options: ['.b nếu viết sau', '#a — id có độ ưu tiên cao hơn class'], a: 1, explain: 'Specificity được xét trước thứ tự viết.' }
  ],
  cards: [['4 lớp của box model (trong ra ngoài)?', 'content → padding → border → margin'], ['box-sizing: border-box làm gì?', 'width/height tính luôn padding và border.'], ['Thứ tự ưu tiên selector?', 'inline style > id > class/attribute/pseudo-class > thẻ']],
  resources: ['webdev-css', 'cssdiner', 'kevinpowell']
},
{
  id: 'css-02', track: 'html', title: 'Flexbox: bố cục một chiều', minutes: 20, xp: 60,
  goals: ['display: flex', 'Trục chính & trục phụ', 'justify-content, align-items, gap, flex-wrap', 'flex: 1 để chia đều'],
  predict: { lang: 'html', code: C`
<div style="display:flex; flex-direction:column; justify-content:center">
  ...
</div>`, q: 'Với flex-direction: column, justify-content căn theo chiều nào?', options: ['Ngang', 'Dọc'], answer: 1, explain: 'justify-content luôn căn theo TRỤC CHÍNH. Đổi sang column thì trục chính là chiều dọc. align-items căn theo trục phụ.' },
  body: [
    'Flexbox sắp xếp các phần tử con theo **một hàng hoặc một cột**, tự phân chia khoảng trống. Thanh menu, hàng nút, căn giữa… đều dùng flex.',
    { code: C`
.thanh-menu {
  display: flex;
  justify-content: space-between;  /* trục chính: flex-start | center | space-between | space-around */
  align-items: center;             /* trục phụ: stretch | center | flex-start | flex-end */
  gap: 16px;                       /* khoảng cách giữa các con */
  flex-wrap: wrap;                 /* cho phép xuống dòng */
}
.thanh-menu .tim-kiem { flex: 1; } /* chiếm hết chỗ trống còn lại */

/* Căn giữa tuyệt đối — câu hỏi kinh điển, nay chỉ 3 dòng */
.giua { display: flex; justify-content: center; align-items: center; }`, lang: 'css' },
    { tip: 'Chơi hết 24 màn **Flexbox Froggy** — 30 phút là thuộc lòng flexbox.' }
  ],
  exercise: {
    lang: 'html',
    prompt: 'Biến `.nav` thành thanh điều hướng:\n- `display: flex`\n- logo bên trái, các liên kết đẩy về bên phải: dùng `justify-content: space-between`\n- căn giữa theo chiều dọc: `align-items: center`\n- `.links` cũng là flex với `gap` ≥ 12px',
    starter: C`
<style>
  body { font-family: sans-serif; margin: 0; }
  .nav { background: #1d1915; color: white; padding: 12px 20px; }
  .nav a { color: #ffb347; }
</style>

<nav class="nav">
  <strong class="logo">🔥 Lò Rèn</strong>
  <div class="links">
    <a href="#">Học</a><a href="#">Dự án</a><a href="#">Thư viện</a>
  </div>
</nav>`,
    solution: C`
<style>
  body { font-family: sans-serif; margin: 0; }
  .nav { background: #1d1915; color: white; padding: 12px 20px;
         display: flex; justify-content: space-between; align-items: center; }
  .nav a { color: #ffb347; }
  .links { display: flex; gap: 16px; }
</style>

<nav class="nav">
  <strong class="logo">🔥 Lò Rèn</strong>
  <div class="links">
    <a href="#">Học</a><a href="#">Dự án</a><a href="#">Thư viện</a>
  </div>
</nav>`,
    hints: ['Thêm vào .nav: display: flex; justify-content: space-between; align-items: center;', '.links { display: flex; gap: 16px; }'],
    check: (doc, win) => {
      const n = _cs(win, doc.querySelector('.nav')), l = _cs(win, doc.querySelector('.links'));
      return [
        [n.display === 'flex', '.nav cần display: flex'],
        [n.justifyContent === 'space-between', '.nav cần justify-content: space-between'],
        [n.alignItems === 'center', '.nav cần align-items: center'],
        [l.display === 'flex', '.links cần display: flex'],
        [_px(l.columnGap) >= 12, '.links cần gap ít nhất 12px']
      ];
    }
  },
  quiz: [
    { q: 'Thuộc tính nào căn các phần tử theo trục PHỤ?', options: ['justify-content', 'align-items', 'flex-direction'], a: 1, explain: 'justify = trục chính, align = trục phụ.' },
    { q: '`flex: 1` trên một phần tử con nghĩa là?', options: ['Rộng 1px', 'Co giãn để chiếm phần không gian còn trống', 'Đứng đầu tiên'], a: 1, explain: 'flex-grow: 1 — chia phần trống theo tỉ lệ.' }
  ],
  cards: [['Căn giữa một phần tử cả 2 chiều bằng flex?', 'display:flex; justify-content:center; align-items:center;'], ['justify-content vs align-items?', 'justify: trục chính; align: trục phụ.']],
  resources: ['froggy', 'csstricks-flex', 'webdev-css']
},
{
  id: 'css-03', track: 'html', title: 'CSS Grid & thiết kế responsive', minutes: 20, xp: 70,
  goals: ['Bố cục hai chiều với grid', 'Đơn vị fr, repeat(), minmax()', 'Media query & mobile-first'],
  predict: { lang: 'css', code: C`
.luoi {
  display: grid;
  grid-template-columns: 200px 1fr 2fr;
  width: 800px;
}`, q: 'Cột thứ 3 rộng bao nhiêu?', options: ['200px', '400px', '600px', '533px'], answer: 1, explain: 'Còn lại 800 − 200 = 600px, chia thành 3 phần (1fr + 2fr): cột 2 = 200px, cột 3 = 400px.' },
  body: [
    'Flexbox cho **một chiều**; Grid cho **hai chiều** (hàng VÀ cột cùng lúc) — hoàn hảo cho bố cục trang, thư viện ảnh, dashboard.',
    { code: C`
.thu-vien {
  display: grid;
  grid-template-columns: repeat(3, 1fr);   /* 3 cột bằng nhau */
  gap: 16px;
}
/* Phép màu: tự động số cột theo độ rộng màn hình, không cần media query */
.tu-dong {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}`, lang: 'css' },
    { h: 'Mobile-first với media query' },
    { code: C`
.bo-cuc { display: grid; grid-template-columns: 1fr; }        /* điện thoại: 1 cột */

@media (min-width: 768px) {                                    /* máy tính bảng trở lên */
  .bo-cuc { grid-template-columns: 250px 1fr; }               /* sidebar + nội dung */
}`, lang: 'css' },
    { tip: 'Viết CSS cho màn hình nhỏ TRƯỚC, rồi dùng `min-width` mở rộng cho màn hình lớn. Hơn 60% lượt truy cập web là từ điện thoại.' }
  ],
  exercise: {
    lang: 'html',
    prompt: 'Biến `.grid` thành lưới:\n- `display: grid`\n- **3 cột bằng nhau** (`repeat(3, 1fr)`) khi khung xem rộng\n- `gap` ≥ 10px\n- Thêm media query `@media (max-width: 500px)` chuyển thành 1 cột (khung xem thử ở đây rộng hơn 500px nên bộ chấm chỉ kiểm tra 3 cột, nhưng hãy viết cho đủ!)',
    starter: C`
<style>
  .grid { }
  .o { background: #ff7a2f; color: #fff; padding: 20px; border-radius: 8px; text-align: center; }
</style>

<div class="grid">
  <div class="o">1</div><div class="o">2</div><div class="o">3</div>
  <div class="o">4</div><div class="o">5</div><div class="o">6</div>
</div>`,
    solution: C`
<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  @media (max-width: 500px) { .grid { grid-template-columns: 1fr; } }
  .o { background: #ff7a2f; color: #fff; padding: 20px; border-radius: 8px; text-align: center; }
</style>

<div class="grid">
  <div class="o">1</div><div class="o">2</div><div class="o">3</div>
  <div class="o">4</div><div class="o">5</div><div class="o">6</div>
</div>`,
    hints: ['.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }'],
    check: (doc, win) => {
      const g = doc.querySelector('.grid'); const s = _cs(win, g);
      const cols = (s.gridTemplateColumns || '').split(' ').filter(Boolean);
      const os = [...doc.querySelectorAll('.o')].map(o => Math.round(o.getBoundingClientRect().width));
      const css = [...doc.querySelectorAll('style')].map(x => x.textContent).join('');
      return [
        [s.display === 'grid', '.grid cần display: grid'],
        [cols.length === 3, `Cần 3 cột, hiện có ${cols.length}`],
        [os.length === 6 && Math.max(...os) - Math.min(...os) <= 1, 'Các cột phải bằng nhau (dùng 1fr)'],
        [_px(s.columnGap) >= 10, 'gap tối thiểu 10px'],
        [/@media\s*\(\s*max-width\s*:\s*500px\s*\)/.test(css), 'Thiếu @media (max-width: 500px)']
      ];
    }
  },
  quiz: [
    { q: 'Khi nào dùng Grid thay vì Flexbox?', options: ['Khi cần kiểm soát cả hàng và cột', 'Khi chỉ có một hàng nút', 'Không bao giờ'], a: 0, explain: 'Quy tắc thô: một chiều → flex; hai chiều → grid. Thực tế hay kết hợp cả hai.' },
    { q: '`repeat(auto-fill, minmax(200px, 1fr))` làm gì?', options: ['Luôn 200px', 'Tự nhét nhiều cột nhất có thể, mỗi cột ≥ 200px, giãn đều', 'Lỗi cú pháp'], a: 1, explain: 'Một dòng CSS cho lưới responsive không cần media query.' }
  ],
  cards: [['Đơn vị fr là gì?', 'Một phần của không gian CÒN LẠI trong lưới.'], ['Mobile-first nghĩa là?', 'CSS mặc định cho màn hình nhỏ, dùng @media (min-width) để nâng cấp cho màn lớn.']],
  resources: ['gridgarden', 'csstricks-grid', 'webdev-css', 'frontendmentor']
}
);
