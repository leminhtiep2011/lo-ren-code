/* SQL (SQLite chạy trong trình duyệt) + GIT (bài khái niệm).
   SQL: kết quả câu lệnh cuối của học viên được so với kết quả của lời giải. Nếu có `verify`, chạy verify sau code học viên để so. */
window.SQL_SCHOOL = C`
CREATE TABLE lop (id INTEGER PRIMARY KEY, ten TEXT, gvcn TEXT);
CREATE TABLE hoc_sinh (id INTEGER PRIMARY KEY, ten TEXT, lop_id INTEGER REFERENCES lop(id), nam_sinh INTEGER, thanh_pho TEXT);
CREATE TABLE diem (hs_id INTEGER REFERENCES hoc_sinh(id), mon TEXT, diem REAL);
INSERT INTO lop VALUES (1,'10A','Cô Hạnh'),(2,'10B','Thầy Nam'),(3,'11A','Cô Mai');
INSERT INTO hoc_sinh VALUES
 (1,'An',1,2010,'Hà Nội'),(2,'Bình',1,2010,'Hải Phòng'),(3,'Chi',2,2010,'Hà Nội'),
 (4,'Dũng',2,2009,'Đà Nẵng'),(5,'Em',3,2009,'Hà Nội'),(6,'Giang',3,2009,'Huế'),
 (7,'Hoa',1,2010,'Đà Nẵng'),(8,'Khánh',NULL,2011,'Cần Thơ');
INSERT INTO diem VALUES
 (1,'Toán',8.5),(1,'Văn',7),(2,'Toán',6),(2,'Văn',8),(3,'Toán',9.5),(3,'Văn',9),
 (4,'Toán',5.5),(4,'Văn',6.5),(5,'Toán',7),(5,'Văn',8.5),(6,'Toán',9),(6,'Văn',6),(7,'Toán',10),(7,'Văn',7.5);`;

