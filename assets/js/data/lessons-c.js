/* C — 6 bài. Chấm bằng cách so sánh output với expect (biên dịch thật bằng GCC qua Wandbox). */
LESSONS.push(
{
  id: 'c-01', track: 'c', title: 'Chương trình C đầu tiên', minutes: 15, xp: 50,
  goals: ['Cấu trúc chương trình C: #include, main, return', 'printf và ký tự xuống dòng \\n', 'Quy trình biên dịch → chạy'],
  predict: { lang: 'c', code: C`
#include <stdio.h>

int main(void) {
    printf("Xin");
    printf("chao\n");
    printf("C!\n");
    return 0;
}`, q: 'Output gồm mấy dòng?', options: ['3 dòng', '2 dòng: "Xinchao" và "C!"', '1 dòng'], answer: 1, explain: 'printf KHÔNG tự xuống dòng như print của Python. Chỉ có \\n mới xuống dòng.' },
  body: [
    'Python được thông dịch; C được **biên dịch**: trình biên dịch (gcc, clang) đọc toàn bộ mã nguồn và tạo ra file mã máy chạy trực tiếp trên CPU — vì vậy C cực nhanh, và là ngôn ngữ của hệ điều hành, trình điều khiển, nhân Python, Git, SQLite…',
    { code: C`
#include <stdio.h>          // nạp thư viện vào/ra chuẩn (printf, scanf)

int main(void) {            // chương trình bắt đầu từ hàm main
    printf("Hello, C!\n");  // \n = xuống dòng
    return 0;               // 0 = kết thúc thành công
}`, lang: 'c' },
    { code: C`
gcc hello.c -o hello -Wall   # biên dịch, -Wall: bật mọi cảnh báo (luôn dùng!)
./hello                      # chạy`, lang: 'bash' },
    { ul: ['Mỗi câu lệnh kết thúc bằng `;`', 'Khối lệnh nằm trong `{ }`', 'Chú thích: `// một dòng` hoặc `/* nhiều dòng */`'] },
    { tip: 'Lỗi biên dịch đầu tiên của bạn gần như chắc chắn là quên dấu `;`. Trình biên dịch sẽ báo ở dòng NGAY SAU chỗ thiếu.' }
  ],
  exercise: {
    lang: 'c',
    prompt: 'Viết chương trình in ra đúng 2 dòng:\n```\nHello, C!\nToi dang hoc lap trinh.\n```',
    starter: C`
#include <stdio.h>

int main(void) {

    return 0;
}`,
    solution: C`
#include <stdio.h>

int main(void) {
    printf("Hello, C!\n");
    printf("Toi dang hoc lap trinh.\n");
    return 0;
}`,
    hints: ['printf("Hello, C!\\n");', 'Đừng quên \\n ở cuối mỗi dòng.'],
    expect: 'Hello, C!\nToi dang hoc lap trinh.'
  },
  quiz: [
    { q: 'Chương trình C bắt đầu chạy từ đâu?', options: ['Dòng đầu tiên của file', 'Hàm main', 'Hàm start'], a: 1, explain: 'main là điểm vào.' },
    { q: '`return 0;` trong main có nghĩa?', options: ['Trả về số 0 cho người dùng', 'Báo cho hệ điều hành chương trình kết thúc thành công', 'Không có ý nghĩa'], a: 1, explain: 'Mã thoát khác 0 thường báo lỗi.' }
  ],
  cards: [['Lệnh biên dịch C với cảnh báo đầy đủ?', 'gcc file.c -o ten -Wall'], ['printf có tự xuống dòng không?', 'Không — phải thêm \\n.']],
  resources: ['cs50x', 'beej-c', 'learnc']
},
{
  id: 'c-02', track: 'c', title: 'Biến, kiểu & định dạng printf', minutes: 20, xp: 60,
  goals: ['Kiểu int, double, char và kích thước', 'Đặc tả định dạng %d %f %c %s', 'Phép chia nguyên & ép kiểu'],
  predict: { lang: 'c', code: C`
int a = 7, b = 2;
printf("%d\n", a / b);
printf("%.1f\n", a / b);
printf("%.1f\n", (double)a / b);`, q: 'Dòng 1 và dòng 3 in ra?', options: ['3.5 và 3.5', '3 và 3.5', '3 và 3.0'], answer: 1, explain: 'int / int = int (bỏ phần thập phân): 3. Ép a sang double trước khi chia mới có 3.5. (Dòng 2 là lỗi: dùng %f cho int → kết quả rác — trình biên dịch sẽ cảnh báo.)' },
  body: [
    'C là ngôn ngữ **kiểu tĩnh**: mỗi biến phải khai báo kiểu, và kiểu quyết định biến chiếm bao nhiêu byte bộ nhớ.',
    { code: C`
int tuoi = 17;              // số nguyên, thường 4 byte
double pi = 3.14159;        // số thực, 8 byte
char kyTu = 'A';            // 1 ký tự, 1 byte (nháy ĐƠN)
const int MAX = 100;        // hằng

printf("Tuoi: %d\n", tuoi);
printf("Pi: %.2f\n", pi);           // 2 chữ số thập phân: 3.14
printf("Ky tu: %c, ma ASCII: %d\n", kyTu, kyTu);   // A, 65
printf("int chiem %zu byte\n", sizeof(int));`, lang: 'c' },
    { table: [['Định dạng', 'Kiểu'], ['%d', 'int'], ['%f / %.2f', 'double'], ['%c', 'char'], ['%s', 'chuỗi (char*)'], ['%zu', 'size_t (sizeof)'], ['%p', 'địa chỉ con trỏ']] },
    { warn: 'Biến chưa khởi tạo trong C chứa **giá trị rác** (không phải 0). Luôn gán giá trị ban đầu.' }
  ],
  exercise: {
    lang: 'c',
    prompt: 'Với bán kính `r = 2.5` và `PI = 3.14159`, in ra (đúng định dạng 2 chữ số thập phân):\n```\nBan kinh: 2.50\nChu vi: 15.71\nDien tich: 19.63\n```',
    starter: C`
#include <stdio.h>

int main(void) {
    const double PI = 3.14159;
    double r = 2.5;

    return 0;
}`,
    solution: C`
#include <stdio.h>

int main(void) {
    const double PI = 3.14159;
    double r = 2.5;
    printf("Ban kinh: %.2f\n", r);
    printf("Chu vi: %.2f\n", 2 * PI * r);
    printf("Dien tich: %.2f\n", PI * r * r);
    return 0;
}`,
    hints: ['Chu vi = 2πr, diện tích = πr²', 'printf("Chu vi: %.2f\\n", 2 * PI * r);'],
    expect: 'Ban kinh: 2.50\nChu vi: 15.71\nDien tich: 19.63'
  },
  quiz: [
    { q: '`9 / 2` trong C (cả hai là int) bằng?', options: ['4.5', '4', '5'], a: 1, explain: 'Chia nguyên cắt bỏ phần thập phân.' },
    { q: "Khác nhau giữa 'A' và \"A\"?", options: ['Không khác', "'A' là một char; \"A\" là chuỗi gồm 'A' và ký tự kết thúc '\\0'"], a: 1, explain: 'Chuỗi trong C luôn kết thúc bằng byte 0.' }
  ],
  cards: [['%d %f %c %s dùng cho kiểu gì?', 'int, double, char, chuỗi'], ['int/int trong C ra gì?', 'int — phần thập phân bị cắt bỏ. Ép (double) để chia thực.']],
  resources: ['beej-c', 'cppref-c', 'cs50x']
},
{
  id: 'c-03', track: 'c', title: 'Điều kiện & vòng lặp trong C', minutes: 20, xp: 60,
  goals: ['if/else, switch', 'for, while, do-while', 'Vòng lặp lồng nhau'],
  predict: { lang: 'c', code: C`
int i;
for (i = 0; i < 5; i++);
{
    printf("%d ", i);
}`, q: 'In ra gì?', options: ['0 1 2 3 4', '5', 'Không in gì'], answer: 1, explain: 'Dấu ; ngay sau for(...) là một câu lệnh rỗng — vòng lặp chạy 5 lần không làm gì, rồi khối {} chạy MỘT lần với i = 5. Bẫy kinh điển!' },
  body: [
    { code: C`
int diem = 7;
if (diem >= 8) {
    printf("Gioi\n");
} else if (diem >= 5) {
    printf("Dat\n");
} else {
    printf("Chua dat\n");
}

for (int i = 1; i <= 3; i++) {       // khởi tạo; điều kiện; bước
    for (int j = 1; j <= 3; j++) {   // vòng lặp lồng
        printf("%d ", i * j);
    }
    printf("\n");
}

int n = 0;
while (n < 3) { n++; }
do { n--; } while (n > 0);           // chạy ít nhất 1 lần`, lang: 'c' },
    'Trong C không có kiểu bool gốc (trước C23 phải `#include <stdbool.h>`): **0 là sai, mọi số khác 0 là đúng**.'
  ],
  exercise: {
    lang: 'c',
    prompt: 'Dùng vòng lặp lồng nhau in “kim tự tháp” nửa trái cao 4 tầng (mỗi tầng i có i dấu `*`, không có khoảng trắng cuối dòng), sau đó in tổng các số lẻ từ 1 đến 99:\n```\n*\n**\n***\n****\nTong le: 2500\n```',
    starter: C`
#include <stdio.h>

int main(void) {
    int n = 4;

    return 0;
}`,
    solution: C`
#include <stdio.h>

int main(void) {
    int n = 4;
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) printf("*");
        printf("\n");
    }
    int tong = 0;
    for (int i = 1; i <= 99; i += 2) tong += i;
    printf("Tong le: %d\n", tong);
    return 0;
}`,
    hints: ['Vòng ngoài i = 1..4, vòng trong in i dấu *.', 'Số lẻ: for (int i = 1; i <= 99; i += 2)'],
    expect: '*\n**\n***\n****\nTong le: 2500'
  },
  quiz: [
    { q: 'Vòng lặp nào luôn chạy ít nhất 1 lần?', options: ['for', 'while', 'do-while'], a: 2, explain: 'do-while kiểm tra điều kiện SAU khi chạy thân.' }
  ],
  cards: [['Trong C, giá trị nào là "sai"?', 'Chỉ 0 (và con trỏ NULL). Mọi giá trị khác 0 là đúng.']],
  resources: ['cs50x', 'learnc', 'exercism-c']
},
{
  id: 'c-04', track: 'c', title: 'Hàm & mảng', minutes: 20, xp: 70,
  goals: ['Khai báo nguyên mẫu & định nghĩa hàm', 'Mảng cố định, duyệt mảng', 'Truyền mảng vào hàm (cần truyền kèm độ dài)'],
  predict: { lang: 'c', code: C`
int a[5] = {1, 2, 3};
printf("%d %d\n", a[2], a[4]);`, q: 'In ra gì?', options: ['3 rác', '3 0', 'Lỗi biên dịch'], answer: 1, explain: 'Khi khởi tạo một phần, các phần tử còn lại được gán 0. Nhưng truy cập a[5] trở đi là vượt biên — C KHÔNG báo lỗi, chỉ đọc bộ nhớ rác (hoặc sập)!' },
  body: [
    { code: C`
#include <stdio.h>

int tong(const int a[], int n);      // nguyên mẫu (prototype)

int main(void) {
    int diem[] = {7, 9, 4, 8};
    int n = sizeof(diem) / sizeof(diem[0]);   // số phần tử = 4
    printf("Tong = %d\n", tong(diem, n));
    return 0;
}

int tong(const int a[], int n) {     // mảng truyền vào hàm KHÔNG mang theo độ dài
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    return s;
}`, lang: 'c' },
    { warn: 'C không kiểm tra biên mảng. Ghi ra ngoài mảng là nguồn gốc của vô số lỗ hổng bảo mật trong lịch sử (buffer overflow).' }
  ],
  exercise: {
    lang: 'c',
    prompt: 'Viết hàm `int tim_max(const int a[], int n)` và `double trung_binh(const int a[], int n)`. Với mảng `{12, 45, 7, 23, 56, 89, 34}` chương trình in:\n```\nMax: 89\nTrung binh: 38.00\n```',
    starter: C`
#include <stdio.h>

int tim_max(const int a[], int n) {
    return 0;
}

double trung_binh(const int a[], int n) {
    return 0;
}

int main(void) {
    int a[] = {12, 45, 7, 23, 56, 89, 34};
    int n = sizeof(a) / sizeof(a[0]);
    printf("Max: %d\n", tim_max(a, n));
    printf("Trung binh: %.2f\n", trung_binh(a, n));
    return 0;
}`,
    solution: C`
#include <stdio.h>

int tim_max(const int a[], int n) {
    int m = a[0];
    for (int i = 1; i < n; i++) if (a[i] > m) m = a[i];
    return m;
}

double trung_binh(const int a[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    return (double)s / n;
}

int main(void) {
    int a[] = {12, 45, 7, 23, 56, 89, 34};
    int n = sizeof(a) / sizeof(a[0]);
    printf("Max: %d\n", tim_max(a, n));
    printf("Trung binh: %.2f\n", trung_binh(a, n));
    return 0;
}`,
    hints: ['Khởi tạo m = a[0], duyệt từ i = 1.', 'Nhớ ép (double)s / n để không bị chia nguyên.'],
    expect: 'Max: 89\nTrung binh: 38.00'
  },
  quiz: [
    { q: 'Vì sao phải truyền n cùng với mảng vào hàm?', options: ['Quy ước đẹp', 'Mảng truyền vào hàm “suy biến” thành con trỏ, mất thông tin độ dài'], a: 1, explain: 'sizeof(a) bên trong hàm chỉ là kích thước con trỏ (8 byte).' }
  ],
  cards: [['Số phần tử của mảng tĩnh a?', 'sizeof(a) / sizeof(a[0]) — chỉ đúng ở nơi mảng được khai báo.'], ['C có kiểm tra vượt biên mảng không?', 'Không. Vượt biên = hành vi không xác định (undefined behavior).']],
  resources: ['beej-c', 'cs50x']
},
{
  id: 'c-05', track: 'c', title: 'Con trỏ: địa chỉ bộ nhớ', minutes: 30, xp: 90,
  goals: ['Toán tử & (lấy địa chỉ) và * (giải tham chiếu)', 'Truyền tham chiếu bằng con trỏ', 'Con trỏ và mảng', 'NULL'],
  predict: { lang: 'c', code: C`
void doi(int x) { x = 99; }

int main(void) {
    int a = 1;
    doi(a);
    printf("%d\n", a);
}`, q: 'In ra gì?', options: ['99', '1'], answer: 1, explain: 'C truyền THAM TRỊ: hàm nhận bản sao của a. Muốn hàm sửa được a, phải truyền ĐỊA CHỈ của a — đó là lý do con trỏ tồn tại.' },
  body: [
    'Bộ nhớ là một dãy ô khổng lồ, mỗi ô có **địa chỉ**. Một **con trỏ** là biến chứa địa chỉ của biến khác.',
    { code: C`
int a = 42;
int *p = &a;        // p chứa địa chỉ của a   (& = "địa chỉ của")
printf("%p\n", (void*)p);   // vd: 0x7ffd5c3a
printf("%d\n", *p);         // 42            (* = "giá trị tại địa chỉ")
*p = 7;                     // sửa a thông qua p
printf("%d\n", a);          // 7

void tang(int *x) { (*x)++; }   // nhận địa chỉ → sửa được biến gốc
tang(&a);                       // a = 8

int arr[3] = {10, 20, 30};
int *q = arr;                   // tên mảng = địa chỉ phần tử đầu
printf("%d\n", *(q + 1));       // 20 — số học con trỏ: arr[1] chính là *(arr + 1)`, lang: 'c' },
    { table: [['Ký hiệu', 'Khi khai báo', 'Khi sử dụng'], ['*', '`int *p` — p là con trỏ tới int', '`*p` — giá trị tại địa chỉ p'], ['&', '—', '`&a` — địa chỉ của a']] },
    { tip: 'Dán đoạn code vào **Python Tutor** (chọn ngôn ngữ C) để thấy mũi tên con trỏ — mọi thứ sẽ “click”.' }
  ],
  exercise: {
    lang: 'c',
    prompt: '1. Viết `void hoan_doi(int *a, int *b)` đổi chỗ giá trị hai biến.\n2. Viết `void min_max(const int arr[], int n, int *mn, int *mx)` trả về CẢ min và max qua con trỏ.\n\nOutput mong đợi:\n```\nx=5 y=3\nmin=-4 max=17\n```',
    starter: C`
#include <stdio.h>

void hoan_doi(int *a, int *b) {
}

void min_max(const int arr[], int n, int *mn, int *mx) {
}

int main(void) {
    int x = 3, y = 5;
    hoan_doi(&x, &y);
    printf("x=%d y=%d\n", x, y);

    int arr[] = {8, -4, 17, 0, 3};
    int mn, mx;
    min_max(arr, 5, &mn, &mx);
    printf("min=%d max=%d\n", mn, mx);
    return 0;
}`,
    solution: C`
#include <stdio.h>

void hoan_doi(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

void min_max(const int arr[], int n, int *mn, int *mx) {
    *mn = *mx = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < *mn) *mn = arr[i];
        if (arr[i] > *mx) *mx = arr[i];
    }
}

int main(void) {
    int x = 3, y = 5;
    hoan_doi(&x, &y);
    printf("x=%d y=%d\n", x, y);

    int arr[] = {8, -4, 17, 0, 3};
    int mn, mx;
    min_max(arr, 5, &mn, &mx);
    printf("min=%d max=%d\n", mn, mx);
    return 0;
}`,
    hints: ['Cần một biến tạm: int tmp = *a;', 'Gán qua con trỏ: *mn = arr[i];'],
    expect: 'x=5 y=3\nmin=-4 max=17'
  },
  quiz: [
    { q: '`int *p = NULL; *p = 5;` dẫn đến?', options: ['p trỏ tới 5', 'Segmentation fault — giải tham chiếu con trỏ NULL'], a: 1, explain: 'NULL không trỏ tới vùng nhớ hợp lệ.' },
    { q: '`arr[i]` tương đương với?', options: ['&arr + i', '*(arr + i)', 'arr * i'], a: 1, explain: 'Chỉ số mảng chính là số học con trỏ.' }
  ],
  cards: [['& và * với con trỏ?', '&x: địa chỉ của x. *p: giá trị tại địa chỉ p chứa.'], ['Vì sao hàm cần con trỏ để sửa biến?', 'C truyền tham trị (bản sao). Truyền địa chỉ thì hàm sửa được bản gốc.']],
  resources: ['beej-c', 'pythontutor', 'cs50x']
},
{
  id: 'c-06', track: 'c', title: 'Chuỗi, struct & bộ nhớ động', minutes: 30, xp: 90,
  goals: ['Chuỗi là mảng char kết thúc bằng \\0', 'Gom dữ liệu bằng struct', 'malloc / free', 'Sắp xếp bằng qsort'],
  body: [
    { code: C`
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char ten[32];
    double diem;
} SinhVien;

int so_sanh(const void *a, const void *b) {        // dùng cho qsort
    double d = ((const SinhVien*)b)->diem - ((const SinhVien*)a)->diem;
    return (d > 0) - (d < 0);                      // giảm dần
}

int main(void) {
    int n = 3;
    SinhVien *ds = malloc(n * sizeof(SinhVien));   // cấp phát trên heap
    if (ds == NULL) return 1;                      // luôn kiểm tra!

    strcpy(ds[0].ten, "An");   ds[0].diem = 7.5;
    strcpy(ds[1].ten, "Binh"); ds[1].diem = 9.0;
    strcpy(ds[2].ten, "Chi");  ds[2].diem = 8.25;

    qsort(ds, n, sizeof(SinhVien), so_sanh);
    for (int i = 0; i < n; i++) printf("%s %.2f\n", ds[i].ten, ds[i].diem);

    free(ds);                  // trả lại bộ nhớ — quên = rò rỉ bộ nhớ
    return 0;
}`, lang: 'c' },
    { table: [['Vùng nhớ', 'Biến', 'Ai quản lý'], ['Stack', 'biến cục bộ trong hàm', 'Tự động, biến mất khi hàm kết thúc'], ['Heap', 'malloc / calloc / realloc', 'BẠN — phải free']] },
    { warn: '`p->x` là viết tắt của `(*p).x` — dùng khi có con trỏ tới struct.' }
  ],
  exercise: {
    lang: 'c',
    prompt: 'Viết `int dem_nguyen_am(const char *s)` đếm nguyên âm (a e i o u, cả hoa lẫn thường) bằng cách duyệt tới khi gặp `\'\\0\'`. Rồi dùng struct `Diem { int x, y; }` và hàm `int khoang_cach_manhattan(Diem a, Diem b)` = |x1−x2| + |y1−y2|.\n\nOutput:\n```\nNguyen am: 4\nManhattan: 7\n```',
    starter: C`
#include <stdio.h>
#include <stdlib.h>

typedef struct { int x, y; } Diem;

int dem_nguyen_am(const char *s) {
    int dem = 0;
    // duyệt s[i] cho tới khi s[i] == '\0'
    return dem;
}

int khoang_cach_manhattan(Diem a, Diem b) {
    return 0;
}

int main(void) {
    printf("Nguyen am: %d\n", dem_nguyen_am("Hello World Of C"));
    Diem a = {1, 2}, b = {4, 6};
    printf("Manhattan: %d\n", khoang_cach_manhattan(a, b));
    return 0;
}`,
    solution: C`
#include <stdio.h>
#include <stdlib.h>

typedef struct { int x, y; } Diem;

int dem_nguyen_am(const char *s) {
    int dem = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        char c = s[i] | 32;   /* chuyển về chữ thường (chỉ đúng với chữ cái) */
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') dem++;
    }
    return dem;
}

int khoang_cach_manhattan(Diem a, Diem b) {
    return abs(a.x - b.x) + abs(a.y - b.y);
}

int main(void) {
    printf("Nguyen am: %d\n", dem_nguyen_am("Hello World Of C"));
    Diem a = {1, 2}, b = {4, 6};
    printf("Manhattan: %d\n", khoang_cach_manhattan(a, b));
    return 0;
}`,
    hints: ['for (int i = 0; s[i] != \'\\0\'; i++)', 'tolower() trong <ctype.h> cũng chuyển chữ thường.', 'abs() nằm trong <stdlib.h>.'],
    expect: 'Nguyen am: 4\nManhattan: 7'
  },
  quiz: [
    { q: 'Quên gọi free() sau malloc gây ra?', options: ['Lỗi biên dịch', 'Rò rỉ bộ nhớ (memory leak)', 'Không sao cả'], a: 1, explain: 'Chương trình chạy lâu sẽ ngốn dần bộ nhớ. Dùng valgrind / AddressSanitizer để phát hiện.' },
    { q: 'Độ dài thật trong bộ nhớ của chuỗi "abc"?', options: ['3 byte', '4 byte (kể cả \\0)'], a: 1, explain: 'strlen trả 3, nhưng mảng cần 4 byte.' }
  ],
  cards: [['Stack vs heap?', 'Stack: biến cục bộ, tự giải phóng. Heap: malloc, phải tự free.'], ['p->x nghĩa là?', '(*p).x — truy cập trường của struct qua con trỏ.']],
  resources: ['beej-c', 'cs50x', 'ostep']
}
);
