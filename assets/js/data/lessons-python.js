/* PYTHON — 10 bài. Trong tests, biến _out chứa toàn bộ những gì code của học viên đã print. */
LESSONS.push(
{
  id: 'py-01', track: 'python', title: 'Chào thế giới: print và chuỗi', minutes: 10, xp: 40,
  goals: ['Dùng print() để xuất dữ liệu', 'Hiểu chuỗi (string) và chú thích (comment)', 'Đọc thông báo lỗi đầu tiên'],
  predict: { lang: 'python', code: C`
print("Xin chào")
print("Python", "vui", "quá")
# print("Dòng này có in không?")
print("A" + "B" * 3)`, q: 'Chương trình in ra mấy dòng, dòng cuối là gì?', options: ['4 dòng, dòng cuối "ABBB"', '3 dòng, dòng cuối "ABBB"', '3 dòng, dòng cuối "ABABAB"', 'Báo lỗi'], answer: 1, explain: 'Dòng bắt đầu bằng # là chú thích — Python bỏ qua. Phép * lặp chuỗi và được tính TRƯỚC phép + (giống toán): "A" + "BBB".' },
  body: [
    'Mọi hành trình đều bắt đầu bằng một câu chào. `print()` là một **hàm** — một lệnh có sẵn nhận dữ liệu trong ngoặc tròn và hiển thị nó ra màn hình.',
    { code: C`
print("Xin chào, thế giới!")   # chuỗi đặt trong nháy kép...
print('Hoặc nháy đơn cũng được')
print("Tổng:", 2 + 3)           # nhiều giá trị, cách nhau bằng dấu phẩy
print("Hai", "dòng", sep="-")   # đổi ký tự ngăn cách: Hai-dòng`, lang: 'python' },
    '**Chuỗi (string)** là dãy ký tự nằm trong dấu nháy. Bạn có thể nối chuỗi bằng `+` và lặp chuỗi bằng `*`.',
    'Dòng bắt đầu bằng `#` là **chú thích** — ghi chú cho con người, máy bỏ qua.',
    { warn: 'Lỗi thường gặp: `print("Xin chào)` thiếu dấu nháy đóng → `SyntaxError: unterminated string literal`. Python báo đúng dòng lỗi — hãy đọc nó!' }
  ],
  exercise: {
    lang: 'python',
    prompt: 'Viết chương trình in ra **đúng 2 dòng**:\n1. `Xin chào, Python!`\n2. `2026` — nhưng phải là kết quả của phép tính `2000 + 26` chứ không gõ thẳng.',
    starter: C`
# Viết code của bạn bên dưới
`,
    solution: C`
print("Xin chào, Python!")
print(2000 + 26)`,
    hints: ['Mỗi lệnh print() in ra một dòng.', 'Số không cần dấu nháy: print(2000 + 26).'],
    tests: C`
lines = _out.strip().splitlines()
assert len(lines) == 2, f"Cần in đúng 2 dòng, bạn đang in {len(lines)} dòng"
assert lines[0] == "Xin chào, Python!", f"Dòng 1 chưa đúng: {lines[0]!r}"
assert lines[1] == "2026", "Dòng 2 phải là 2026"
assert "2000" in _src and "26" in _src, "Hãy dùng phép tính 2000 + 26"`
  },
  quiz: [
    { q: 'Kết quả của `print("ha" * 3)`?', options: ['ha3', 'hahaha', 'Lỗi', 'ha ha ha'], a: 1, explain: 'Chuỗi * số nguyên = lặp chuỗi.' },
    { q: '`print("Tuổi:", 17)` in ra gì?', options: ['Tuổi:17', 'Tuổi: 17', '"Tuổi:" 17'], a: 1, explain: 'print tự chèn 1 dấu cách giữa các giá trị (sep mặc định là " ").' }
  ],
  cards: [['Chú thích trong Python bắt đầu bằng ký tự gì?', '#'], ['"ab" * 2 + "c" = ?', '"ababc"']],
  resources: ['pytutorial', 'futurecoder', 'cs50p']
},
{
  id: 'py-02', track: 'python', title: 'Biến và kiểu dữ liệu', minutes: 15, xp: 50,
  goals: ['Tạo và cập nhật biến', 'Phân biệt int, float, str, bool', 'Dùng f-string để định dạng chuỗi', 'Ép kiểu với int(), str()'],
  predict: { lang: 'python', code: C`
a = 5
b = a
a = a + 10
print(a, b)
print("5" + "5", 5 + 5)`, q: 'Kết quả?', options: ['15 15 / 10 10', '15 5 / 55 10', '15 5 / 10 10', 'Lỗi'], answer: 1, explain: 'b nhận GIÁ TRỊ của a lúc đó (5); đổi a sau đó không ảnh hưởng b. "5"+"5" là nối chuỗi → "55".' },
  body: [
    '**Biến** là cái nhãn dán lên một giá trị để dùng lại sau. Dấu `=` nghĩa là **gán** (đặt nhãn), không phải “bằng” như trong toán.',
    { code: C`
ten = "Lan"          # str  - chuỗi
tuoi = 17            # int  - số nguyên
chieu_cao = 1.62     # float - số thực
la_hoc_sinh = True   # bool - đúng/sai

tuoi = tuoi + 1      # cập nhật: lấy giá trị cũ cộng 1
tuoi += 1            # viết tắt của dòng trên
print(type(chieu_cao))   # <class 'float'>`, lang: 'python' },
    { h: 'f-string: cách định dạng chuỗi hiện đại' },
    'Đặt chữ `f` trước dấu nháy, rồi viết biểu thức trong `{}`:',
    { code: C`
ten, diem = "Minh", 8.756
print(f"{ten} được {diem:.1f} điểm")   # Minh được 8.8 điểm
print(f"Năm sau {ten} {17 + 1} tuổi")`, lang: 'python' },
    { h: 'Các phép toán' },
    { table: [['Phép', 'Ý nghĩa', 'Ví dụ'], ['/', 'chia (luôn ra float)', '7 / 2 → 3.5'], ['//', 'chia lấy phần nguyên', '7 // 2 → 3'], ['%', 'chia lấy dư', '7 % 2 → 1'], ['**', 'luỹ thừa', '2 ** 10 → 1024']] },
    { tip: 'Đặt tên biến có nghĩa, kiểu `snake_case`: `so_luong_sach` tốt hơn `x`. Code được đọc nhiều hơn được viết.' }
  ],
  exercise: {
    lang: 'python',
    prompt: 'Cho sẵn `ten = "An"` và `nam_sinh = 2009`. Hãy:\n1. Tính `tuoi` năm 2026 và lưu vào biến `tuoi`.\n2. In ra đúng câu: `An năm nay 17 tuổi` (dùng f-string).\n3. In ra số phút đã sống xấp xỉ = tuoi × 365 × 24 × 60 theo mẫu `Khoảng 8935200 phút`.',
    starter: C`
ten = "An"
nam_sinh = 2009
# tuoi = ...
`,
    solution: C`
ten = "An"
nam_sinh = 2009
tuoi = 2026 - nam_sinh
print(f"{ten} năm nay {tuoi} tuổi")
print(f"Khoảng {tuoi * 365 * 24 * 60} phút")`,
    hints: ['tuoi = 2026 - nam_sinh', 'print(f"{ten} năm nay {tuoi} tuổi")'],
    tests: C`
assert "tuoi" in dir() and tuoi == 17, "Biến tuoi phải bằng 17"
lines = _out.strip().splitlines()
assert len(lines) >= 2, "Cần in 2 dòng"
assert lines[0] == "An năm nay 17 tuổi", f"Dòng 1 chưa đúng: {lines[0]!r}"
assert lines[1] == "Khoảng 8935200 phút", f"Dòng 2 chưa đúng: {lines[1]!r}"`
  },
  quiz: [
    { q: '`10 // 3` và `10 % 3` lần lượt là?', options: ['3.33 và 1', '3 và 1', '3 và 3', '1 và 3'], a: 1, explain: '10 = 3×3 + 1.' },
    { q: '`int("12") + 3` = ?', options: ['"123"', '15', 'Lỗi'], a: 1, explain: 'int() chuyển chuỗi "12" thành số 12.' },
    { q: 'Kiểu của `3 / 3`?', options: ['int', 'float'], a: 1, explain: 'Phép / luôn trả về float: 1.0.' }
  ],
  cards: [['4 kiểu dữ liệu cơ bản của Python?', 'int, float, str, bool'], ['Làm tròn 2 chữ số trong f-string?', 'f"{x:.2f}"'], ['// và % khác nhau thế nào?', '// lấy phần nguyên của phép chia, % lấy phần dư']],
  resources: ['pytutorial', 'cs50p', 'pythontutor']
},
{
  id: 'py-03', track: 'python', title: 'Rẽ nhánh: if / elif / else', minutes: 15, xp: 50,
  goals: ['Viết điều kiện với so sánh và and/or/not', 'Dùng if/elif/else', 'Hiểu thụt lề là cú pháp'],
  predict: { lang: 'python', code: C`
x = 15
if x > 10:
    print("lớn")
elif x > 5:
    print("vừa")
else:
    print("nhỏ")`, q: 'In ra gì?', options: ['lớn', 'lớn và vừa', 'vừa', 'nhỏ'], answer: 0, explain: 'Python kiểm tra từ trên xuống và chỉ chạy NHÁNH ĐẦU TIÊN đúng. 15 > 5 cũng đúng nhưng elif bị bỏ qua.' },
  body: [
    'Chương trình cần ra quyết định. `if` chạy một khối code **chỉ khi** điều kiện đúng (True).',
    { code: C`
diem = 7.5
if diem >= 8:
    print("Giỏi")
elif diem >= 6.5:        # "else if"
    print("Khá")
else:
    print("Cố lên!")

# Kết hợp điều kiện
tuoi, co_ve = 16, True
if tuoi >= 13 and co_ve:
    print("Được vào xem phim")
if not co_ve or tuoi < 13:
    print("Không được vào")`, lang: 'python' },
    { table: [['So sánh', 'Nghĩa'], ['==', 'bằng (hai dấu =!)'], ['!=', 'khác'], ['<  <=  >  >=', 'nhỏ/lớn hơn'], ['and / or / not', 'và / hoặc / phủ định']] },
    { warn: 'Thụt lề (4 dấu cách) KHÔNG phải để đẹp — nó cho Python biết dòng nào thuộc khối if. Sai thụt lề → `IndentationError`.' },
    { tip: 'Python cho phép so sánh dây chuyền như toán học: `0 <= diem <= 10`.' }
  ],
  exercise: {
    lang: 'python',
    prompt: 'Viết hàm `xep_loai(diem)` trả về (return) chuỗi:\n- `"Giỏi"` nếu diem ≥ 8\n- `"Khá"` nếu 6.5 ≤ diem < 8\n- `"Trung bình"` nếu 5 ≤ diem < 6.5\n- `"Yếu"` nếu diem < 5\n- `"Không hợp lệ"` nếu diem < 0 hoặc > 10\n\n(Ta sẽ học kỹ về hàm ở bài 5 — giờ chỉ cần viết `return` thay cho `print`.)',
    starter: C`
def xep_loai(diem):
    if diem < 0 or diem > 10:
        return "Không hợp lệ"
    # viết tiếp...


print(xep_loai(8.5))`,
    solution: C`
def xep_loai(diem):
    if diem < 0 or diem > 10:
        return "Không hợp lệ"
    if diem >= 8:
        return "Giỏi"
    elif diem >= 6.5:
        return "Khá"
    elif diem >= 5:
        return "Trung bình"
    else:
        return "Yếu"`,
    hints: ['Kiểm tra từ điều kiện cao nhất xuống thấp nhất.', 'Biên: 8 là Giỏi, 6.5 là Khá, 5 là Trung bình.'],
    tests: C`
cases = [(9, "Giỏi"), (8, "Giỏi"), (7.9, "Khá"), (6.5, "Khá"), (5, "Trung bình"), (4.99, "Yếu"), (0, "Yếu"), (-1, "Không hợp lệ"), (10.5, "Không hợp lệ")]
for d, kq in cases:
    got = xep_loai(d)
    assert got == kq, f"xep_loai({d}) phải là {kq!r}, nhận được {got!r}"`
  },
  quiz: [
    { q: '`5 == 5.0` cho kết quả?', options: ['True', 'False', 'Lỗi'], a: 0, explain: 'So sánh giá trị số: 5 bằng 5.0.' },
    { q: '`True and not False or False` = ?', options: ['True', 'False'], a: 0, explain: 'not → and → or: True and True = True; True or False = True.' }
  ],
  cards: [['Khác nhau giữa = và ==?', '= là gán giá trị; == là so sánh bằng.'], ['Thứ tự ưu tiên not / and / or?', 'not trước, rồi and, rồi or.']],
  resources: ['cs50p', 'pytutorial']
},
{
  id: 'py-04', track: 'python', title: 'Vòng lặp: for, while, range', minutes: 20, xp: 60,
  goals: ['Lặp với for và range()', 'Lặp có điều kiện với while', 'Dùng break / continue', 'Biến tích luỹ (accumulator)'],
  predict: { lang: 'python', code: C`
tong = 0
for i in range(1, 5):
    tong += i
print(tong)`, q: 'In ra số mấy?', options: ['15', '10', '4', '5'], answer: 1, explain: 'range(1, 5) sinh 1, 2, 3, 4 — KHÔNG gồm 5. 1+2+3+4 = 10. “Chặn trên không bao gồm” là quy ước khắp Python.' },
  body: [
    'Máy tính giỏi nhất là làm việc lặp đi lặp lại không biết mệt.',
    { code: C`
for i in range(3):          # 0, 1, 2
    print("Lần", i)

for i in range(10, 0, -2):  # 10, 8, 6, 4, 2  (bắt đầu, kết thúc, bước)
    print(i, end=" ")

for chu in "Hà Nội":        # lặp qua từng ký tự
    print(chu)`, lang: 'python' },
    { h: 'while — lặp khi điều kiện còn đúng' },
    { code: C`
so_tien, nam = 100, 0
while so_tien < 200:        # gửi tiết kiệm lãi 7%/năm
    so_tien *= 1.07
    nam += 1
print(f"Sau {nam} năm tiền gấp đôi")   # 11 năm`, lang: 'python' },
    { h: 'Mẫu “biến tích luỹ”' },
    'Muốn tính tổng/đếm/tìm max qua vòng lặp: khởi tạo biến TRƯỚC vòng lặp, cập nhật TRONG vòng lặp, dùng kết quả SAU vòng lặp. Mẫu này bạn sẽ dùng cả đời.',
    { ul: ['`break` — thoát vòng lặp ngay', '`continue` — bỏ qua phần còn lại, sang lượt kế tiếp'] },
    { warn: 'Vòng lặp vô hạn: quên cập nhật biến trong while. Ở đây trình chạy sẽ tự dừng sau 10 giây.' }
  ],
  exercise: {
    lang: 'python',
    prompt: 'Hai nhiệm vụ:\n1. Viết hàm `tong_chan(n)` trả về tổng các số **chẵn** từ 1 đến n (gồm n). Ví dụ `tong_chan(10)` = 2+4+6+8+10 = 30.\n2. In **FizzBuzz** từ 1 đến 15, mỗi số một dòng: chia hết cho 3 in `Fizz`, chia hết cho 5 in `Buzz`, chia hết cho cả hai in `FizzBuzz`, còn lại in số đó.',
    starter: C`
def tong_chan(n):
    tong = 0
    # ...
    return tong


# FizzBuzz 1..15
`,
    solution: C`
def tong_chan(n):
    tong = 0
    for i in range(2, n + 1, 2):
        tong += i
    return tong

for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
    hints: ['Số chẵn: i % 2 == 0, hoặc range(2, n + 1, 2).', 'FizzBuzz: kiểm tra trường hợp chia hết cho 15 TRƯỚC.'],
    tests: C`
for n, kq in [(10, 30), (1, 0), (2, 2), (7, 12), (100, 2550)]:
    assert tong_chan(n) == kq, f"tong_chan({n}) phải bằng {kq}, nhận {tong_chan(n)}"
expected = ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]
lines = _out.strip().splitlines()
assert lines == expected, "FizzBuzz chưa đúng. Kỳ vọng: " + " ".join(expected)`
  },
  quiz: [
    { q: '`list(range(2, 8, 3))` = ?', options: ['[2, 5, 8]', '[2, 5]', '[2, 3, 4, 5, 6, 7]'], a: 1, explain: 'Bắt đầu 2, bước 3: 2, 5 (8 không được bao gồm).' },
    { q: 'Dùng gì để thoát vòng lặp ngay lập tức?', options: ['continue', 'break', 'return'], a: 1, explain: 'break thoát vòng lặp gần nhất.' }
  ],
  cards: [['range(a, b) có gồm b không?', 'Không — chặn trên luôn bị loại trừ.'], ['Mẫu biến tích luỹ gồm 3 bước?', 'Khởi tạo trước vòng lặp → cập nhật trong vòng lặp → dùng sau vòng lặp.']],
  resources: ['cs50p', 'pythontutor', 'exercism-py']
},
{
  id: 'py-05', track: 'python', title: 'Hàm: đóng gói và tái sử dụng', minutes: 20, xp: 60,
  goals: ['Định nghĩa hàm với tham số và return', 'Phân biệt print và return', 'Tham số mặc định', 'Phạm vi biến (scope)'],
  predict: { lang: 'python', code: C`
def f(x):
    print(x * 2)

ket_qua = f(5)
print(ket_qua)`, q: 'In ra gì?', options: ['10 rồi 10', '10 rồi None', 'None', '10'], answer: 1, explain: 'f IN ra 10 nhưng không RETURN gì, nên mặc định trả về None. Phân biệt print (hiển thị) và return (trả giá trị) là bước ngoặt của người mới.' },
  body: [
    'Hàm là một “cỗ máy nhỏ”: nhận đầu vào (tham số), xử lý, trả đầu ra (`return`). Hàm giúp chia bài toán lớn thành mảnh nhỏ, đặt tên cho ý tưởng, và tránh lặp code.',
    { code: C`
def dien_tich_hcn(dai, rong=1):
    """Trả về diện tích hình chữ nhật."""   # docstring
    return dai * rong

print(dien_tich_hcn(4, 3))      # 12
print(dien_tich_hcn(5))         # 5   (rong dùng giá trị mặc định)
print(dien_tich_hcn(rong=2, dai=7))   # gọi theo tên: 14`, lang: 'python' },
    { h: 'return kết thúc hàm ngay lập tức' },
    { code: C`
def tim_so_am(ds):
    for x in ds:
        if x < 0:
            return x       # tìm thấy → rời hàm luôn
    return None            # duyệt hết mà không thấy`, lang: 'python' },
    { tip: 'Một hàm tốt làm MỘT việc, tên là động từ: `tinh_thue()`, `doc_file()`. Nếu khó đặt tên, có lẽ hàm đang làm quá nhiều việc.' },
    'Biến tạo bên trong hàm là **biến cục bộ** — biến mất khi hàm kết thúc và không ảnh hưởng biến cùng tên bên ngoài.'
  ],
  exercise: {
    lang: 'python',
    prompt: 'Viết hàm `la_nguyen_to(n)` trả về `True` nếu n là số nguyên tố, ngược lại `False`.\n\nSố nguyên tố: số tự nhiên > 1 chỉ chia hết cho 1 và chính nó (2, 3, 5, 7, 11…).\n\nBonus tư duy: chỉ cần thử các ước từ 2 đến √n. Vì sao?',
    starter: C`
def la_nguyen_to(n):
    pass   # xoá dòng này và viết code


print([x for x in range(30) if la_nguyen_to(x)])`,
    solution: C`
def la_nguyen_to(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True`,
    hints: ['Trường hợp n < 2 → False.', 'Duyệt i từ 2; nếu n % i == 0 → không phải số nguyên tố.', 'Điều kiện dừng: i * i <= n.'],
    tests: C`
primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]
for x in range(-5, 100):
    assert la_nguyen_to(x) == (x in primes), f"la_nguyen_to({x}) sai"
assert la_nguyen_to(1000003) == True, "Sai với số lớn 1000003"
assert la_nguyen_to(1000001) == False, "Sai với 1000001 = 101 × 9901"`
  },
  quiz: [
    { q: 'Hàm không có lệnh return sẽ trả về?', options: ['0', '""', 'None', 'Lỗi'], a: 2, explain: 'Mặc định là None.' },
    { q: 'Vì sao chỉ cần thử ước đến √n?', options: ['Vì quy ước', 'Nếu n = a×b với a ≤ b thì a ≤ √n', 'Vì số nguyên tố nhỏ'], a: 1, explain: 'Mọi cặp ước có một số ≤ √n, nên không tìm thấy ước nào ≤ √n thì cũng không có ước nào lớn hơn.' }
  ],
  cards: [['print vs return?', 'print hiển thị ra màn hình; return trả giá trị về cho nơi gọi hàm để dùng tiếp.'], ['Docstring là gì?', 'Chuỗi """...""" ngay dưới def, mô tả hàm làm gì.']],
  resources: ['cs50p', 'thinkpython', 'pythontutor']
},
{
  id: 'py-06', track: 'python', title: 'List: danh sách và list comprehension', minutes: 20, xp: 60,
  goals: ['Tạo, truy cập, cắt (slice) list', 'Thêm/xoá phần tử', 'Hiểu list là kiểu thay đổi được (mutable)', 'Viết list comprehension'],
  predict: { lang: 'python', code: C`
a = [1, 2, 3]
b = a
b.append(4)
print(a)`, q: 'In ra gì?', options: ['[1, 2, 3]', '[1, 2, 3, 4]', 'Lỗi'], answer: 1, explain: 'b = a không sao chép list — cả hai nhãn dán lên CÙNG MỘT list. Muốn bản sao: b = a.copy(). Thử dán vào Python Tutor để thấy mũi tên!' },
  body: [
    { code: C`
diem = [7, 9, 4, 8]
print(diem[0], diem[-1])   # 7 8   (chỉ số từ 0; -1 là phần tử cuối)
print(diem[1:3])           # [9, 4]  cắt từ 1 đến trước 3
print(len(diem), sum(diem), max(diem))

diem.append(10)        # thêm cuối
diem.insert(0, 5)      # chèn vào vị trí 0
diem.remove(4)         # xoá giá trị 4 đầu tiên
diem.sort()            # sắp xếp tại chỗ
print(diem)            # [5, 7, 8, 9, 10]`, lang: 'python' },
    { h: 'List comprehension — viết vòng lặp trong một dòng' },
    { code: C`
binh_phuong = [x * x for x in range(1, 6)]          # [1, 4, 9, 16, 25]
so_chan    = [x for x in range(20) if x % 2 == 0]
ten_hoa    = [t.upper() for t in ["an", "bình"]]     # ['AN', 'BÌNH']`, lang: 'python' },
    'Cú pháp: `[biểu_thức for phần_tử in dãy if điều_kiện]`. Đọc như tiếng Anh: “lấy x*x với mỗi x trong…”.',
    { h: 'Tuple — list không đổi được' },
    '`toa_do = (10, 20)` — dùng cho dữ liệu cố định. Có thể “mở gói”: `x, y = toa_do`.'
  ],
  exercise: {
    lang: 'python',
    prompt: 'Viết 2 hàm:\n1. `loc_duong_binh_phuong(ds)` trả về list bình phương của các số **dương** trong ds, giữ nguyên thứ tự. Ví dụ `[3, -1, 0, 2]` → `[9, 4]`. Thử viết bằng list comprehension!\n2. `top3(ds)` trả về list 3 số lớn nhất, giảm dần, **không làm thay đổi** list gốc. Ví dụ `[5, 1, 9, 7, 3]` → `[9, 7, 5]`.',
    starter: C`
def loc_duong_binh_phuong(ds):
    return []

def top3(ds):
    return []
`,
    solution: C`
def loc_duong_binh_phuong(ds):
    return [x * x for x in ds if x > 0]

def top3(ds):
    return sorted(ds, reverse=True)[:3]`,
    hints: ['[x * x for x in ds if x > 0]', 'sorted() tạo list MỚI (không đụng list gốc), còn .sort() sửa tại chỗ.', 'Cắt 3 phần tử đầu: [:3]'],
    tests: C`
assert loc_duong_binh_phuong([3, -1, 0, 2]) == [9, 4], "Sai với [3, -1, 0, 2]"
assert loc_duong_binh_phuong([]) == [], "Sai với list rỗng"
g = [5, 1, 9, 7, 3]
assert top3(g) == [9, 7, 5], f"top3 sai: {top3(g)}"
assert g == [5, 1, 9, 7, 3], "top3 không được làm thay đổi list gốc!"
assert top3([2, 1]) == [2, 1], "Sai khi list có ít hơn 3 phần tử"`
  },
  quiz: [
    { q: '`[10, 20, 30, 40][-2]` = ?', options: ['20', '30', '40'], a: 1, explain: '-1 là 40, -2 là 30.' },
    { q: '`"python"[1:4]` = ?', options: ['"pyt"', '"yth"', '"ytho"'], a: 1, explain: 'Chỉ số 1, 2, 3 → y, t, h. Slice cũng dùng được cho chuỗi.' },
    { q: 'Khác biệt giữa `ds.sort()` và `sorted(ds)`?', options: ['Không khác', 'sort() sửa tại chỗ và trả None; sorted() trả list mới'], a: 1, explain: 'Lỗi kinh điển: ds = ds.sort() → ds thành None!' }
  ],
  cards: [['Sao chép list đúng cách?', 'b = a.copy() hoặc b = a[:]'], ['Cú pháp list comprehension?', '[bieu_thuc for x in day if dieu_kien]']],
  resources: ['pytutorial', 'pythontutor', 'realpython']
},
{
  id: 'py-07', track: 'python', title: 'Dictionary & set: tra cứu tức thì', minutes: 20, xp: 60,
  goals: ['Lưu dữ liệu dạng khoá → giá trị', 'Duyệt dict với .items()', 'Đếm tần suất', 'Dùng set để loại trùng'],
  predict: { lang: 'python', code: C`
d = {"a": 1, "b": 2}
d["a"] = 10
d["c"] = 3
print(len(d), d.get("z", 0))`, q: 'In ra gì?', options: ['4 None', '3 0', '3 None', 'Lỗi KeyError'], answer: 1, explain: 'Gán khoá đã có → cập nhật; khoá mới → thêm. .get(khoá, mặc_định) không báo lỗi khi thiếu khoá.' },
  body: [
    '**Dict** giống cuốn từ điển: tra theo **khoá** để lấy **giá trị** — cực nhanh dù có hàng triệu mục.',
    { code: C`
hoc_sinh = {"ten": "Mai", "lop": "10A", "diem": 8.5}
print(hoc_sinh["ten"])
hoc_sinh["diem"] = 9          # sửa
hoc_sinh["email"] = "m@x.vn"  # thêm
del hoc_sinh["lop"]           # xoá

for khoa, gia_tri in hoc_sinh.items():
    print(khoa, "→", gia_tri)

print("ten" in hoc_sinh)      # True — kiểm tra khoá`, lang: 'python' },
    { h: 'Mẫu đếm tần suất (dùng cực nhiều)' },
    { code: C`
dem = {}
for qua in ["táo", "cam", "táo", "xoài", "táo"]:
    dem[qua] = dem.get(qua, 0) + 1
print(dem)    # {'táo': 3, 'cam': 1, 'xoài': 1}`, lang: 'python' },
    { h: 'Set — tập hợp không trùng lặp' },
    { code: C`
a = {1, 2, 3}; b = {2, 3, 4}
print(a & b, a | b, a - b)   # {2, 3} {1, 2, 3, 4} {1}
print(set([1, 1, 2, 2]))     # {1, 2}  — loại trùng`, lang: 'python' }
  ],
  exercise: {
    lang: 'python',
    prompt: 'Viết hàm `dem_tu(cau)` nhận một câu, trả về dict đếm số lần xuất hiện của mỗi từ. Không phân biệt hoa thường, bỏ dấu câu `.,!?` ở cuối từ.\n\nVí dụ: `dem_tu("Học, học nữa, học mãi!")` → `{"học": 3, "nữa": 1, "mãi": 1}`\n\nSau đó viết `tu_pho_bien(cau)` trả về từ xuất hiện nhiều nhất.',
    starter: C`
def dem_tu(cau):
    dem = {}
    for tu in cau.lower().split():
        tu = tu.strip(".,!?")
        # ...
    return dem

def tu_pho_bien(cau):
    pass`,
    solution: C`
def dem_tu(cau):
    dem = {}
    for tu in cau.lower().split():
        tu = tu.strip(".,!?")
        if tu:
            dem[tu] = dem.get(tu, 0) + 1
    return dem

def tu_pho_bien(cau):
    d = dem_tu(cau)
    return max(d, key=d.get)`,
    hints: ['dem[tu] = dem.get(tu, 0) + 1', 'max(d, key=d.get) trả về khoá có giá trị lớn nhất.'],
    tests: C`
assert dem_tu("Học, học nữa, học mãi!") == {"học": 3, "nữa": 1, "mãi": 1}, f"Sai: {dem_tu('Học, học nữa, học mãi!')}"
assert dem_tu("") == {}, "Câu rỗng phải trả {}"
assert dem_tu("A a A b") == {"a": 3, "b": 1}
assert tu_pho_bien("mèo chó mèo gà chó mèo") == "mèo", "tu_pho_bien sai"`
  },
  quiz: [
    { q: 'Khoá của dict có thể là list không?', options: ['Có', 'Không — khoá phải là kiểu bất biến (hashable)'], a: 1, explain: 'Khoá phải hashable: str, int, tuple… List thay đổi được nên không làm khoá được.' },
    { q: 'Tìm phần tử trong set/dict nhanh hơn list vì…', options: ['Dùng bảng băm (hash table), trung bình O(1)', 'Set nhỏ hơn', 'Không nhanh hơn'], a: 0, explain: 'List phải dò từng phần tử O(n); dict/set tính hash để nhảy thẳng tới vị trí.' }
  ],
  cards: [['Lấy giá trị dict an toàn khi có thể thiếu khoá?', 'd.get(khoa, gia_tri_mac_dinh)'], ['Duyệt cả khoá và giá trị?', 'for k, v in d.items():'], ['Loại phần tử trùng trong list?', 'list(set(ds)) (mất thứ tự) hoặc list(dict.fromkeys(ds)) (giữ thứ tự)']],
  resources: ['pytutorial', 'cs50p', 'automate']
},
{
  id: 'py-08', track: 'python', title: 'Xử lý chuỗi như chuyên gia', minutes: 15, xp: 50,
  goals: ['Các phương thức chuỗi thông dụng', 'Chuỗi là bất biến', 'Đảo ngược, tách, nối chuỗi'],
  predict: { lang: 'python', code: C`
s = "  Xin Chao  "
t = s.strip().lower()
print(t[::-1], len(s))`, q: 'In ra gì?', options: ['oahc nix 12', 'oahc nix 8', 'xin chao 12'], answer: 0, explain: 'strip bỏ khoảng trắng 2 đầu, lower → "xin chao", [::-1] đảo ngược. Nhưng s gốc KHÔNG đổi (chuỗi bất biến), vẫn dài 12.' },
  body: [
    { table: [['Phương thức', 'Tác dụng', 'Ví dụ'],
      ['.upper() / .lower()', 'chữ hoa / thường', '"Ab".lower() → "ab"'],
      ['.strip()', 'bỏ khoảng trắng 2 đầu', '" hi ".strip() → "hi"'],
      ['.split(sep)', 'tách thành list', '"a,b".split(",") → ["a","b"]'],
      ['sep.join(ds)', 'nối list thành chuỗi', '"-".join(["a","b"]) → "a-b"'],
      ['.replace(a, b)', 'thay thế', '"mèo".replace("m","t") → "tèo"'],
      ['.startswith / .endswith', 'kiểm tra đầu/cuối', '"a.py".endswith(".py")'],
      ['.isdigit() / .isalpha()', 'toàn số / toàn chữ', '"123".isdigit() → True'],
      ['s[::-1]', 'đảo ngược', '"abc"[::-1] → "cba"']] },
    { warn: 'Chuỗi **bất biến**: các phương thức trả về chuỗi MỚI. `s.upper()` một mình không làm gì cả — phải `s = s.upper()`.' },
    { code: C`
ho_ten = "nguyễn văn an"
print(ho_ten.title())                       # Nguyễn Văn An
viet_tat = "".join(t[0].upper() for t in ho_ten.split())
print(viet_tat)                             # NVA`, lang: 'python' }
  ],
  exercise: {
    lang: 'python',
    prompt: 'Viết 2 hàm:\n1. `la_palindrome(s)` — True nếu chuỗi đọc xuôi ngược như nhau, **bỏ qua** khoảng trắng, dấu câu và hoa/thường. Ví dụ: `"A man, a plan, a canal: Panama"` → True.\n2. `chuan_hoa_ten(s)` — bỏ khoảng trắng thừa, viết hoa chữ cái đầu mỗi từ. `"  nguyễn   thị  MAI "` → `"Nguyễn Thị Mai"`.',
    starter: C`
def la_palindrome(s):
    sach = "".join(c.lower() for c in s if c.isalnum())
    return ...

def chuan_hoa_ten(s):
    return s`,
    solution: C`
def la_palindrome(s):
    sach = "".join(c.lower() for c in s if c.isalnum())
    return sach == sach[::-1]

def chuan_hoa_ten(s):
    return " ".join(t.capitalize() for t in s.split())`,
    hints: ['So sánh chuỗi sạch với bản đảo ngược của nó.', 's.split() không tham số sẽ tách theo MỌI khoảng trắng và bỏ phần rỗng.', '.capitalize() viết hoa chữ đầu, thường các chữ còn lại.'],
    tests: C`
assert la_palindrome("A man, a plan, a canal: Panama") is True
assert la_palindrome("racecar") is True
assert la_palindrome("python") is False
assert la_palindrome("") is True, "Chuỗi rỗng được coi là palindrome"
assert chuan_hoa_ten("  nguyễn   thị  MAI ") == "Nguyễn Thị Mai", f"Nhận: {chuan_hoa_ten('  nguyễn   thị  MAI ')!r}"
assert chuan_hoa_ten("an") == "An"`
  },
  quiz: [
    { q: '`", ".join(["a", "b", "c"])` = ?', options: ['"a, b, c"', '"abc, "', '["a, b, c"]'], a: 0, explain: 'Chuỗi ngăn cách đứng trước .join.' },
    { q: '`s = "abc"; s[0] = "x"` sẽ…', options: ['s thành "xbc"', 'Báo TypeError'], a: 1, explain: 'Chuỗi bất biến. Dùng s = "x" + s[1:].' }
  ],
  cards: [['Đảo ngược chuỗi s?', 's[::-1]'], ['Tách chuỗi theo khoảng trắng & bỏ phần rỗng?', 's.split() (không tham số)']],
  resources: ['pytutorial', 'regex101', 'automate']
},
{
  id: 'py-09', track: 'python', title: 'Lớp & đối tượng (OOP)', minutes: 25, xp: 70,
  goals: ['Định nghĩa class với __init__ và phương thức', 'Hiểu self', 'Ném ngoại lệ khi dữ liệu không hợp lệ', '__str__ để in đẹp'],
  predict: { lang: 'python', code: C`
class Meo:
    def __init__(self, ten):
        self.ten = ten
    def keu(self):
        return self.ten + ": meo!"

a = Meo("Mướp")
b = Meo("Tom")
print(b.keu())`, q: 'In ra gì?', options: ['Mướp: meo!', 'Tom: meo!', 'Lỗi vì thiếu tham số self'], answer: 1, explain: 'Gọi b.keu() thì Python tự truyền b vào self. Mỗi đối tượng giữ dữ liệu riêng của nó.' },
  body: [
    '**Lớp (class)** là bản thiết kế; **đối tượng** là sản phẩm làm theo thiết kế đó. Lớp gói DỮ LIỆU (thuộc tính) và HÀNH VI (phương thức) vào một chỗ.',
    { code: C`
class HinhChuNhat:
    def __init__(self, dai, rong):     # hàm khởi tạo
        self.dai = dai                 # thuộc tính
        self.rong = rong

    def dien_tich(self):               # phương thức
        return self.dai * self.rong

    def __str__(self):                 # cách in đối tượng
        return f"HCN {self.dai}x{self.rong}"

h = HinhChuNhat(3, 4)
print(h, h.dien_tich())     # HCN 3x4 12`, lang: 'python' },
    { h: 'Kế thừa' },
    { code: C`
class HinhVuong(HinhChuNhat):
    def __init__(self, canh):
        super().__init__(canh, canh)

print(HinhVuong(5).dien_tich())   # 25 — dùng lại phương thức của lớp cha`, lang: 'python' },
    { h: 'Bảo vệ dữ liệu bằng ngoại lệ' },
    '`raise ValueError("thông điệp")` dừng chương trình khi có gì đó sai — tốt hơn nhiều so với âm thầm tạo ra dữ liệu hỏng.'
  ],
  exercise: {
    lang: 'python',
    prompt: 'Tạo lớp `TaiKhoan`:\n- `TaiKhoan(chu, so_du=0)`\n- `nap(so_tien)`: cộng tiền; nếu so_tien ≤ 0 thì `raise ValueError`\n- `rut(so_tien)`: trừ tiền; nếu so_tien ≤ 0 hoặc lớn hơn số dư thì `raise ValueError`\n- `lich_su`: list ghi lại các giao dịch dạng `("nap", 100)` / `("rut", 30)`\n- `__str__` trả về `"An: 70đ"`',
    starter: C`
class TaiKhoan:
    def __init__(self, chu, so_du=0):
        self.chu = chu
        self.so_du = so_du
        self.lich_su = []

    def nap(self, so_tien):
        pass

    def rut(self, so_tien):
        pass

    def __str__(self):
        return ""
`,
    solution: C`
class TaiKhoan:
    def __init__(self, chu, so_du=0):
        self.chu = chu
        self.so_du = so_du
        self.lich_su = []

    def nap(self, so_tien):
        if so_tien <= 0:
            raise ValueError("Số tiền nạp phải dương")
        self.so_du += so_tien
        self.lich_su.append(("nap", so_tien))

    def rut(self, so_tien):
        if so_tien <= 0 or so_tien > self.so_du:
            raise ValueError("Số tiền rút không hợp lệ")
        self.so_du -= so_tien
        self.lich_su.append(("rut", so_tien))

    def __str__(self):
        return f"{self.chu}: {self.so_du}đ"`,
    hints: ['if so_tien <= 0: raise ValueError("...")', 'Nhớ cập nhật self.so_du VÀ self.lich_su.', 'return f"{self.chu}: {self.so_du}đ"'],
    tests: C`
tk = TaiKhoan("An")
tk.nap(100); tk.rut(30)
assert tk.so_du == 70, f"Số dư phải là 70, đang là {tk.so_du}"
assert tk.lich_su == [("nap", 100), ("rut", 30)], f"Lịch sử sai: {tk.lich_su}"
assert str(tk) == "An: 70đ", f"__str__ sai: {str(tk)!r}"
for bad in [lambda: tk.rut(1000), lambda: tk.nap(-5), lambda: tk.rut(0)]:
    try:
        bad(); raise AssertionError("Phải raise ValueError cho giao dịch không hợp lệ")
    except ValueError:
        pass
assert tk.so_du == 70, "Giao dịch lỗi không được làm thay đổi số dư"
assert TaiKhoan("B", 50).so_du == 50`
  },
  quiz: [
    { q: '`self` là gì?', options: ['Từ khoá bắt buộc của Python', 'Tham số đầu tiên — chính đối tượng đang gọi phương thức', 'Tên lớp'], a: 1, explain: 'Thực ra self chỉ là quy ước tên, nhưng mọi người đều dùng.' },
    { q: '`super().__init__(...)` dùng để?', options: ['Gọi hàm khởi tạo của lớp cha', 'Tạo lớp mới', 'Xoá đối tượng'], a: 0, explain: 'Để lớp con tái sử dụng logic khởi tạo của lớp cha.' }
  ],
  cards: [['__init__ dùng để làm gì?', 'Hàm khởi tạo, chạy khi tạo đối tượng mới, thiết lập thuộc tính ban đầu.'], ['Cách ném lỗi khi dữ liệu sai?', 'raise ValueError("thông điệp")']],
  resources: ['cs50p', 'realpython', 'thinkpython']
},
{
  id: 'py-10', track: 'python', title: 'Xử lý lỗi & đệ quy', minutes: 25, xp: 70,
  goals: ['Bắt lỗi với try/except/finally', 'Đọc traceback', 'Tư duy đệ quy: trường hợp cơ sở + bước đệ quy'],
  predict: { lang: 'python', code: C`
def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)

try:
    print(f(4))
    print(int("abc"))
except ValueError:
    print("Lỗi giá trị")`, q: 'In ra gì?', options: ['10 rồi Lỗi giá trị', '4 rồi Lỗi giá trị', 'Chỉ Lỗi giá trị', '10'], answer: 0, explain: 'f(4) = 4 + 3 + 2 + 1 + 0 = 10. Sau đó int("abc") ném ValueError và bị except bắt lại.' },
  body: [
    { h: 'try / except — đừng để chương trình chết' },
    { code: C`
def doc_so(chuoi):
    try:
        return int(chuoi)
    except ValueError:
        print(f"'{chuoi}' không phải số")
        return None
    finally:
        print("(luôn chạy, dù có lỗi hay không)")`, lang: 'python' },
    { tip: 'Đọc traceback từ **dòng cuối lên**: dòng cuối cho biết loại lỗi (TypeError, KeyError…), các dòng trên cho biết đường đi tới lỗi.' },
    { h: 'Đệ quy — hàm gọi chính nó' },
    'Mọi hàm đệ quy cần 2 phần: **trường hợp cơ sở** (dừng lại) và **bước đệ quy** (thu nhỏ bài toán).',
    { code: C`
def giai_thua(n):
    if n <= 1:            # cơ sở
        return 1
    return n * giai_thua(n - 1)   # thu nhỏ bài toán

def dem_nguoc(n):
    if n == 0:
        print("Phóng! 🚀"); return
    print(n)
    dem_nguoc(n - 1)`, lang: 'python' },
    'Đệ quy toả sáng khi dữ liệu có cấu trúc lồng nhau: cây thư mục, cây gia phả, JSON lồng, tháp Hà Nội, duyệt đồ thị…'
  ],
  exercise: {
    lang: 'python',
    prompt: '1. Viết `chia_an_toan(a, b)` trả về a / b, nhưng nếu chia cho 0 thì trả về chuỗi `"Không thể chia cho 0"` (dùng try/except ZeroDivisionError).\n2. Viết hàm **đệ quy** `tong_long(ds)` tính tổng mọi số trong một list có thể lồng nhau tuỳ ý. Ví dụ `[1, [2, [3, 4]], 5]` → 15.',
    starter: C`
def chia_an_toan(a, b):
    pass

def tong_long(ds):
    tong = 0
    for x in ds:
        if isinstance(x, list):
            pass  # gọi đệ quy ở đây
        else:
            tong += x
    return tong`,
    solution: C`
def chia_an_toan(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Không thể chia cho 0"

def tong_long(ds):
    tong = 0
    for x in ds:
        if isinstance(x, list):
            tong += tong_long(x)
        else:
            tong += x
    return tong`,
    hints: ['try: return a / b  except ZeroDivisionError: return "..."', 'Nếu x là list: tong += tong_long(x)'],
    tests: C`
assert chia_an_toan(10, 4) == 2.5
assert chia_an_toan(1, 0) == "Không thể chia cho 0"
assert tong_long([1, [2, [3, 4]], 5]) == 15, f"Nhận {tong_long([1, [2, [3, 4]], 5])}"
assert tong_long([]) == 0
assert tong_long([[[[[7]]]], 3]) == 10
assert "tong_long(" in _src.split("def tong_long")[1], "tong_long phải gọi đệ quy chính nó"`
  },
  quiz: [
    { q: 'Thiếu trường hợp cơ sở trong đệ quy sẽ gây ra?', options: ['Kết quả 0', 'RecursionError (tràn ngăn xếp)', 'Không sao'], a: 1, explain: 'Hàm gọi chính nó mãi cho đến khi vượt giới hạn ngăn xếp (~1000 lần).' },
    { q: 'Khối `finally` chạy khi nào?', options: ['Chỉ khi có lỗi', 'Chỉ khi không lỗi', 'Luôn luôn'], a: 2, explain: 'Thường dùng để dọn dẹp: đóng file, đóng kết nối.' }
  ],
  cards: [['Hai thành phần bắt buộc của hàm đệ quy?', 'Trường hợp cơ sở (dừng) + bước đệ quy (thu nhỏ bài toán).'], ['Đọc traceback theo thứ tự nào?', 'Từ dòng cuối lên: loại lỗi trước, rồi đường đi tới lỗi.']],
  resources: ['cs50p', 'pythontutor', 'visualgo']
}
);