LESSONS.push(
{
  id: 'sql-01', track: 'sql', title: 'SELECT & WHERE: hỏi dữ liệu', minutes: 15, xp: 50,
  goals: ['Bảng, hàng, cột', 'SELECT cột FROM bảng', 'Lọc với WHERE, AND/OR, IN, LIKE, IS NULL'],
  predict: { lang: 'sql', code: C`
SELECT ten FROM hoc_sinh WHERE lop_id = NULL;`, q: 'Học sinh Khánh có lop_id là NULL. Truy vấn trả về gì?', options: ['Khánh', 'Không hàng nào', 'Lỗi'], answer: 1, explain: 'NULL nghĩa là “không biết” — so sánh bất cứ thứ gì với NULL bằng = đều cho “không biết”, không phải đúng. Phải viết WHERE lop_id IS NULL.' },
  body: [
    'Cơ sở dữ liệu quan hệ lưu dữ liệu thành các **bảng** (như sheet Excel): mỗi **hàng** là một bản ghi, mỗi **cột** là một thuộc tính. SQL là ngôn ngữ để **hỏi** dữ liệu — bạn mô tả CÁI GÌ muốn lấy, CSDL tự lo CÁCH lấy.',
    'Bài học dùng CSDL trường học có 3 bảng: `lop(id, ten, gvcn)`, `hoc_sinh(id, ten, lop_id, nam_sinh, thanh_pho)`, `diem(hs_id, mon, diem)`. Hãy thử `SELECT * FROM hoc_sinh;` trong khung thực hành để xem.',
    { code: C`
SELECT * FROM hoc_sinh;                              -- mọi cột
SELECT ten, nam_sinh FROM hoc_sinh;                  -- chọn cột
SELECT ten FROM hoc_sinh WHERE thanh_pho = 'Hà Nội'; -- lọc (chuỗi dùng nháy ĐƠN)
SELECT ten FROM hoc_sinh WHERE nam_sinh = 2010 AND thanh_pho <> 'Hà Nội';
SELECT ten FROM hoc_sinh WHERE thanh_pho IN ('Huế', 'Đà Nẵng');
SELECT ten FROM hoc_sinh WHERE ten LIKE 'B%';        -- bắt đầu bằng B (% = chuỗi bất kỳ)
SELECT ten FROM hoc_sinh WHERE lop_id IS NULL;`, lang: 'sql' },
    { tip: 'Từ khoá SQL không phân biệt hoa thường, nhưng quy ước viết HOA để dễ đọc.' }
  ],
  exercise: {
    lang: 'sql', setup: SQL_SCHOOL,
    prompt: 'Lấy **tên và thành phố** của các học sinh sinh năm **2010** sống ở **Hà Nội hoặc Đà Nẵng**.',
    starter: C`
SELECT ...
`,
    solution: C`
SELECT ten, thanh_pho FROM hoc_sinh
WHERE nam_sinh = 2010 AND thanh_pho IN ('Hà Nội', 'Đà Nẵng');`,
    hints: ['SELECT ten, thanh_pho FROM hoc_sinh WHERE ...', 'Kết hợp: nam_sinh = 2010 AND thanh_pho IN (...)']
  },
  quiz: [
    { q: 'Kiểm tra giá trị rỗng trong SQL?', options: ['= NULL', 'IS NULL', "= ''"], a: 1, explain: 'Luôn dùng IS NULL / IS NOT NULL.' },
    { q: "`LIKE '%an'` khớp với?", options: ['Bắt đầu bằng an', 'Kết thúc bằng an', 'Chứa an ở bất kỳ đâu'], a: 1, explain: '% đứng trước = phần đầu tuỳ ý.' }
  ],
  cards: [['Cú pháp truy vấn cơ bản?', 'SELECT cot FROM bang WHERE dieu_kien;'], ['Kiểm tra NULL?', 'IS NULL / IS NOT NULL (không dùng =)']],
  resources: ['sqlbolt', 'sqlzoo', 'cs50sql']
},
{
  id: 'sql-02', track: 'sql', title: 'Sắp xếp, gom nhóm & thống kê', minutes: 20, xp: 60,
  goals: ['ORDER BY, LIMIT', 'Hàm gộp COUNT, SUM, AVG, MIN, MAX', 'GROUP BY và HAVING'],
  predict: { lang: 'sql', code: C`
SELECT thanh_pho, COUNT(*) AS so_hs
FROM hoc_sinh
GROUP BY thanh_pho
HAVING COUNT(*) >= 2;`, q: 'Trả về mấy hàng?', options: ['8', '5', '2'], answer: 2, explain: 'Nhóm theo thành phố: Hà Nội 3, Đà Nẵng 2, các nơi khác 1. HAVING lọc NHÓM (sau khi gộp) → còn 2 hàng.' },
  body: [
    { code: C`
SELECT ten, nam_sinh FROM hoc_sinh ORDER BY nam_sinh DESC, ten ASC LIMIT 3;

SELECT COUNT(*) FROM hoc_sinh;                          -- đếm số hàng
SELECT AVG(diem), MAX(diem) FROM diem WHERE mon = 'Toán';

SELECT mon, ROUND(AVG(diem), 2) AS tb      -- AS: đặt tên cột
FROM diem
GROUP BY mon;                              -- mỗi môn một hàng

SELECT hs_id, AVG(diem) AS tb
FROM diem
GROUP BY hs_id
HAVING AVG(diem) >= 8;                     -- WHERE lọc HÀNG, HAVING lọc NHÓM`, lang: 'sql' },
    { table: [['Thứ tự VIẾT', 'Thứ tự CSDL THỰC HIỆN'], ['SELECT', '1. FROM'], ['FROM', '2. WHERE'], ['WHERE', '3. GROUP BY'], ['GROUP BY', '4. HAVING'], ['HAVING', '5. SELECT'], ['ORDER BY / LIMIT', '6. ORDER BY / LIMIT']] }
  ],
  exercise: {
    lang: 'sql', setup: SQL_SCHOOL, ordered: true,
    prompt: 'Với mỗi học sinh (theo `hs_id`) trong bảng `diem`, tính **điểm trung bình** (đặt tên cột `tb`, làm tròn 2 chữ số). Chỉ lấy học sinh có tb ≥ 7, sắp xếp **giảm dần** theo tb; nếu bằng nhau thì theo `hs_id` tăng dần.',
    starter: C`
SELECT hs_id, ...
FROM diem
`,
    solution: C`
SELECT hs_id, ROUND(AVG(diem), 2) AS tb
FROM diem
GROUP BY hs_id
HAVING AVG(diem) >= 7
ORDER BY tb DESC, hs_id;`,
    hints: ['GROUP BY hs_id', 'HAVING AVG(diem) >= 7', 'ORDER BY tb DESC, hs_id']
  },
  quiz: [
    { q: 'Lọc theo kết quả của COUNT() dùng mệnh đề nào?', options: ['WHERE', 'HAVING'], a: 1, explain: 'WHERE chạy trước khi gom nhóm nên chưa biết COUNT.' }
  ],
  cards: [['WHERE vs HAVING?', 'WHERE lọc từng hàng trước khi gom nhóm; HAVING lọc nhóm sau khi gom.'], ['Thứ tự thực thi SQL?', 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT']],
  resources: ['sqlbolt', 'selectstar', 'sqlmystery']
},
{
  id: 'sql-03', track: 'sql', title: 'JOIN: nối các bảng', minutes: 25, xp: 80,
  goals: ['Khoá chính & khoá ngoại', 'INNER JOIN', 'LEFT JOIN và trường hợp thiếu dữ liệu', 'Bí danh bảng'],
  predict: { lang: 'sql', code: C`
SELECT hs.ten, l.ten
FROM hoc_sinh hs
JOIN lop l ON hs.lop_id = l.id;`, q: 'Có 8 học sinh, một người (Khánh) chưa có lớp. Truy vấn trả về mấy hàng?', options: ['8', '7', '3'], answer: 1, explain: 'INNER JOIN chỉ giữ các hàng khớp ở CẢ HAI bảng. Khánh có lop_id NULL nên bị loại. Muốn giữ: LEFT JOIN.' },
  body: [
    'Dữ liệu được tách thành nhiều bảng để không lặp lại (chuẩn hoá). `hoc_sinh.lop_id` là **khoá ngoại** trỏ tới `lop.id` (**khoá chính**). JOIN ghép chúng lại.',
    { code: C`
-- INNER JOIN: chỉ các cặp khớp
SELECT hs.ten, l.ten AS lop, l.gvcn
FROM hoc_sinh AS hs
JOIN lop AS l ON hs.lop_id = l.id;

-- LEFT JOIN: giữ MỌI hàng bên trái, bên phải thiếu thì NULL
SELECT hs.ten, l.ten AS lop
FROM hoc_sinh hs
LEFT JOIN lop l ON hs.lop_id = l.id;

-- Nối 3 bảng + gom nhóm: điểm TB mỗi lớp
SELECT l.ten, ROUND(AVG(d.diem), 2) AS tb
FROM diem d
JOIN hoc_sinh hs ON d.hs_id = hs.id
JOIN lop l ON hs.lop_id = l.id
GROUP BY l.ten;`, lang: 'sql' }
  ],
  exercise: {
    lang: 'sql', setup: SQL_SCHOOL, ordered: true,
    prompt: 'Liệt kê **tên học sinh**, **tên lớp** (cột `lop`) và **điểm Toán** (cột `toan`) của những học sinh có điểm Toán ≥ 8, sắp xếp theo điểm Toán giảm dần.',
    starter: C`
SELECT hs.ten, l.ten AS lop, d.diem AS toan
FROM hoc_sinh hs
`,
    solution: C`
SELECT hs.ten, l.ten AS lop, d.diem AS toan
FROM hoc_sinh hs
JOIN lop l ON hs.lop_id = l.id
JOIN diem d ON d.hs_id = hs.id
WHERE d.mon = 'Toán' AND d.diem >= 8
ORDER BY d.diem DESC;`,
    hints: ['JOIN lop l ON hs.lop_id = l.id', "JOIN diem d ON d.hs_id = hs.id rồi WHERE d.mon = 'Toán'"]
  },
  quiz: [
    { q: 'Muốn liệt kê cả học sinh chưa có lớp, dùng?', options: ['INNER JOIN', 'LEFT JOIN (hoc_sinh bên trái)'], a: 1, explain: 'LEFT JOIN giữ toàn bộ bảng bên trái.' }
  ],
  cards: [['INNER JOIN vs LEFT JOIN?', 'INNER: chỉ hàng khớp ở cả hai bảng. LEFT: giữ mọi hàng bảng trái, thiếu thì NULL.'], ['Khoá ngoại là gì?', 'Cột trỏ tới khoá chính của bảng khác, tạo quan hệ giữa các bảng.']],
  resources: ['sqlbolt', 'sqlzoo', 'pgexercises']
},
{
  id: 'sql-04', track: 'sql', title: 'Tạo bảng & thay đổi dữ liệu', minutes: 20, xp: 70,
  goals: ['CREATE TABLE với ràng buộc', 'INSERT, UPDATE, DELETE', 'Cẩn trọng: luôn có WHERE', 'Biết SQL injection là gì'],
  predict: { lang: 'sql', code: C`
UPDATE diem SET diem = diem + 1;`, q: 'Câu lệnh này làm gì?', options: ['Cộng 1 điểm cho một hàng', 'Cộng 1 điểm cho TẤT CẢ các hàng', 'Lỗi vì thiếu WHERE'], answer: 1, explain: 'Không có WHERE = áp dụng cho MỌI hàng. Đây là cách người ta vô tình phá dữ liệu production. Luôn viết WHERE trước, chạy SELECT với WHERE đó để kiểm tra, rồi mới UPDATE.' },
  body: [
    { code: C`
CREATE TABLE sach (
  id INTEGER PRIMARY KEY,            -- tự tăng trong SQLite
  tieu_de TEXT NOT NULL,
  tac_gia TEXT,
  nam INTEGER CHECK (nam > 0),
  isbn TEXT UNIQUE
);

INSERT INTO sach (tieu_de, tac_gia, nam) VALUES ('Dế Mèn phiêu lưu ký', 'Tô Hoài', 1941);
UPDATE sach SET nam = 1942 WHERE id = 1;
DELETE FROM sach WHERE nam < 1900;`, lang: 'sql' },
    { warn: '**SQL injection:** đừng bao giờ ghép chuỗi người dùng nhập vào câu SQL (`"... WHERE ten = \'" + input + "\'"`). Luôn dùng tham số: `cur.execute("SELECT * FROM sach WHERE id = ?", (id,))`.' }
  ],
  exercise: {
    lang: 'sql', setup: SQL_SCHOOL,
    verify: 'SELECT hs_id, mon, diem FROM diem ORDER BY hs_id, mon;',
    prompt: 'Thực hiện lần lượt:\n1. Thêm điểm cho học sinh Khánh (id 8): Toán 8, Văn 7.5\n2. Phúc khảo: tăng điểm **Văn** của học sinh **id 4** thêm 1\n3. Xoá mọi điểm **dưới 6**\n\nBộ chấm sẽ so sánh toàn bộ bảng `diem` sau khi bạn chạy.',
    starter: C`
-- 1. INSERT

-- 2. UPDATE

-- 3. DELETE
`,
    solution: C`
INSERT INTO diem VALUES (8, 'Toán', 8), (8, 'Văn', 7.5);
UPDATE diem SET diem = diem + 1 WHERE hs_id = 4 AND mon = 'Văn';
DELETE FROM diem WHERE diem < 6;`,
    hints: ["INSERT INTO diem VALUES (8, 'Toán', 8), (8, 'Văn', 7.5);", "UPDATE ... WHERE hs_id = 4 AND mon = 'Văn'"]
  },
  quiz: [
    { q: 'Cách chống SQL injection?', options: ['Lọc ký tự nháy', 'Câu lệnh có tham số (prepared statement)', 'Dùng NoSQL'], a: 1, explain: 'Tham số hoá tách dữ liệu khỏi câu lệnh hoàn toàn.' }
  ],
  cards: [['Thói quen an toàn trước UPDATE/DELETE?', 'Chạy SELECT với cùng WHERE trước để xem sẽ ảnh hưởng hàng nào.'], ['Chống SQL injection?', 'Dùng câu lệnh tham số hoá (?), không ghép chuỗi.']],
  resources: ['cs50sql', 'sqlite', 'portswigger']
},
{
  id: 'git-01', track: 'git', title: 'Git: cỗ máy thời gian cho code', minutes: 15, xp: 50,
  goals: ['Repository, commit, staging area', 'Quy trình add → commit', 'Xem lịch sử, quay lại phiên bản cũ'],
  body: [
    'Bạn đã từng có file `baitap_final_v2_THAT_SU_FINAL.docx`? Git giải quyết chuyện đó: mỗi **commit** là một bức ảnh chụp toàn bộ dự án tại một thời điểm, kèm lời mô tả. Bạn có thể quay lại bất kỳ ảnh nào.',
    { h: 'Ba khu vực của Git' },
    { table: [['Khu vực', 'Là gì', 'Lệnh đưa vào'], ['Working directory', 'Các file bạn đang sửa', '(sửa file)'], ['Staging area', 'Những thay đổi chuẩn bị chụp', 'git add'], ['Repository', 'Lịch sử các commit', 'git commit']] },
    { code: C`
git init                       # biến thư mục thành repo
git status                     # đang có gì thay đổi? (dùng liên tục!)
git add index.html             # đưa 1 file vào staging
git add .                      # đưa mọi thay đổi vào staging
git commit -m "Thêm trang chủ" # chụp ảnh
git log --oneline              # xem lịch sử
git diff                       # xem chính xác dòng nào đã đổi
git restore file.py            # huỷ thay đổi chưa commit của file
git checkout a1b2c3d           # du hành về commit cũ (xem thôi)`, lang: 'bash' },
    { tip: 'Commit nhỏ và thường xuyên, mỗi commit một ý. Viết message ở thể mệnh lệnh: “Sửa lỗi đăng nhập” thay vì “đã sửa vài thứ”.' },
    { warn: 'Đừng bao giờ commit mật khẩu, khoá API, file .env. Thêm chúng vào `.gitignore`. Một khi đã lên GitHub công khai, coi như đã lộ.' }
  ],
  quiz: [
    { q: 'Bạn sửa 3 file nhưng chỉ muốn commit 1 file. Làm sao?', options: ['git commit -a', 'git add file_do rồi git commit', 'Không làm được'], a: 1, explain: 'Staging area tồn tại chính để bạn chọn lọc nội dung từng commit.' },
    { q: 'Lệnh nào cho biết file nào đã thay đổi, file nào đã staged?', options: ['git log', 'git status', 'git init'], a: 1, explain: 'git status — hãy gõ nó mọi lúc.' },
    { q: 'Lỡ commit file chứa API key lên GitHub công khai. Việc quan trọng NHẤT?', options: ['Xoá file và commit lại', 'Thu hồi (revoke) key đó ngay lập tức', 'Đổi tên repo'], a: 1, explain: 'Lịch sử Git vẫn còn key, và bot quét GitHub chỉ mất vài giây. Thu hồi key trước, dọn lịch sử sau.' }
  ],
  cards: [['3 khu vực của Git?', 'Working directory → (git add) → Staging area → (git commit) → Repository'], ['File để Git bỏ qua?', '.gitignore']],
  resources: ['learngitbranching', 'progit', 'missing', 'ohshitgit']
},
{
  id: 'git-02', track: 'git', title: 'Branch, GitHub & pull request', minutes: 20, xp: 60,
  goals: ['Tạo và chuyển nhánh', 'Merge và xử lý xung đột', 'push / pull với GitHub', 'Quy trình pull request'],
  body: [
    '**Nhánh (branch)** là một dòng thời gian song song: thử nghiệm tính năng mới mà không làm hỏng bản chính (`main`). Xong thì **merge** về.',
    { code: C`
git switch -c tinh-nang-dang-nhap   # tạo nhánh mới và chuyển sang
# ... sửa code, add, commit ...
git switch main                     # về nhánh chính
git merge tinh-nang-dang-nhap       # gộp nhánh vào main
git branch -d tinh-nang-dang-nhap   # xoá nhánh đã gộp

# Làm việc với GitHub
git remote add origin https://github.com/ban/du-an.git
git push -u origin main             # đẩy lên lần đầu
git pull                            # kéo thay đổi mới về`, lang: 'bash' },
    { h: 'Xung đột (conflict) — không đáng sợ' },
    { code: C`
<<<<<<< HEAD
<h1>Chào mừng</h1>
=======
<h1>Xin chào các bạn</h1>
>>>>>>> tinh-nang-moi`, lang: 'text' },
    'Hai nhánh sửa cùng một dòng → Git hỏi bạn chọn. Sửa file thành nội dung đúng, xoá các dấu `<<<<` `====` `>>>>`, rồi `git add` + `git commit`.',
    { h: 'Quy trình Pull Request (cách mọi team làm việc)' },
    { ul: ['Tạo nhánh từ main → code → commit → push nhánh lên GitHub', 'Mở **Pull Request**: mô tả thay đổi gì, vì sao', 'Đồng đội **review**, CI chạy test tự động', 'Sửa theo góp ý → được duyệt → merge vào main'] }
  ],
  quiz: [
    { q: 'Vì sao nên làm tính năng mới trên nhánh riêng?', options: ['Git bắt buộc', 'main luôn ở trạng thái chạy được; thử nghiệm không ảnh hưởng ai', 'Cho nhanh'], a: 1, explain: 'Tách biệt rủi ro.' },
    { q: 'git pull = ?', options: ['git fetch + git merge', 'git push ngược', 'git clone'], a: 0, explain: 'Tải thay đổi từ remote về rồi gộp vào nhánh hiện tại.' }
  ],
  cards: [['Tạo nhánh mới & chuyển sang?', 'git switch -c ten-nhanh'], ['Xử lý conflict?', 'Sửa file bỏ dấu <<<< ==== >>>>, rồi git add + git commit.']],
  resources: ['learngitbranching', 'githubskills', 'progit', 'githubdocs']
}
);
