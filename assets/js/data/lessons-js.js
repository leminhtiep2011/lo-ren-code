/* JAVASCRIPT — 7 bài. Trong tests: check(điều_kiện, thông_báo), output() = những gì console.log đã in, _src = mã nguồn học viên.
   Bài DOM dùng trình chạy HTML với check(doc, win). */
LESSONS.push(
{
  id: 'js-01', track: 'js', title: 'JavaScript đầu tiên: biến & kiểu', minutes: 15, xp: 50,
  goals: ['console.log', 'let vs const (và vì sao bỏ var)', 'Kiểu: number, string, boolean, null, undefined', 'Template literal'],
  predict: { lang: 'javascript', code: C`
console.log("5" + 3);
console.log("5" - 3);
console.log(0.1 + 0.2 === 0.3);`, q: 'Ba dòng in ra gì?', options: ['8, 2, true', '"53", 2, false', '"53", "53", true', 'Lỗi'], answer: 1, explain: 'JS tự ép kiểu: + với chuỗi → nối chuỗi; − chỉ dành cho số → "5" thành 5. Còn 0.1 + 0.2 = 0.30000000000000004 do số thực dấu phẩy động (cả Python cũng vậy!).' },
  body: [
    'JavaScript là ngôn ngữ của trình duyệt. Cú pháp khác Python một chút: dùng `{}` thay cho thụt lề, kết thúc câu lệnh bằng `;` (tuỳ chọn nhưng nên có).',
    { code: C`
const ten = "Lan";          // const: không gán lại được — dùng mặc định
let diem = 8;               // let: khi cần gán lại
diem = diem + 1;

console.log(\`\${ten} được \${diem} điểm\`);   // template literal: dấu huyền \` \`
console.log(typeof diem);    // "number" — JS chỉ có MỘT kiểu số
console.log(typeof "hi", typeof true, typeof undefined);

let chua_gan;                // undefined: chưa có giá trị
const trong = null;          // null: cố tình để trống`, lang: 'javascript' },
    { table: [['Python', 'JavaScript'], ['print(x)', 'console.log(x)'], ['f"{x}"', '`${x}`'], ['True / False / None', 'true / false / null'], ['and / or / not', '&& / || / !'], ['==', '=== (luôn dùng ba dấu bằng!)']] },
    { warn: 'Luôn dùng `===` và `!==`. Dấu `==` tự ép kiểu gây kết quả kỳ quặc: `0 == ""` là true, `null == undefined` là true.' }
  ],
  exercise: {
    lang: 'javascript',
    prompt: 'Cho `const gia = 120000` (đồng) và `const soLuong = 3`.\n1. Tạo hằng `tong` = gia × soLuong.\n2. Tạo hằng `coGiamGia` = true nếu tong > 300000.\n3. In ra bằng template literal đúng câu: `Tổng: 360000đ - Giảm giá: true`',
    starter: C`
const gia = 120000;
const soLuong = 3;
`,
    solution: C`
const gia = 120000;
const soLuong = 3;
const tong = gia * soLuong;
const coGiamGia = tong > 300000;
console.log(\`Tổng: \${tong}đ - Giảm giá: \${coGiamGia}\`);`,
    hints: ['const tong = gia * soLuong;', 'console.log(`Tổng: ${tong}đ - Giảm giá: ${coGiamGia}`);'],
    tests: C`
check(typeof tong !== "undefined" && tong === 360000, "tong phải bằng 360000");
check(coGiamGia === true, "coGiamGia phải là true");
check(output().trim() === "Tổng: 360000đ - Giảm giá: true", "Dòng in ra chưa đúng: " + output());
check(_src.includes("\`"), "Hãy dùng template literal (dấu \`)");`
  },
  quiz: [
    { q: 'Nên khai báo biến bằng gì theo mặc định?', options: ['var', 'let', 'const'], a: 2, explain: 'const trước, chỉ dùng let khi thực sự cần gán lại. var có phạm vi kỳ quặc — tránh.' },
    { q: '`"3" * "4"` = ?', options: ['"34"', '12', 'NaN'], a: 1, explain: '* chỉ dành cho số nên JS chuyển cả hai chuỗi thành số.' }
  ],
  cards: [['== vs === trong JS?', '=== so sánh cả giá trị và kiểu, không ép kiểu. Luôn dùng ===.'], ['let vs const?', 'const không gán lại được; let thì được. Mặc định dùng const.']],
  resources: ['javascriptinfo', 'mdn-js', 'fcc']
},
{
  id: 'js-02', track: 'js', title: 'Điều kiện & vòng lặp trong JS', minutes: 15, xp: 50,
  goals: ['if / else if / else, toán tử 3 ngôi', 'for, while, for...of', 'Truthy & falsy'],
  predict: { lang: 'javascript', code: C`
const ds = ["", 0, "0", [], null];
for (const x of ds) {
  console.log(x ? "đúng" : "sai");
}`, q: 'Những giá trị nào in ra "đúng"?', options: ['Không cái nào', '"0" và []', 'Chỉ "0"', 'Chỉ []'], answer: 1, explain: 'Giá trị falsy trong JS: false, 0, "", null, undefined, NaN. Mọi thứ khác đều truthy — kể cả chuỗi "0" và mảng rỗng [] (khác Python!).' },
  body: [
    { code: C`
const gio = 14;
if (gio < 12) {
  console.log("Chào buổi sáng");
} else if (gio < 18) {
  console.log("Chào buổi chiều");
} else {
  console.log("Chào buổi tối");
}

const trangThai = gio < 22 ? "thức" : "ngủ";   // toán tử 3 ngôi: điều_kiện ? A : B

for (let i = 0; i < 3; i++) {     // khởi tạo; điều kiện; bước
  console.log(i);
}
for (const mon of ["phở", "bún"]) console.log(mon);   // duyệt mảng`, lang: 'javascript' }
  ],
  exercise: {
    lang: 'javascript',
    prompt: 'Viết hàm `fizzbuzz(n)` trả về **mảng** gồm n phần tử từ 1 đến n, trong đó số chia hết cho 3 thay bằng `"Fizz"`, cho 5 bằng `"Buzz"`, cho cả hai bằng `"FizzBuzz"`; các số còn lại giữ nguyên **kiểu number**.',
    starter: C`
function fizzbuzz(n) {
  const kq = [];
  for (let i = 1; i <= n; i++) {
    // ...
  }
  return kq;
}

console.log(fizzbuzz(15));`,
    solution: C`
function fizzbuzz(n) {
  const kq = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) kq.push("FizzBuzz");
    else if (i % 3 === 0) kq.push("Fizz");
    else if (i % 5 === 0) kq.push("Buzz");
    else kq.push(i);
  }
  return kq;
}`,
    hints: ['kq.push(giá_trị) thêm vào cuối mảng.', 'Kiểm tra i % 15 === 0 trước.'],
    tests: C`
const r = fizzbuzz(15);
check(Array.isArray(r) && r.length === 15, "Phải trả về mảng 15 phần tử");
check(JSON.stringify(r) === JSON.stringify([1,2,"Fizz",4,"Buzz","Fizz",7,8,"Fizz","Buzz",11,"Fizz",13,14,"FizzBuzz"]), "Kết quả sai: " + JSON.stringify(r));
check(fizzbuzz(0).length === 0, "fizzbuzz(0) phải là []");`
  },
  quiz: [
    { q: 'Giá trị nào là truthy trong JS?', options: ['0', '""', '"false"', 'null'], a: 2, explain: 'Chuỗi không rỗng luôn truthy, kể cả "false".' }
  ],
  cards: [['6 giá trị falsy trong JS?', 'false, 0, "", null, undefined, NaN'], ['Toán tử 3 ngôi?', 'dieu_kien ? giaTriNeuDung : giaTriNeuSai']],
  resources: ['javascriptinfo', 'eloquent']
},
{
  id: 'js-03', track: 'js', title: 'Hàm, arrow function & closure', minutes: 20, xp: 60,
  goals: ['Khai báo hàm 3 cách', 'Tham số mặc định & rest (...args)', 'Hàm là giá trị (first-class)', 'Closure'],
  predict: { lang: 'javascript', code: C`
function taoDemSo() {
  let dem = 0;
  return () => ++dem;
}
const a = taoDemSo();
const b = taoDemSo();
a(); a();
console.log(a(), b());`, q: 'In ra gì?', options: ['3 1', '1 1', '3 3', 'Lỗi vì dem đã biến mất'], answer: 0, explain: 'Closure: hàm con “nhớ” biến dem của lần gọi taoDemSo đã tạo ra nó. a và b mỗi đứa có một dem riêng.' },
  body: [
    { code: C`
function cong(a, b) { return a + b; }            // khai báo hàm
const nhan = function (a, b) { return a * b; };  // biểu thức hàm
const binhPhuong = x => x * x;                   // arrow function, 1 dòng tự return
const chao = (ten = "bạn") => \`Xin chào \${ten}\`; // tham số mặc định
const tongTatCa = (...so) => so.reduce((s, x) => s + x, 0);   // rest

console.log(tongTatCa(1, 2, 3, 4));   // 10

// Hàm là giá trị: truyền hàm vào hàm khác (callback)
const apDung = (f, x) => f(x);
console.log(apDung(binhPhuong, 7));  // 49`, lang: 'javascript' },
    '**Closure** là khi một hàm nhớ các biến ở phạm vi nơi nó được tạo, kể cả sau khi phạm vi đó đã kết thúc. Đây là nền tảng của event handler, React hooks, module…'
  ],
  exercise: {
    lang: 'javascript',
    prompt: '1. Viết arrow function `trungBinh(...so)` trả về trung bình cộng các số truyền vào (0 nếu không có số nào).\n2. Viết `taoNhanVoi(k)` trả về **một hàm** nhân đối số của nó với k. Ví dụ `const gapBa = taoNhanVoi(3); gapBa(5)` → 15.',
    starter: C`
const trungBinh = (...so) => {
  // ...
};

function taoNhanVoi(k) {
  // trả về một hàm
}
`,
    solution: C`
const trungBinh = (...so) => so.length === 0 ? 0 : so.reduce((s, x) => s + x, 0) / so.length;

function taoNhanVoi(k) {
  return x => x * k;
}`,
    hints: ['so là một mảng: dùng so.length và vòng lặp hoặc reduce.', 'return x => x * k;'],
    tests: C`
check(trungBinh(2, 4, 6) === 4, "trungBinh(2,4,6) phải là 4");
check(trungBinh() === 0, "trungBinh() phải là 0");
check(trungBinh(5) === 5, "trungBinh(5) phải là 5");
const g = taoNhanVoi(3);
check(typeof g === "function", "taoNhanVoi phải trả về một hàm");
check(g(5) === 15 && taoNhanVoi(-2)(4) === -8, "Hàm trả về nhân chưa đúng");`
  },
  quiz: [
    { q: '`const f = x => { x * 2 }; f(3)` trả về?', options: ['6', 'undefined'], a: 1, explain: 'Có ngoặc nhọn thì phải viết return. Không ngoặc nhọn: x => x * 2 mới tự return.' }
  ],
  cards: [['Closure là gì?', 'Hàm nhớ các biến của phạm vi nơi nó được tạo, kể cả khi phạm vi đó đã kết thúc.'], ['Arrow function tự return khi nào?', 'Khi thân hàm là một biểu thức, không có ngoặc nhọn {}.']],
  resources: ['javascriptinfo', 'eloquent', 'ydkjs']
},
{
  id: 'js-04', track: 'js', title: 'Mảng: map, filter, reduce', minutes: 20, xp: 70,
  goals: ['Thao tác mảng cơ bản', 'Tư duy biến đổi dữ liệu với map/filter/reduce', 'find, some, every, sort'],
  predict: { lang: 'javascript', code: C`
console.log([10, 1, 3, 20].sort());`, q: 'In ra gì?', options: ['[1, 3, 10, 20]', '[1, 10, 20, 3]', '[20, 10, 3, 1]'], answer: 1, explain: 'Bẫy nổi tiếng: sort() mặc định so sánh như CHUỖI. "10" < "3" vì "1" < "3". Sắp số phải viết .sort((a, b) => a - b).' },
  body: [
    'Ba “siêu năng lực” biến đổi mảng — không vòng lặp thủ công, không biến tạm:',
    { code: C`
const sp = [
  { ten: "Bút", gia: 5000, sl: 10 },
  { ten: "Vở", gia: 12000, sl: 0 },
  { ten: "Thước", gia: 8000, sl: 4 },
];

sp.map(p => p.ten);                         // ["Bút", "Vở", "Thước"]   — biến đổi từng phần tử
sp.filter(p => p.sl > 0);                   // các sản phẩm còn hàng     — lọc
sp.reduce((tong, p) => tong + p.gia * p.sl, 0);   // 82000         — gộp về một giá trị

sp.find(p => p.gia > 6000);                 // {ten:"Vở", ...}  phần tử ĐẦU TIÊN thoả
sp.some(p => p.sl === 0);                   // true — có ít nhất một?
sp.every(p => p.gia > 1000);                // true — tất cả?
[...sp].sort((a, b) => a.gia - b.gia);      // sắp xếp tăng theo giá (sao chép trước!)

// Xâu chuỗi
sp.filter(p => p.sl > 0).map(p => p.ten.toUpperCase());   // ["BÚT", "THƯỚC"]`, lang: 'javascript' },
    { tip: 'Cách nhớ reduce: “tôi có một cái giỏ (acc), đi qua từng món, mỗi lần quyết định giỏ mới trông thế nào”.' }
  ],
  exercise: {
    lang: 'javascript',
    prompt: 'Cho mảng giỏ hàng `gio`. Viết:\n1. `tongTien(gio)` — tổng `gia × sl` của tất cả món.\n2. `tenMonDat(gio, nguong)` — mảng tên các món có `gia` > nguong, sắp xếp theo giá **giảm dần**.\n\nHãy dùng reduce, filter, sort, map — không dùng vòng for!',
    starter: C`
const gio = [
  { ten: "Trà sữa", gia: 35000, sl: 2 },
  { ten: "Bánh mì", gia: 20000, sl: 1 },
  { ten: "Cà phê", gia: 45000, sl: 1 },
];

const tongTien = (gio) => 0;
const tenMonDat = (gio, nguong) => [];

console.log(tongTien(gio), tenMonDat(gio, 25000));`,
    solution: C`
const gio = [
  { ten: "Trà sữa", gia: 35000, sl: 2 },
  { ten: "Bánh mì", gia: 20000, sl: 1 },
  { ten: "Cà phê", gia: 45000, sl: 1 },
];

const tongTien = (gio) => gio.reduce((t, m) => t + m.gia * m.sl, 0);
const tenMonDat = (gio, nguong) =>
  gio.filter(m => m.gia > nguong).sort((a, b) => b.gia - a.gia).map(m => m.ten);`,
    hints: ['gio.reduce((t, m) => t + m.gia * m.sl, 0)', 'filter → sort((a, b) => b.gia - a.gia) → map(m => m.ten)'],
    tests: C`
check(tongTien(gio) === 135000, "tongTien phải là 135000, nhận " + tongTien(gio));
check(tongTien([]) === 0, "Giỏ rỗng phải là 0");
check(JSON.stringify(tenMonDat(gio, 25000)) === '["Cà phê","Trà sữa"]', "tenMonDat sai: " + JSON.stringify(tenMonDat(gio, 25000)));
check(gio[0].ten === "Trà sữa", "Không được làm thay đổi thứ tự mảng gốc");
check(!/for\s*\(/.test(_src), "Thử lại không dùng vòng for nhé!");`
  },
  quiz: [
    { q: 'Hàm nào trả về mảng CÓ CÙNG độ dài với mảng gốc?', options: ['filter', 'map', 'reduce', 'find'], a: 1, explain: 'map biến đổi 1-1.' },
    { q: '.sort() có làm thay đổi mảng gốc?', options: ['Có', 'Không'], a: 0, explain: 'sort sửa tại chỗ. Dùng [...arr].sort() hoặc arr.toSorted() để giữ nguyên bản gốc.' }
  ],
  cards: [['map / filter / reduce làm gì?', 'map: biến đổi từng phần tử. filter: giữ phần tử thoả điều kiện. reduce: gộp mảng thành một giá trị.'], ['Sắp xếp số tăng dần trong JS?', 'arr.sort((a, b) => a - b)']],
  resources: ['javascriptinfo', 'mdn-js', 'jschallenger']
},
{
  id: 'js-05', track: 'js', title: 'Object, destructuring & JSON', minutes: 20, xp: 60,
  goals: ['Tạo & truy cập object', 'Destructuring và spread', 'JSON.stringify / JSON.parse', 'Nhóm dữ liệu'],
  predict: { lang: 'javascript', code: C`
const a = { x: 1, y: { z: 2 } };
const b = { ...a };
b.x = 100;
b.y.z = 200;
console.log(a.x, a.y.z);`, q: 'In ra gì?', options: ['1 2', '100 200', '1 200', '100 2'], answer: 2, explain: 'Spread chỉ sao chép NÔNG: x được sao chép, nhưng b.y và a.y vẫn trỏ cùng một object. Muốn sao chép sâu: structuredClone(a).' },
  body: [
    { code: C`
const hs = { ten: "Minh", lop: "11A", diem: { toan: 9, van: 7 } };
console.log(hs.ten, hs["lop"], hs.diem.toan);

const { ten, diem: { toan } } = hs;          // destructuring
const [dau, ...conLai] = [1, 2, 3, 4];        // dau = 1, conLai = [2, 3, 4]

const capNhat = { ...hs, lop: "12A" };        // spread: sao chép + ghi đè
Object.keys(hs);      // ["ten", "lop", "diem"]
Object.entries(hs);   // [["ten","Minh"], ...]

const chuoi = JSON.stringify(hs);             // object → chuỗi (gửi qua mạng, lưu localStorage)
const lai = JSON.parse(chuoi);                // chuỗi → object`, lang: 'javascript' },
    { tip: 'JSON là “ngôn ngữ chung” của web: API trả về JSON, file cấu hình là JSON, localStorage lưu JSON.' }
  ],
  exercise: {
    lang: 'javascript',
    prompt: 'Viết `nhomTheoLop(ds)` nhận mảng học sinh `{ ten, lop }`, trả về object nhóm tên theo lớp:\n```\nnhomTheoLop([{ten:"An",lop:"10A"},{ten:"Bình",lop:"10B"},{ten:"Chi",lop:"10A"}])\n→ { "10A": ["An", "Chi"], "10B": ["Bình"] }\n```',
    starter: C`
function nhomTheoLop(ds) {
  const kq = {};
  for (const { ten, lop } of ds) {
    // ...
  }
  return kq;
}`,
    solution: C`
function nhomTheoLop(ds) {
  const kq = {};
  for (const { ten, lop } of ds) {
    if (!kq[lop]) kq[lop] = [];
    kq[lop].push(ten);
  }
  return kq;
}`,
    hints: ['Nếu kq[lop] chưa có thì tạo mảng rỗng.', 'kq[lop].push(ten)'],
    tests: C`
const r = nhomTheoLop([{ten:"An",lop:"10A"},{ten:"Bình",lop:"10B"},{ten:"Chi",lop:"10A"}]);
check(JSON.stringify(r) === '{"10A":["An","Chi"],"10B":["Bình"]}', "Kết quả sai: " + JSON.stringify(r));
check(JSON.stringify(nhomTheoLop([])) === "{}", "Mảng rỗng phải trả {}");`
  },
  quiz: [
    { q: '`const { a = 5 } = {}`, a bằng?', options: ['undefined', '5', 'Lỗi'], a: 1, explain: 'Destructuring hỗ trợ giá trị mặc định.' }
  ],
  cards: [['Sao chép nông vs sâu?', 'Nông ({...obj}): object lồng bên trong vẫn dùng chung. Sâu (structuredClone): sao chép toàn bộ.'], ['Object ↔ chuỗi JSON?', 'JSON.stringify(obj) và JSON.parse(chuoi)']],
  resources: ['javascriptinfo', 'mdn-js']
},
{
  id: 'js-06', track: 'js', title: 'DOM & sự kiện: trang web biết phản ứng', minutes: 25, xp: 80,
  goals: ['Chọn phần tử với querySelector', 'Thay đổi nội dung, class, style', 'Lắng nghe sự kiện với addEventListener', 'Tạo phần tử mới'],
  predict: { lang: 'html', code: C`
<button id="b">Bấm</button>
<script>
  document.querySelector("#b").addEventListener("click", () => {
    document.querySelector("#b").textContent += "!";
  });
</script>`, q: 'Bấm nút 3 lần, chữ trên nút là gì?', options: ['Bấm!', 'Bấm!!!', 'Bấm'], answer: 1, explain: 'Mỗi lần click, hàm xử lý chạy một lần và nối thêm "!".' },
  body: [
    '**DOM** (Document Object Model) là cây đối tượng trình duyệt tạo ra từ HTML. JavaScript sửa cây này → trang thay đổi ngay lập tức.',
    { code: C`
const tieuDe = document.querySelector("h1");        // phần tử đầu tiên khớp
const tatCaNut = document.querySelectorAll(".nut");  // tất cả

tieuDe.textContent = "Nội dung mới";
tieuDe.classList.add("noi-bat");        // thêm class (style bằng CSS — cách tốt nhất)
tieuDe.classList.toggle("an");          // bật/tắt
tieuDe.style.color = "tomato";

const li = document.createElement("li");   // tạo phần tử mới
li.textContent = "Việc mới";
document.querySelector("ul").append(li);

document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();                   // chặn tải lại trang
  const giaTri = e.target.elements.viec.value;
});`, lang: 'javascript' },
    { warn: 'Đừng dùng `innerHTML` với dữ liệu người dùng nhập — kẻ xấu có thể chèn mã độc (XSS). Dùng `textContent`.' }
  ],
  exercise: {
    lang: 'html',
    prompt: 'Làm bộ đếm:\n- Bấm `#tang` → số trong `#dem` tăng 1\n- Bấm `#giam` → giảm 1, nhưng **không xuống dưới 0**\n- Khi số ≥ 5, thêm class `nong` vào `#dem` (khi < 5 thì bỏ class)\n\nBộ chấm sẽ tự bấm nút để kiểm tra.',
    starter: C`
<style>
  #dem { font-size: 48px; font-family: monospace; }
  .nong { color: #ff4d2e; }
</style>

<p id="dem">0</p>
<button id="giam">−</button>
<button id="tang">+</button>

<script>
  let so = 0;
  const hienThi = document.querySelector("#dem");
  // viết tiếp...
</script>`,
    solution: C`
<style>
  #dem { font-size: 48px; font-family: monospace; }
  .nong { color: #ff4d2e; }
</style>

<p id="dem">0</p>
<button id="giam">−</button>
<button id="tang">+</button>

<script>
  let so = 0;
  const hienThi = document.querySelector("#dem");
  function capNhat() {
    hienThi.textContent = so;
    hienThi.classList.toggle("nong", so >= 5);
  }
  document.querySelector("#tang").addEventListener("click", () => { so++; capNhat(); });
  document.querySelector("#giam").addEventListener("click", () => { if (so > 0) so--; capNhat(); });
</script>`,
    hints: ['document.querySelector("#tang").addEventListener("click", () => { ... })', 'Viết một hàm capNhat() dùng chung cho cả hai nút.', 'classList.toggle("nong", so >= 5) — tham số thứ 2 ép bật/tắt.'],
    check: (doc) => {
      const t = doc.querySelector('#tang'), g = doc.querySelector('#giam'), d = doc.querySelector('#dem');
      if (!t || !g || !d) return [[false, 'Thiếu #tang, #giam hoặc #dem']];
      const val = () => d.textContent.trim();
      g.click(); const r0 = val();
      for (let i = 0; i < 3; i++) t.click(); const r3 = val(); const c3 = d.classList.contains('nong');
      t.click(); t.click(); const r5 = val(); const c5 = d.classList.contains('nong');
      g.click(); const r4 = val(); const c4 = d.classList.contains('nong');
      return [
        [r0 === '0', 'Bấm giảm khi đang 0 thì phải giữ 0'],
        [r3 === '3', 'Bấm tăng 3 lần phải ra 3, đang là ' + r3],
        [r5 === '5' && c5, 'Đến 5 phải có class "nong"'],
        [!c3, 'Khi < 5 không được có class "nong"'],
        [r4 === '4' && !c4, 'Giảm về 4 phải bỏ class "nong"']
      ];
    }
  },
  quiz: [
    { q: 'Vì sao gọi e.preventDefault() trong sự kiện submit?', options: ['Để form không tải lại trang', 'Để xoá form', 'Để gửi nhanh hơn'], a: 0, explain: 'Hành vi mặc định của form là gửi đi và tải lại trang.' },
    { q: 'An toàn hơn khi chèn chữ người dùng nhập?', options: ['innerHTML', 'textContent'], a: 1, explain: 'textContent coi mọi thứ là chữ thuần, không thực thi HTML/script.' }
  ],
  cards: [['Chọn phần tử DOM?', 'document.querySelector(css) / querySelectorAll(css)'], ['Lắng nghe sự kiện?', 'el.addEventListener("click", handler)']],
  resources: ['javascriptinfo', 'javascript30', 'mdn-js']
},
{
  id: 'js-07', track: 'js', title: 'Bất đồng bộ: Promise, async/await, fetch', minutes: 25, xp: 80,
  goals: ['Hiểu vì sao cần bất đồng bộ', 'Promise và async/await', 'Xử lý lỗi với try/catch', 'Gọi API với fetch'],
  predict: { lang: 'javascript', code: C`
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`, q: 'Thứ tự in ra?', options: ['A B C D', 'A D C B', 'A D B C', 'A C D B'], answer: 1, explain: 'Code đồng bộ chạy trước (A, D). Sau đó hàng đợi microtask (Promise → C) được ưu tiên hơn macrotask (setTimeout → B). Đây là “event loop”.' },
  body: [
    'Tải dữ liệu từ mạng mất thời gian. Nếu JS đứng chờ, cả trang bị đơ. Thay vào đó JS **hẹn**: “khi nào có dữ liệu thì gọi lại tôi” — đó là **Promise**.',
    { code: C`
// Cách hiện đại: async/await — đọc như code tuần tự
async function layThoiTiet(lat, lon) {
  try {
    const url = \`https://api.open-meteo.com/v1/forecast?latitude=\${lat}&longitude=\${lon}&current_weather=true\`;
    const res = await fetch(url);              // chờ phản hồi
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();             // chờ đọc JSON
    return data.current_weather.temperature;
  } catch (loi) {
    console.error("Không tải được:", loi.message);
    return null;
  }
}

// Chạy song song nhiều việc
const [hn, hcm] = await Promise.all([layThoiTiet(21.03, 105.85), layThoiTiet(10.82, 106.63)]);`, lang: 'javascript' },
    { tip: 'Mở tab Network trong DevTools (F12) để xem từng request bay đi bay về.' }
  ],
  exercise: {
    lang: 'javascript',
    prompt: 'Cho sẵn hàm giả lập server `layNguoiDung(id)` (trả về Promise, mất 50ms; id ≤ 0 thì bị từ chối).\n\nViết `async function layTenNhieu(ids)` trả về mảng tên tương ứng, chạy **song song** bằng `Promise.all`. Nếu có lỗi, trả về mảng rỗng `[]`.',
    starter: C`
function layNguoiDung(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) reject(new Error("id không hợp lệ"));
      else resolve({ id, ten: "Người " + id });
    }, 50);
  });
}

async function layTenNhieu(ids) {
  // ...
}`,
    solution: C`
function layNguoiDung(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) reject(new Error("id không hợp lệ"));
      else resolve({ id, ten: "Người " + id });
    }, 50);
  });
}

async function layTenNhieu(ids) {
  try {
    const ds = await Promise.all(ids.map(layNguoiDung));
    return ds.map(u => u.ten);
  } catch {
    return [];
  }
}`,
    hints: ['ids.map(layNguoiDung) cho ra mảng Promise.', 'const ds = await Promise.all(...)', 'Bọc trong try/catch, catch thì return [].'],
    tests: C`
const t0 = Date.now();
const r = await layTenNhieu([1, 2, 3, 4, 5]);
const dt = Date.now() - t0;
check(JSON.stringify(r) === '["Người 1","Người 2","Người 3","Người 4","Người 5"]', "Kết quả sai: " + JSON.stringify(r));
check(dt < 200, "Chưa chạy song song (mất " + dt + "ms). Dùng Promise.all!");
const r2 = await layTenNhieu([1, -1]);
check(Array.isArray(r2) && r2.length === 0, "Khi có lỗi phải trả []");`
  },
  quiz: [
    { q: '`await` dùng được ở đâu?', options: ['Bất cứ đâu', 'Trong hàm async (hoặc top-level của module)'], a: 1, explain: 'await tạm dừng hàm async cho tới khi Promise hoàn tất.' },
    { q: 'Promise.all bị từ chối khi nào?', options: ['Khi tất cả thất bại', 'Ngay khi MỘT Promise thất bại'], a: 1, explain: 'Muốn lấy kết quả của tất cả dù thành hay bại: Promise.allSettled.' }
  ],
  cards: [['Microtask vs macrotask chạy thứ tự nào?', 'Code đồng bộ → microtask (Promise) → macrotask (setTimeout).'], ['Chạy nhiều Promise song song?', 'await Promise.all([p1, p2, ...])']],
  resources: ['javascriptinfo', 'mdn-js', 'fso']
}
);
