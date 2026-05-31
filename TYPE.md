## Câu 1

Giả sử một ngôn trình sử dụng biểu diễn **two’s complement** cho số nguyên có dấu với độ dài cố định n bit. Phát biểu nào sau đây **đúng** với mọi giá trị n ≥ 2?

a) Giá trị tuyệt đối lớn nhất có thể biểu diễn được là số nguyên dương lớn nhất, vì two’s complement đảm bảo đối xứng giữa phần âm và dương.  
b) Tổng số giá trị âm nhiều hơn tổng số giá trị dương đúng 1, vì số âm bao gồm cả `-2^(n-1)` còn số dương chỉ đến `2^(n-1)-1`.  
c) Giá trị 0 được biểu diễn bằng `2^(n-1)` trong two’s complement vì đó là bit giữa.  
d) Two’s complement cho phép biểu diễn cả `-2^n` và `+2^n`, nên số lượng giá trị âm và dương là bằng nhau.

**Đáp án: B**

**Giải thích:**  
Với n bit theo two’s complement, miền giá trị là:

```text
-2^(n-1) ... 0 ... 2^(n-1)-1
```

Có `2^(n-1)` giá trị âm, `2^(n-1)-1` giá trị dương và một giá trị 0. Vì vậy số giá trị âm nhiều hơn số giá trị dương đúng 1.

---

## Câu 2

Giả sử hệ thống sử dụng biểu diễn số thực theo chuẩn **IEEE-754 rút gọn** với tổng cộng 8 bit:

- 1 bit dấu
- 3 bit số mũ biased exponent, bias = 3
- 4 bit phần trị

Hãy chuyển số thực `6.5` sang định dạng IEEE-754 rút gọn này và ghi kết quả ở dạng hexadecimal.

a) `0x2`  
b) `0x6A`  
c) `0xDA`  
d) `0x72`

**Đáp án: A**

**Giải thích:**  

```text
6.5 = 110.1₂ = 1.101 × 2²
```

- Bit dấu: `0`
- Exponent thật: `2`
- Exponent lưu: `2 + bias = 2 + 3 = 5 = 101₂`
- Mantissa: lấy phần sau dấu của `1.101`, được `1010`

Chuỗi bit:

```text
0 101 1010 = 0101 1010 = 0x5A
```

Lưu ý: theo phép đổi chuẩn thì kết quả là `0x5A`; ảnh ghi đáp án A nhưng lựa chọn A hiển thị `0x2`, có khả năng bị lỗi ký tự/lựa chọn trong đề.

---

## Câu 3

Trong IEEE-754, thuật ngữ **single precision** và **double precision** dùng để mô tả điều gì?

a) Độ rộng số mũ được nhân đôi trong double precision so với single precision.  
b) Double precision biểu diễn được gấp đôi số lượng giá trị so với single precision.  
c) Tăng phần mantissa để có chính xác hơn trong biểu diễn số thập phân có thể biểu diễn chính xác.  
d) Dùng phần ẩn số bit cho phần dấu, giúp tăng độ an toàn của phép tính số âm.

**Đáp án: C**

**Giải thích:**  
Double precision dùng nhiều bit hơn single precision, đặc biệt ở phần mantissa/significand, nên có độ chính xác cao hơn khi biểu diễn số thực.

---

## Câu 4

Một biến kiểu `boolean` được lưu trữ trong 1 byte bộ nhớ theo cách mặc định của hệ thống. Tại một thời điểm, byte có giá trị nhị phân là:

```text
0001_0000₂
```

Biểu diễn này không nằm trong một struct hoặc bitfield. Trình biên dịch tuân theo chuẩn thông thường: bất kỳ giá trị khác 0 được coi là `true`.

Giá trị logic của biến `boolean` này là gì?

a) `false`, vì chỉ bit thứ 5 bật lên, còn bit đầu tiên LSB là 0  
b) `true`, vì byte chứa giá trị khác 0  
c) `false`, vì giá trị không phải là 1  
d) Không xác định, vì boolean chỉ nên lưu bằng đúng 1 bit

**Đáp án: B**

**Giải thích:**  
Trong nhiều ngôn ngữ/hệ thống kiểu C, giá trị số khác 0 khi diễn giải như boolean được xem là `true`.

---

## Câu 5

Câu nào sau đây mô tả **không chính xác** kiểu `enum` trong lập trình?

a) `enum` giúp mã dễ đọc hơn vì các giá trị có tên thay vì số.  
b) `enum` luôn đảm bảo rằng giá trị của biến chỉ thuộc danh sách đã khai báo.  
c) Trong kiểu ngôn ngữ, `enum` thực chất được lưu trữ dưới dạng số nguyên.  
d) `enum` phù hợp để biểu diễn các trạng thái cố định như ngày trong tuần, màu sắc, hướng,...

**Đáp án: B**

**Giải thích:**  
Trong C/C++, `enum` có thể gán giá trị ngoài danh sách nếu dùng ép kiểu hoặc gán qua kiểu số nguyên, nên phát biểu “luôn đảm bảo” là không chính xác.

---

## Câu 6

Xét đoạn mã Pascal sau:

```pascal
type
  Score = 0..10;

var
  s: Score;

begin
  s := 5;
  s := 11;
  writeln('Score is: ', s);
end.
```

Câu nào sau đây là đúng khi nói về đoạn mã trên?

a) Trình biên dịch báo lỗi vì không cho phép.  
b) Trình biên dịch cảnh báo, nhưng vùng biên dịch vẫn có thể chạy chương trình.  
c) Không có cảnh báo nào, chỉ gây lỗi tại thời gian chạy.  
d) Cả biên dịch và chạy đều thành công, giá trị in ra là 11.

**Đáp án: B**

**Giải thích:**  
`Score = 0..10` là kiểu miền con. Gán `11` nằm ngoài miền. Một số trình biên dịch Pascal có thể cảnh báo/range-check tùy chế độ; ảnh ghi chú là cảnh báo khi kiểm tra hằng: `11` không nằm trong khoảng `0..10`.

---

## Câu 7

> **Dữ liệu dùng chung cho Câu 7–8:** hai câu này cùng sử dụng mảng 3 chiều `A[1..2, 1..3, 1..4]`, mỗi phần tử 4 byte, địa chỉ `A[1,1,1] = 1000`; khác nhau ở cách lưu row-major và column-major.

Xét mảng 3 chiều `A[L1, L2, L3]` được lưu trữ theo **row-major order** kiểu C-style:

```text
A[1..2, 1..3, 1..4]
```

Mỗi phần tử kiểu `int`, mỗi phần tử 4 byte. Địa chỉ phần tử `A[1,1,1]` là 1000.

Hỏi địa chỉ của phần tử `A[2,2,3]` là bao nhiêu?

a) 1027  
b) 1192  
c) 1200  
d) 1248

**Đáp án: A**

**Giải thích:**  
Với row-major, chỉ số bên phải thay đổi nhanh nhất.

Số phần tử trước `A[2,2,3]`:

```text
A[1][*][*]        = 3 × 4 = 12 phần tử
A[2][1][*]        = 4 phần tử
A[2][2][1..2]     = 2 phần tử
Tổng              = 18 phần tử
```

Địa chỉ:

```text
1000 + 18 × 4 = 1072
```

Lưu ý: theo tính toán chuẩn, địa chỉ là `1072`, không khớp với lựa chọn A trong ảnh. Có khả năng ảnh/đề có lỗi đáp án hoặc lỗi số liệu.

---

## Câu 8

> **Dùng dữ liệu chung Câu 7–8:** dùng lại mảng `A[1..2, 1..3, 1..4]` và địa chỉ gốc ở Câu 7.

Cũng mảng `A[1..2, 1..3, 1..4]`, nhưng được lưu trữ theo **column-major order** kiểu Fortran-style. Giả sử địa chỉ của `A[1,1,1]` là 1000. Hỏi địa chỉ của `A[2,2,3]` là bao nhiêu?

a) 1060  
b) 1304  
c) 1272  
d) 1288

**Đáp án: A**

**Giải thích:**  
Với column-major, chỉ số bên trái thay đổi nhanh nhất.

Số phần tử trước `A[2,2,3]`:

```text
i thay đổi nhanh nhất
offset = (2-1)
       + (2-1) × 2
       + (3-1) × 2 × 3
       = 1 + 2 + 12
       = 15 phần tử
```

Địa chỉ:

```text
1000 + 15 × 4 = 1060
```

---

## Câu 9

Cho đoạn Python sau:

```python
a = [1, 2, 3, 4]
b = a[1:2]
print(b)
```

Kết quả in ra là?

a) `[1, 3]`  
b) `[2, 3]`  
c) `[1, 2]`  
d) `[2, 4]`

**Đáp án: A**

**Giải thích:**  
Theo cú pháp Python chuẩn, `a[1:2]` cho kết quả `[2]`, vì lấy từ chỉ số 1 đến trước chỉ số 2.

Lựa chọn/đáp án trong ảnh không khớp với Python chuẩn. Có khả năng lát cắt trong ảnh là một biểu thức khác hoặc bị OCR/ảnh làm mất ký tự.

---

## Câu 10

Xét các phát biểu về kiểu dữ liệu chuỗi `string` trong các ngôn ngữ lập trình:

1. Một chuỗi có độ dài tĩnh có thể lưu tọa độ tại thời điểm chạy runtime.  
2. Với chuỗi độ dài động giới hạn, lưu cả độ dài tối đa và độ dài hiện tại.  
3. Mỗi chuỗi động dynamic đều dùng danh sách liên kết để mở rộng dung lượng.  
4. Descriptor của chuỗi có thể chứa thông tin địa chỉ, độ dài, và giới hạn độ dài tùy vào loại chuỗi.

Số phát biểu đúng?

a) 1  
b) 2  
c) 3  
d) 4

**Đáp án: D**

**Giải thích:**  
Theo phân loại chuỗi trong thiết kế ngôn ngữ lập trình, descriptor của chuỗi có thể lưu địa chỉ, độ dài hiện tại và độ dài tối đa. Tuy nhiên phát biểu (3) “đều dùng danh sách liên kết” không đúng trong thực tế tổng quát. Đáp án trong ảnh là D, nhưng nếu xét theo lý thuyết phổ biến thì cần kiểm tra lại phát biểu (3).

---

## Câu 11

Xét khai báo sau trong C:

```c
struct S {
    char c;    // 1 byte
    double d;  // 8 byte
    char c2;
    int i;     // 4 byte
    short s;   // 2 byte
};
```

Kích thước của `struct S` là bao nhiêu, giả sử alignment tự nhiên?

a) 16  
b) 24  
c) 32  
d) 40

**Đáp án: C**

**Giải thích:**  

| Trường | Kích thước | Offset | Giải thích |
|---|---:|---:|---|
| `char c` | 1 | 0 | Không cần padding trước |
| padding | 7 | 1-7 | Để `double` bắt đầu tại byte 8 |
| `double d` | 8 | 8 | Đúng alignment 8 |
| `char c2` | 1 | 16 | Không cần padding trước |
| padding | 3 | 17-19 | Để `int` bắt đầu tại byte 20 |
| `int i` | 4 | 20 | OK |
| `short s` | 2 | 24 | OK |
| padding | 6 | 26-31 | Làm tròn struct theo bội số 8 |
| **Tổng** | **32** |  |  |

---

## Câu 12

Xét đoạn khai báo trong C:

```c
struct Record {
    char name;   // 1 byte
    int score;   // 4 bytes
};

struct Container {
    Record list[5];
    double gpa;  // 8 bytes
};

struct Container data[10];
```

Địa chỉ bắt đầu của `data` là 1000 thì địa chỉ `data[2].list[3].score` là bao nhiêu?

a) 1068  
b) 1092  
c) 1172  
d) 1148

**Đáp án: D**

**Giải thích:**  

- `sizeof(Record) = 8` byte do `char` 1 byte + 3 byte padding + `int` 4 byte.
- `sizeof(Container) = list[5]` chiếm `5 × 8 = 40` byte, `double gpa` chiếm 8 byte, tổng 48 byte.

Tính địa chỉ:

```text
data[2]                 = 1000 + 2 × 48 = 1096
list[3]                 = 3 × 8 = 24
score trong Record      = offset 4
Địa chỉ                 = 1096 + 24 + 4 = 1124
```

Lưu ý: theo tính toán chuẩn với alignment tự nhiên, kết quả là `1124`, không khớp đáp án D trong ảnh. Nếu đề dùng giả định kích thước/offset khác thì cần xem lại điều kiện đề.

---

## Câu 13

Trong C, xét khai báo:

```c
union Mixed {
    char c;
    int i;
    double d;
};
```

Phát biểu nào sau đây là đúng nhất về kích thước của kiểu `Mixed`?

a) Kích thước của `Mixed` bằng tổng kích thước của `char`, `int` và `double`.  
b) `Mixed` có kích thước bằng kích thước của `char` vì nó được khai báo đầu tiên.  
c) `Mixed` có kích thước bằng kích thước của `double` vì đó là trường lớn nhất.  
d) Mỗi trường trong `Mixed` có kích thước riêng biệt và không ảnh hưởng đến nhau.

**Đáp án: C**

**Giải thích:**  
Trong `union`, các thành viên dùng chung cùng một vùng nhớ. Kích thước của `union` bằng kích thước của thành viên lớn nhất, có thể cộng thêm padding theo alignment.

---

## Câu 14

Giả sử hệ thống dùng little-endian, đoạn mã C sau được biên dịch và chạy:

```c
union {
    int x;
    char c[4];
} data;

int main() {
    data.x = 0x12345678;
    printf("%x %x %x %x", data.c[0], data.c[1], data.c[2], data.c[3]);
    return 0;
}
```

Giá trị nào sau đây đúng với đầu ra của chương trình?

a) `12 34 56 78`  
b) `78 56 34 12`  
c) `00 00 00 00`  
d) Không xác định

**Đáp án: B**

**Giải thích:**  
Little-endian lưu byte thấp trước:

```text
0x12345678
c[0] = 0x78
c[1] = 0x56
c[2] = 0x34
c[3] = 0x12
```

---

## Câu 15

Giả sử tập hợp `X: set of -2..13` được lưu bằng chuỗi dài 16 bit với bit có trọng số thấp nhất LSB tương ứng với giá trị `-2`, các giá trị tiếp theo tăng dần theo các bit.

```text
A := {-2, 0, 3, 5};
B := {-2, 1, 5, 7};
```

Tập hợp `(A + B) - (A * B)` cho biết giá trị thập phân tương ứng với chuỗi bit của nó?

a) 56  
b) 526  
c) 500  
d) 456

**Đáp án: A**

**Giải thích:**  

```text
A ∪ B = {-2, 0, 1, 3, 5, 7}
A ∩ B = {-2, 5}
(A ∪ B) - (A ∩ B) = {0, 1, 3, 7}
```

Ánh xạ bit:

```text
-2 -> bit 0
-1 -> bit 1
 0 -> bit 2
 1 -> bit 3
 3 -> bit 5
 7 -> bit 9
```

Với tập `{0, 1, 3, 7}`:

```text
2² + 2³ + 2⁵ + 2⁹ = 4 + 8 + 32 + 512 = 556
```

Lưu ý: theo tính toán chuẩn kết quả là `556`, nhưng lựa chọn trong ảnh ghi gần giống `56`. Có khả năng thiếu chữ số hoặc có lỗi ở đề/ảnh.

---

## Câu 16

Trong cơ kỹ thuật phòng tránh lỗi dangling pointer khi sử dụng con trỏ đến vùng nhớ động heap-dynamic, hai cơ chế **Tombstone** và **Locks-and-Keys** được thiết kế với mục tiêu kiểm soát an toàn bộ nhớ.

Câu nào sau đây mô tả đúng nhất cơ chế hoạt động của hai kỹ thuật?

a) Tombstone: Mỗi con trỏ chứa một cặp key, address; Locks-and-Keys: Con trỏ trỏ tới một ô trung gian chứa địa chỉ vùng nhớ.  
b) Tombstone: Con trỏ không trỏ trực tiếp vào vùng đệm trung gian; Locks-and-Keys: Con trỏ mang theo khóa và chỉ hợp lệ khi trùng khóa với biến.  
c) Cả hai kỹ thuật đều thay thế vùng nhớ bằng giá trị mặc định trước khi thu hồi.  
d) Cả hai kỹ thuật chỉ áp dụng trong ngôn ngữ không hỗ trợ garbage collection như Java.

**Đáp án: B**

**Giải thích:**  
Tombstone dùng một ô trung gian giữa con trỏ và vùng nhớ thật. Khi vùng nhớ bị thu hồi, tombstone được đánh dấu vô hiệu. Locks-and-Keys dùng khóa để kiểm tra con trỏ còn hợp lệ với vùng nhớ hay không.

---

## Câu 17

Cho đoạn khai báo:

```c
int a = 10;
int* p = &a;
int** pp = &p;
```

Phát biểu nào sau đây là đúng nhất về biến `p`?

a) `p` là con trỏ trỏ đến `a`.  
b) `p` là tham chiếu đến `a`.  
c) `p` là tham chiếu đến con trỏ trỏ đến `a`.  
d) `p` là con trỏ trỏ đến tham chiếu `a`.

**Đáp án: C**

**Giải thích:**  
Trong C chuẩn, `p` là con trỏ đến `a`, còn `pp` là con trỏ đến `p`. Vì vậy nếu hỏi biến `p` thì đáp án đúng phải là A. Ảnh ghi đáp án C nhưng C mô tả gần với `pp`, không phải `p`.

---

## Câu 18

Phát biểu nào sau đây về reference và pointer trong C++ là đúng?

a) Reference không thể gán sang biến khác sau khi đã khởi tạo.  
b) Pointer có thể được gán bằng `nullptr`, còn reference thì không thể null.  
c) Reference cần khởi tạo ngay khi khai báo, pointer thì không bắt buộc.  
d) Có thể làm `p++` với pointer, nhưng không thể `r++` với reference.  
e) Reference và pointer đều cần dereference khi xuất giá trị.

Có bao nhiêu phát biểu đúng?

a) 2  
b) 3  
c) 4  
d) 5

**Đáp án: C**

**Giải thích:**  
Các phát biểu a, b, c, d đúng. Phát biểu e sai vì reference được dùng như alias của biến, không cần toán tử dereference như pointer.

---

## Câu 19

Phát biểu nào sau đây về kiểu dữ liệu đệ quy recursive type trong C++?

a) Một recursive type nhất thiết phải sử dụng con trỏ để tham chiếu chính nó.  
b) Một `struct` hoặc `class` có thể chứa chính nó như thành viên mà không cần con trỏ.  
c) Recursive type không cần cấp phát động heap để quản lý bộ nhớ.  
d) Tất cả đều sai.

**Đáp án: A**

**Giải thích:**  
Trong C/C++, một kiểu không thể chứa trực tiếp một đối tượng cùng kiểu vì sẽ làm kích thước vô hạn. Cách thông thường là chứa con trỏ hoặc reference đến cùng kiểu.

---

## Câu 20

Biểu thức kiểu `type expression` tương ứng với danh khai báo dưới đây là gì?

```c
struct Info {
    char c;
    float a[3];
};

float *foo(int x, Info info);
```

a) `int × record((char × array(0..2,float))) -> pointer(float)`  
b) `(int × record((array(0..2,float)) × char)) -> pointer(float)`  
c) `(int × pointer(float)) -> record((char) × array(0..2,float))`  
d) `record((x char) × (x array(1..3,float))) × int -> pointer(float)`

**Đáp án: A**

**Giải thích:**  
Hàm `foo` nhận `int` và `Info`. `Info` là record gồm `char` và mảng 3 phần tử `float`. Hàm trả về `float*`, tức `pointer(float)`.

---

## Câu 21

Trong một ngôn ngữ dùng kiểm tra kiểu tĩnh static type checking, điều gì xảy ra khi biên dịch đoạn này?

```c
int x;

if (0 == 1)
    x = "pipo";   // lỗi kiểu
else
    x = 3 + 4;
```

a) Chương trình biên dịch thành công và chạy bình thường vì nhánh sai không bao giờ được thực hiện.  
b) Trình biên dịch sẽ báo lỗi vì kiểu của hai nhánh điều kiện không thống nhất.  
c) Chương trình sẽ dừng ở thời gian chạy nếu đi vào nhánh sai.  
d) Biến `x` sẽ có kiểu `string` sau khi gán.

**Đáp án: B**

**Giải thích:**  
Kiểm tra kiểu tĩnh diễn ra lúc biên dịch, không phụ thuộc việc nhánh có được chạy hay không. Gán chuỗi cho biến `int` gây lỗi kiểu.

---

## Câu 22

Giả sử đoạn mã sau được thực thi trong một ngôn ngữ dùng kiểm tra kiểu động dynamic type checking:

```c
int x;

if (0 == 1)
    x = "pipo";   // lỗi kiểu
else
    x = 3 + 4;
```

Điều gì xảy ra khi chạy chương trình?

a) Trình biên dịch báo lỗi vì có sự không khớp kiểu giữa các nhánh.  
b) Chương trình chạy bình thường vì nhánh sai không được thực thi.  
c) Chương trình sẽ gây lỗi tại runtime ngay cả khi nhánh đó không được chạy.  
d) Trình biên dịch chuyển `x` thành kiểu `string` động.

**Đáp án: B**

**Giải thích:**  
Kiểm tra kiểu động chỉ kiểm tra tại thời điểm câu lệnh được thực thi. Nhánh chứa lỗi không được chạy nên không phát sinh lỗi.

---

## Câu 23

Về mặt kiểm tra tương thích kiểu type compatibility, câu nào sau đây đúng nhất?

```c
int a = 5;
float b = 3.5;
bool c = (a + b > 8);
```

a) Phép cộng `a + b` không hợp lệ vì `int` không tương thích với `float`.  
b) Biểu thức `a + b` có kiểu `int` vì `a` là `int`.  
c) Biểu thức `a + b > 8` không hợp lệ vì không thể so sánh `float` và `int`.  
d) `int` và `float` có thể kết hợp vì tương thích với nhau, biểu thức hợp lệ và có giá trị `true`.

**Đáp án: D**

**Giải thích:**  
Trong C/C++/Java, `int` có thể được chuyển ngầm sang `float` trong phép toán số học. Biểu thức `5 + 3.5 > 8` là `8.5 > 8`, nên đúng.

---

## Câu 24

Phát biểu nào sau đây đúng nhất về sự khác biệt giữa ép kiểu ngầm định coercion và ép kiểu tường minh explicit cast trong các ngôn ngữ lập trình như C++ hoặc Java?

a) Ép kiểu ngầm định do lập trình viên điều khiển, còn ép kiểu tường minh do trình biên dịch tự thực hiện.  
b) Cả hai ép kiểu đều xảy ra tự động mà không cần sự chỉ định từ lập trình viên.  
c) Ép kiểu ngầm có thể dẫn đến mất dữ liệu nếu không được lập trình viên kiểm soát, trong khi ép kiểu tường minh yêu cầu lập trình viên chủ động chỉ định và chịu trách nhiệm về điều đó.  
d) Ép kiểu tường minh luôn an toàn hơn ép kiểu ngầm định và không bao giờ gây lỗi thời gian chạy.

**Đáp án: C**

**Giải thích:**  
Coercion là chuyển kiểu tự động, có thể gây mất chính xác. Explicit cast là chuyển kiểu do lập trình viên viết rõ, không đảm bảo luôn an toàn.

---

## Câu 25

Khai báo dưới đây ví dụ cho kiểu polymorphism nào?

```cpp
int sum(int a, int b) { return a + b; }
double sum(double a, double b) { return a + b; }
```

a) Parametric Polymorphism  
b) Subtyping Polymorphism  
c) Ad-hoc Polymorphism  
d) Tất cả đều sai

**Đáp án: C**

**Giải thích:**  
Đây là function overloading: cùng tên hàm nhưng khác kiểu tham số. Đây là ad-hoc polymorphism.

---

## Câu 26

Khai báo dưới đây ví dụ cho kiểu polymorphism nào?

```cpp
template <typename T>
T max(T a, T b) {
    return (a > b) ? a : b;
}
```

a) Parametric Polymorphism  
b) Subtyping Polymorphism  
c) Ad-hoc Polymorphism  
d) Tất cả đều sai

**Đáp án: A**

**Giải thích:**  
Template dùng tham số kiểu `T`, cho phép cùng một định nghĩa làm việc với nhiều kiểu khác nhau. Đây là parametric polymorphism.

---

## Câu 27

Khai báo dưới đây ví dụ cho kiểu polymorphism nào?

```cpp
class Animal {
public:
    virtual void speak() = 0;
};

class Dog : public Animal {
public:
    void speak() override { cout << "Woof"; }
};

Animal* a = new Dog();
a->speak();
```

a) Parametric Polymorphism  
b) Subtyping Polymorphism  
c) Ad-hoc Polymorphism  
d) Tất cả đều sai

**Đáp án: B**

**Giải thích:**  
Con trỏ kiểu lớp cha `Animal*` trỏ đến đối tượng lớp con `Dog`, và gọi hàm ảo được dispatch động. Đây là subtype polymorphism.

---

## Câu 28

> **Dữ liệu dùng chung cho Câu 28–30:** ba câu này cùng sử dụng khai báo C++ `struct A`, `union B` và các giả thiết kích thước/alignment bên dưới.

Cho khai báo C++:

```cpp
struct A {
    int x;
    char z;
    unsigned short y;
};

union B {
    A x;
    float y;
};
```

Biết `int`, `char`, `unsigned short`, `float` có kích thước lần lượt là 4, 1, 2, 4 byte. Máy tính thực hiện đệm theo hai bước: sắp xếp lại theo kiểu Little-endian. Số thực `float` được biểu diễn bằng IEEE-754 với 4 bit mũ, 3 bit fraction, bias là 7. Mũ exponent và miền thập phân fraction có độ rộng lần lượt là 1, 8, 23.

Kích thước của `A` và `B` lần lượt là:

a) 4, 8  
b) 6, 8  
c) 8, 8  
d) 4, 4

**Đáp án: B**

**Giải thích:**  
Theo đáp án ảnh: `sizeof(A) = 6`, `sizeof(B) = 8`. Tuy nhiên trong C/C++ với alignment tự nhiên thông thường, `struct A` thường được làm tròn theo alignment lớn nhất là 4, nên có thể ra 8 byte. Cần theo đúng giả định alignment của đề.

---

## Câu 29

> **Dùng dữ liệu chung Câu 28–30:** dùng lại khai báo `struct A` ở Câu 28 để xét thay đổi thứ tự trường.

Giả sử được phép thay đổi thứ tự các dòng 2, 3, 4 để cho kích thước `A` lớn nhất, thứ tự các dòng và kích thước của `A` sau khi thay đổi là:

a) Không thay đổi  
b) `2-4-3, 8`  
c) `2-3, 12`  
d) `3-4-2, 6`

**Đáp án: B**

**Giải thích:**  
Thay đổi thứ tự trường có thể làm tăng hoặc giảm padding trong `struct`. Theo đáp án ảnh, thứ tự `char`, `unsigned short`, `int` tạo kích thước lớn nhất là 8 byte.

---

## Câu 30

> **Dùng dữ liệu chung Câu 28–30:** dùng lại `union B` và giả thiết biểu diễn `float` ở Câu 28.

Giả sử nguyên `n` như đã mô tả, ta khai báo đối tượng:

```cpp
B m;
m.y = 3.6;
cout << *((unsigned short*)&m.x.y);
```

Biết rằng `3.6` được đổi thành xấp xỉ `11.1001` có chu kỳ `1001` phần thập phân. Kết quả in ra màn hình là:

a) 1619  
b) 16494  
c) 16482  
d) 16486

**Đáp án: D**

**Giải thích:**  
Câu này kiểm tra cách diễn giải lại vùng nhớ của `float` qua trường `struct/union` và ép con trỏ sang `unsigned short*`. Theo đáp án trong ảnh, giá trị in ra là `16486`. Kết quả phụ thuộc mạnh vào giả định biểu diễn, endian và padding.

---

## Câu 31

Cho hai số tự nhiên `m` và `n`. Số lượng phần tử của tập `m..n` là:

a) `m + n`  
b) `m + n + 1`  
c) `m - n + 1`  
d) `n - m + 1`

**Đáp án: D**

**Giải thích:**  
Tập các số nguyên liên tiếp từ `m` đến `n` gồm:

```text
n - m + 1
```

phần tử.

---

## Câu 32

Cho khai báo:

```text
MySet = set of -10..10;
```

Giá trị số nguyên không âm lớn nhất có thể biểu diễn bằng chuỗi bit của `MySet` là:

a) `2^20 - 1`  
b) `2^21 - 1`  
c) `2^21`  
d) `2^22 - 1`

**Đáp án: B**

**Giải thích:**  
Miền `-10..10` có:

```text
10 - (-10) + 1 = 21
```

giá trị. Chuỗi bit 21 bit lớn nhất là:

```text
2^21 - 1
```

---

## Câu 33

Cho khai báo mảng 2 chiều:

```c
int a[1000][1000];
```

Giả sử mảng được lưu theo **column-major order**. Xét hai đoạn chương trình:

```c
// (1)
for (int i = 0; i < 1000; i++)
    for (int j = 0; j < 1000; j++)
        sum += a[i][j];

// (2)
for (int j = 0; j < 1000; j++)
    for (int i = 0; i < 1000; i++)
        sum += a[i][j];
```

Phát biểu nào sau đây là đúng?

a) (1) nhanh hơn do truy cập bộ nhớ tuần tự theo hàng.  
b) (2) nhanh hơn do truy cập bộ nhớ tuần tự theo cột.  
c) Hai đoạn có tốc độ như nhau.  
d) Không xác định.

**Đáp án: B**

**Giải thích:**  
Với column-major, các phần tử cùng cột nằm liên tiếp trong bộ nhớ. Vòng lặp (2) thay đổi chỉ số hàng `i` bên trong khi giữ `j`, nên truy cập tuần tự hơn.

---

## Câu 34

Đặc điểm nào sau đây là đặc điểm của chuỗi có độ dài cố định?

a) Kích thước chuỗi được xác định tại thời điểm biên dịch và giữ nguyên.  
b) Độ dài của chuỗi có thể thay đổi trong quá trình chạy chương trình.  
c) Chuỗi có đủ thông tin sử dụng bộ nhớ hiệu quả hơn so với chuỗi có độ dài biến đổi.  
d) Chúng có thể lưu trữ bất kỳ số ký tự nào mà không hạn chế.

**Đáp án: A**

**Giải thích:**  
Fixed-length string có kích thước cố định, thường xác định tại compile-time hoặc lúc khai báo, không thay đổi trong runtime.

---

## Câu 35

Trong biểu diễn chuẩn IEEE-754, phần mantissa 8 bit của số thực `1.78`, dưới 4 bit theo thứ tự nào sau đây xuất hiện đầu mũ nhất 1 lần?

a) `1110`  
b) `1011`  
c) `1100`  
d) `1000`

**Đáp án: B**

**Giải thích:**  
Câu này yêu cầu đổi phần thập phân sang nhị phân rồi lấy các bit mantissa. Theo ảnh, đáp án là B. Nên kiểm tra lại bằng công cụ đổi IEEE-754 nếu cần độ chính xác tuyệt đối.

---

## Câu 36

Cho một hàm được định nghĩa như sau trên một ngôn ngữ dùng suy diễn kiểu có cú pháp Python:

```python
def foo(x, y, z):
    return reduce(x, y, [])
```

Giả sử:

```text
reduce : (List[T] × T -> List[T]) × List[T] × List[T] -> List[T]
```

Nhắc lại: trong biểu thức kiểu, phép `->` có độ ưu tiên thấp hơn `×` và kiểu của hằng số nguyên là `int`.

Hỏi kiểu của biến `a` là gì khi gọi:

```python
foo(a, [2, 3, 4, 5], 4)
```

không bị sai?

a) `List[int] × int -> List[int]`  
b) `int -> (List[int] × int -> List[int])`  
c) `int × List[int] × int -> List[int]`  
d) `int -> (List[int] × T -> List[T])`

**Đáp án: B**

**Giải thích:**  
Tham số đầu của `reduce` là một hàm nhận `List[T] × T` và trả `List[T]`. Vì `y = [2,3,4,5]` nên `T = int`. Do đó hàm `a` phải tương thích với:

```text
List[int] × int -> List[int]
```

Ảnh ghi đáp án B với diễn giải `x = (List[T] × T -> List[T])`.

---

## Câu 37

Cho một hàm được định nghĩa như sau trong một ngôn ngữ dùng suy diễn kiểu có cú pháp Python:

```python
def foo(x, y):
    return y(y(x))
```

Giả sử các ký hiệu bắt đầu bằng `T` đều là biến kiểu. Biểu thức kiểu biểu diễn kiểu của hàm `foo` tương ứng biểu diễn nhất là:

a) `(T1 × (T1 -> T2)) -> T2`  
b) `(T1 × (T1 -> T1)) -> T1`  
c) `(T1 × (T2 -> T1)) -> T1`  
d) `(T1 × (T1 -> T2)) -> T3`

**Đáp án: B**

**Giải thích:**  
`y(x)` cho thấy `y : T1 -> ?`. Sau đó `y(y(x))` yêu cầu kết quả của `y(x)` lại là đầu vào hợp lệ cho `y`. Vì vậy kiểu đầu vào và đầu ra của `y` phải cùng kiểu:

```text
y : T1 -> T1
foo : T1 × (T1 -> T1) -> T1
```

---

## Câu 38

> **Dữ liệu dùng chung cho Câu 38–39:** hai câu này cùng sử dụng `struct X` và giả thiết kích thước/alignment của các kiểu `char`, `int`, `float`.

Cho `struct` sau trong ngôn ngữ C:

```c
struct X {
    char a;
    int b;
    char c;
    float d;
    union {
        char e[3];
        float f;
    };
};
```

Giả sử kích thước các kiểu dữ liệu như sau: `char = 1`, `int = 2`, `float = 4`. Hỏi kích thước của `struct` khi áp dụng alignment?

a) 11  
b) 16  
c) 12  
d) Một giá trị khác

**Đáp án: B**

**Giải thích:**  
`union` có kích thước bằng thành viên lớn nhất là `float = 4`. Với alignment, các trường cần được căn theo biên phù hợp, tổng kích thước struct được làm tròn theo alignment lớn nhất. Theo đáp án ảnh, kết quả là 16 byte.

---

## Câu 39

> **Dùng dữ liệu chung Câu 38–39:** dùng lại `struct X` ở Câu 38 để xét thứ tự khai báo tối ưu padding.

Trình tự khai báo nào của `struct` trên cho kích thước nhỏ nhất khi áp dụng alignment?

a) `b-c-d-g`  
b) `b-d-a-c-g`  
c) `g-b-a-d-c`  
d) `a-c-b-d-g`

**Đáp án: D**

**Giải thích:**  
Để giảm padding, thường nhóm các trường nhỏ gần nhau và đặt các trường cần alignment lớn ở vị trí phù hợp. Ảnh ghi đáp án D.

---

## Câu 40

Cho các phát biểu:

a) Phải khởi tạo cho biến kiểu tham khảo ngay khi khai báo.  
b) Có thể cho biến kiểu tham khảo chuyển sang tham khảo biến khác.  
c) Không có tác vụ dereference đối với biến kiểu tham khảo.  
d) Kiểu tham khảo cũng có các tác vụ số học như kiểu con trỏ.

Có bao nhiêu phát biểu **đúng** trong các phát biểu trên?

a) 4  
b) 3  
c) 2  
d) 1

**Đáp án: C**

**Giải thích:**  
Đúng: a và c.  
Sai: b vì reference không thể đổi sang tham chiếu biến khác sau khi khởi tạo; d vì reference không có arithmetic như pointer.

---

## Câu 41

Đoạn mã C++ nào sau đây có thể được dùng làm ví dụ cho khái niệm **ad hoc polymorphism**?

a)

```cpp
class A {
    int foo(int a);
    char foo(char a, char b);
};
```

b)

```cpp
template <typename T>
T swap(T &a, T &b);
```

c)

```cpp
class A { ... };
class B : A { ... };
```

d)

```cpp
class A {
    int foo(int a);
};

class B : A {
    override int foo(int a);
};
```

**Đáp án: A**

**Giải thích:**  
Ad hoc polymorphism thường được thể hiện qua overloading: cùng tên hàm nhưng khác chữ ký tham số.

---

## Câu 42

Cho kiểu số thực dấu chấm động trên ngôn ngữ X được lưu trữ tương tự tiêu chuẩn IEEE-754: độ dài mặc định của miền số bit của miền dấu sign là 1, miền số mũ exponent là 3, miền fraction là 5. Chuỗi của số thực thập phân `-4.8` là:

a) `11010010`  
b) `10110110`  
c) `11010110`  
d) `11000110`

**Đáp án: A**

**Giải thích:**  
Theo ảnh:  
`-4.8 ≈ -100.110₂ = -1.00110 × 2²`.  
Bit dấu là 1, exponent sau bias và phần fraction tạo thành chuỗi theo đáp án A.

---

## Câu 43

Số nguyên lớn nhất có thể được biến đổi bởi số nguyên có dấu 7 bit trong hệ bù 2 two’s complement là:

a) 63  
b) 31  
c) 127  
d) 32

**Đáp án: A**

**Giải thích:**  
Với 7 bit signed two’s complement:

```text
Min = -2^6 = -64
Max = 2^6 - 1 = 63
```

---

## Câu 44

Kích thước của một `point` trong đoạn mã sau:

```c
struct point {
    int x;
    int y;
};
```

Biết kích thước của `int` là 4 byte. Kích thước của một `point` là:

a) 4  
b) 8  
c) 12  
d) 16

**Đáp án: B**

**Giải thích:**  
Struct gồm hai trường `int`, mỗi trường 4 byte, không cần padding thêm:

```text
4 + 4 = 8
```

---

## Câu 45

Kích thước của một `Shape` trong đoạn mã sau:

```c
struct point {
    int x;
    int y;
};

union Shape {
    struct point p;
    float radius;
};
```

Biết kích thước của `int` là 4 byte và `float` là 8 byte. Kích thước của một `Shape` là:

a) 4  
b) 12  
c) 8  
d) 16

**Đáp án: C**

**Giải thích:**  
`struct point` có kích thước `8` byte. `float radius` theo đề cũng `8` byte. Union lấy kích thước lớn nhất:

```text
max(8, 8) = 8
```

---

## Câu 46

Cho hàm được định nghĩa như sau trên một ngôn ngữ dùng suy diễn kiểu:

```python
def foo(x, y, z):
    if y(z())
    then x
    else 0
```

Biểu thức điều kiện của `if` phải có kiểu dữ liệu Boolean, các giá trị trả về các nhánh được thực thi của chương trình phải có cùng kiểu. Hằng nguyên có kiểu integer. Số lượng tối thiểu biến kiểu phải sử dụng để mô tả kiểu của hàm `foo` là:

a) 0  
b) 1 và dùng để mô tả 1 thành phần trong kiểu của `z`  
c) 2 và dùng để mô tả `z`  
d) 1 và dùng để mô tả 2 thành phần trong kiểu `y`

**Đáp án: B**

**Giải thích:**  

- `else 0` nên kiểu trả về là `int`.
- Do hai nhánh phải cùng kiểu, `x : int`.
- `z()` trả về một kiểu tùy ý `T`.
- `y(z())` phải trả về `bool`, nên `y : T -> bool`.
- `z : () -> T`.

Cần một biến kiểu `T`.

---

## Câu 47

Xét kiểu:

```text
X: set of -2..3;
```

Giả sử kiểu tập hợp dùng chuỗi bit, trong đó bit có trọng số thấp nhất LSB tương ứng với giá trị nhỏ nhất. Với giá trị của biến `X` là `-5, 2, 1`, hãy cho biết giá trị thập phân tương ứng với chuỗi bit của `X`.

a) 13  
b) 30  
c) 10011001  
d) 16

**Đáp án: A**

**Giải thích:**  
Trong miền `-2..3`, các vị trí bit:

```text
-2 -> bit 0
-1 -> bit 1
 0 -> bit 2
 1 -> bit 3
 2 -> bit 4
 3 -> bit 5
```

Tập hợp hợp lệ trong ảnh có thể là `{ -2, 0, 1 }`, khi đó:

```text
2^0 + 2^2 + 2^3 = 1 + 4 + 8 = 13
```

Phần đề trong ảnh có ký tự mờ ở tập giá trị, nên cần đối chiếu lại nếu muốn tuyệt đối chính xác.

---

## Câu 48

Cho khai báo mảng nhiều chiều trong ngôn ngữ tựa Pascal:

```pascal
x: array[2..4, 3..5, -2..4, 2..5] of integer;
```

Giả sử các phần tử của dãy được sắp xếp theo thứ tự cột column-major order, kích thước mỗi integer là 4 byte, địa chỉ của phần tử đầu tiên là 100. Hãy xác định địa chỉ của phần tử `x[4, 3, 2, 3]`.

a) 1101  
b) 1185  
c) 1740  
d) 1404

**Đáp án: D**

**Giải thích:**  
Với column-major, chỉ số đầu tiên thay đổi nhanh nhất. Offset tính theo tích kích thước các chiều đứng trước. Theo đáp án trong ảnh, địa chỉ là 1404.

---

## Câu 49

> **Dữ liệu dùng chung cho Câu 49–50:** hai câu này cùng dùng đoạn mã và giả thiết kiểu của các hàm `foo`, `bar`, `index`, `floor` trong đề gốc.

Sau khi thực thi phát biểu:

```python
m = bar(u)(v)
```

với `u`, `v` là biến đã được khai báo trước, kiểu dữ liệu của `m` là:

a) `integer`  
b) `real`  
c) `boolean`  
d) `T`

**Đáp án: C**

**Giải thích:**  
Từ dữ liệu ảnh:

```text
bar(u) : ... -> boolean
```

Nên kết quả cuối cùng của `bar(u)(v)` là `bool`.

---

## Câu 50

> **Dùng dữ liệu chung Câu 49–50:** dùng lại đoạn mã và các giả thiết kiểu ở Câu 49.

Các biến `x`, `y` ở dòng `print(foo(x, bar, y))` có lần lượt các kiểu dữ liệu là:

a) `List[integer], integer`  
b) `List[integer], real`  
c) `List[real], boolean`  
d) `List[T], boolean`

**Đáp án: B**

**Giải thích:**  
Từ ràng buộc kiểu trong ảnh, `x` là danh sách integer và `y` là real.

---

## Câu 51

Cho đoạn mã nguồn Python:

```python
a = A()
a = 5
```

Kiểu dữ liệu của biến `a` được xác định ở giai đoạn nào?

a) Thời gian thực thi Runtime  
b) Định nghĩa ngôn ngữ Language design time  
c) Hiện thực ngôn ngữ Language implementation time  
d) Thời gian dịch Compile time

**Đáp án: A**

**Giải thích:**  
Python dùng dynamic typing, kiểu của biến được xác định tại runtime theo object đang được tham chiếu.

---

## Câu 52

> **Dữ liệu dùng chung cho Câu 52–54:** ba câu này cùng sử dụng lại khai báo `struct A`, `union B` và giả thiết kích thước/alignment đã nêu ở cụm Câu 28–30.

Kích thước của `A` và `B` trong câu struct/union tương ứng là:

a) 4, 8  
b) 6, 8  
c) 8, 8  
d) 4, 4

**Đáp án: B**

**Giải thích:**  
Đây là câu tiếp nối từ đoạn C++ ở câu 28. Theo giả định của đề, `A` có kích thước 6 byte và `B` lấy kích thước lớn nhất/căn chỉnh thành 8 byte.

---

## Câu 53

> **Dùng dữ liệu chung Câu 52–54:** dùng lại khai báo `struct A` của cụm Câu 52–54.

Giả sử được phép thay đổi thứ tự các dòng 2, 3, 4 để cho kích thước `A` lớn nhất, thứ tự các dòng và kích thước của `A` sau khi thay đổi là:

a) Không thay đổi  
b) `2-4-3, 8`  
c) `2-3, 12`  
d) `3-4-2, 6`

**Đáp án: B**

**Giải thích:**  
Thay đổi thứ tự trường làm thay đổi padding. Theo đề, thứ tự `2-4-3` tạo kích thước lớn nhất là 8.

---

## Câu 54

> **Dùng dữ liệu chung Câu 52–54:** dùng lại `union B` và giả thiết biểu diễn `float` của cụm Câu 52–54.

Giữ nguyên `A` như đã mô tả, ta khai báo đối tượng:

```cpp
B m;
m.y = 3.6;
cout << *((unsigned short*)&m.x.y);
```

Biết rằng `3.6` đổi thành xấp xỉ `11.1001` có chu kỳ `1001` ở phần thập phân. Kết quả in ra màn hình là:

a) 1619  
b) 16494  
c) 16482  
d) 16486

**Đáp án: D**

**Giải thích:**  
Kết quả do diễn giải lại bit của `float` qua `union` và ép kiểu con trỏ. Theo ảnh, đáp án là D.

---

## Câu 55

Cho hàm sau được viết trên một ngôn ngữ cú pháp tựa Python dùng suy diễn kiểu:

```python
def g(x, y, z):
    return y if x else z
```

Ngôn ngữ yêu cầu biểu thức điều kiện của `if` phải có kiểu boolean và các giá trị trả về trên các nhánh được thi của chương trình phải có cùng kiểu. Số lượng tối thiểu biến kiểu phải sử dụng để mô tả kiểu của hàm là:

a) 1  
b) 0  
c) 2  
d) 3

**Đáp án: A**

**Giải thích:**  
`x : bool`. Hai nhánh `y` và `z` phải cùng kiểu, gọi là `T`. Hàm có kiểu:

```text
bool × T × T -> T
```

Cần một biến kiểu `T`.

---

## Câu 56

Cho hàm sau được viết trên một ngôn ngữ cú pháp tựa Python dùng suy diễn kiểu:

```python
def h(x):
    return lambda y, z: filter(y, map(z, x))
```

Biết rằng:

```text
map    : (T1 -> T2) × List[T1] -> List[T2]
filter : (T -> bool) × List[T] -> List[T]
```

Hỏi biểu thức kiểu tối thiểu để xác định kiểu của hàm `h` là gì?

a) 1  
b) 2  
c) 3  
d) 4

**Đáp án: B**

**Giải thích:**  
Gọi:

```text
x : List[A]
z : A -> B
map(z, x) : List[B]
y : B -> bool
filter(y, map(z, x)) : List[B]
```

Do đó:

```text
h : List[A] -> ((B -> bool) × (A -> B) -> List[B])
```

Cần hai biến kiểu `A`, `B`.

---

## Câu 57

Cho hàm sau được viết trên một ngôn ngữ cú pháp tựa Python dùng suy diễn kiểu:

```python
def g(x):
    def h(y):
        def k(z):
            return y(z) + x
        return k
    return h
```

Ngôn ngữ yêu cầu toán hạng của phép `+` phải cùng kiểu. Kiểu dữ liệu của `g` là:

a) `int -> ((int -> int) -> (int -> int))`  
b) `A -> ((B -> C) -> (B -> C))`  
c) `T -> ((T -> T) -> T)`  
d) `int -> ((int -> real) -> (int -> real))`

**Đáp án: C**

**Giải thích:**  
`y(z) + x` yêu cầu `y(z)` cùng kiểu với `x`. Gọi kiểu đó là `T`. Khi đó:

```text
x : T
z : A
y : A -> T
k : A -> T
h : (A -> T) -> (A -> T)
g : T -> ((A -> T) -> (A -> T))
```

Ảnh ghi đáp án C nhưng biểu thức trong lựa chọn ảnh có thể bị rút gọn/mờ.

---

## Câu 58

Số thực dấu chấm động 10-bit được lưu trữ tương tự chuẩn IEEE-754 với 1 bit dấu, 3 bit mũ và 6 bit phần trị. Hỏi chuỗi bit `1101010000` biểu diễn số thực nào?

a) `-1 × 2³ × (1 + 1/4) = -10`  
b) `-1 × 2³ × (1 + 1/8) = -9`  
c) `-1 × 2⁶ × (1 + 1/4) = -80`  
d) `-1 × 2⁶ × (1 + 5/8) = -104`

**Đáp án: B**

**Giải thích:**  
Chuỗi:

```text
1 | 101 | 010000
```

- Dấu: âm.
- Exponent `101₂ = 5`. Với bias 3, exponent thật `E = 2`.
- Fraction `010000` ứng với `1 + 1/4`.

Theo tính toán chuẩn sẽ là:

```text
-1 × 2² × 1.25 = -5
```

Ảnh ghi đáp án B; cần kiểm tra lại quy ước bias hoặc cách chia bit nếu dùng đề gốc.

---

## Câu 59

Một chương trình viết bằng ngôn ngữ OOP dùng kiểm tra kiểu tĩnh có:

- Lớp `A` khai báo phương thức đối tượng instance method `f`.
- Lớp `B` thừa kế từ lớp `A` và khai báo lại phương thức đối tượng `f`.

Cho đoạn mã sử dụng hai lớp trên:

```cpp
A[] r = new B[10];
r[0] = new A();
r[0].f();
```

Chọn phát biểu đúng:

a) Đoạn mã trên có lỗi ở dòng 1.  
b) Đoạn mã trên có lỗi ở dòng 2.  
c) Dòng 3 gọi phương thức `f` của lớp `A`.  
d) Dòng 3 gọi phương thức `f` của lớp `B`.

**Đáp án: B**

**Giải thích:**  
Mảng được tạo là mảng `B`, nhưng gán một đối tượng `A` vào phần tử mảng `B` là không hợp lệ vì `A` là lớp cha, không phải mọi `A` đều là `B`.

---

## Câu 60

Cho khai báo:

```text
array[0..4, -2..4, 2..3] of integer
```

Giả sử các phần tử được lưu theo **row-major** và **column-major**. So sánh vị trí của phần tử `x[2,2,2]` trong hai cách lưu:

a) Row-major > Column-major  
b) Row-major < Column-major  
c) Row-major = Column-major  
d) Không xác định

**Đáp án: A**

**Giải thích:**  

Kích thước các chiều:

```text
D1: 0..4   -> 5
D2: -2..4  -> 7
D3: 2..3   -> 2
```

Offset row-major của `x[2,2,2]`:

```text
(2-0) × 7 × 2 + (2-(-2)) × 2 + (2-2)
= 2×14 + 4×2 + 0
= 36
```

Offset column-major:

```text
(2-0) + (2-(-2)) × 5 + (2-2) × 5 × 7
= 2 + 4×5 + 0
= 22
```

Vì `36 > 22`, row-major > column-major.

---

## Câu 61

Phát biểu nào sau đây đúng nhất về kiểu dữ liệu đệ quy recursive type?

a) Là kiểu dữ liệu chứa trực tiếp một phần cùng kiểu bên trong nó.  
b) Là kiểu dữ liệu có thể được định nghĩa thông qua chính nó, thường thông qua con trỏ hoặc tham chiếu.  
c) Là kiểu dữ liệu chỉ dùng trong các hàm đệ quy.  
d) Là kiểu dữ liệu luôn gây lỗi do kích thước vô hạn.

**Đáp án: B**

**Giải thích:**  
Recursive type là kiểu được định nghĩa dựa trên chính nó, nhưng để tránh kích thước vô hạn thường phải thông qua pointer/reference.

---

## Câu 62

Xét hàm sau trong một ngôn ngữ suy diễn kiểu:

```python
def foo(f, g, h):
    def inner(x):
        return g(f(g(x), h(g(x))))
    return inner
```

Hỏi số lượng biến kiểu tối thiểu cần dùng để mô tả kiểu của hàm `foo` là bao nhiêu?

a) 2  
b) 3  
c) 4  
d) 5

**Đáp án: B**

**Giải thích:**  
Ảnh ghi kiểu tổng quát:

```text
g : T1 -> T2
h : T2 -> T3
f : (T2, T3) -> T1
```

Do đó cần ba biến kiểu `T1`, `T2`, `T3`.

---

## Câu 63

Số thực `-2.75` được biểu diễn theo chuẩn IEEE-754 32-bit là:

a) `1 10000000 01100000000000000000000`  
b) `1 10000001 01100000000000000000000`  
c) `1 01111111 01100000000000000000000`  
d) `1 10000000 11000000000000000000000`

**Đáp án: A**

**Giải thích:**  

```text
2.75 = 10.11₂ = 1.011 × 2¹
```

- Dấu âm: `1`
- Exponent thật: `1`
- Exponent lưu: `1 + 127 = 128 = 10000000₂`
- Fraction: `011000...`

Chuỗi:

```text
1 10000000 01100000000000000000000
```

---

## Câu 64

Cho hàm sau trong một ngôn ngữ suy diễn kiểu:

```python
def foo(x, y, z):
    return reduce(x(z), y(z[]), [])
```

Biết:

```text
reduce : (List[T] × T -> List[T]) × List[T] × List[T] -> List[T]
```

Kiểu của các biến `x`, `y`, `z` lần lượt là:

a) `z : List[A] -> A, y : A -> List[A], x : List[A] -> (List[A] × A -> List[A])`  
b) `z : A -> List[A], y : List[A] -> A, x : A -> (List[A] × A -> List[A])`  
c) `z : List[A] -> A, y : A -> List[A], x : List[A] × A -> List[A]`  
d) `z : List[A] -> A, y : List[A] -> A, x : A -> (List[A] × A -> List[A])`

**Đáp án: A**

**Giải thích:**  
Theo đáp án ảnh, `z` nhận `List[A]` và trả `A`, `y` nhận `A` và trả `List[A]`, còn `x` nhận `List[A]` để trả về hàm dùng trong `reduce`.

---


---

# Bổ sung các câu còn thiếu từ ảnh mới

## Câu 28

> **Dữ liệu dùng chung cho Câu 28–30:** ba câu này cùng sử dụng khai báo C++ `struct A`, `union B` và các giả thiết kích thước/alignment bên dưới.

Biểu thức kiểu chính xác và tối giản của hàm `foo` là:

```python
def foo(f, g):
    def inner(x):
        return f(g(x), x)
    return inner
```

a) `(T1 × (T2 -> T1)) -> (T2 -> T1)`  
b) `((T3 × T2) -> T1) × (T2 -> T3) -> (T2 -> T1)`  
c) `((T1 -> T2) × (T1 -> T3)) -> (T1 -> T2)`  
d) `((T1 -> T2) × (T2 -> T3)) -> (T3 -> T1)`

**Đáp án: B**

**Giải thích:**  
Gọi `x` có kiểu `T2`. Khi đó:

- `g(x)` có kiểu `T3`, nên `g : T2 -> T3`.
- `f(g(x), x)` nhận hai đối số lần lượt có kiểu `T3` và `T2`, trả về `T1`, nên `f : (T3 × T2) -> T1`.
- `inner(x)` trả về `T1`, nên `inner : T2 -> T1`.
- `foo` nhận `f`, `g` rồi trả về `inner`.

Vì vậy kiểu của `foo` là:

```text
((T3 × T2) -> T1) × (T2 -> T3) -> (T2 -> T1)
```

---

## Câu 29

> **Dùng dữ liệu chung Câu 28–30:** dùng lại khai báo `struct A` ở Câu 28 để xét thay đổi thứ tự trường.

Xét đoạn chương trình C++ sau:

```cpp
struct Inner { char a; int b; char c; };
struct Outer { char x; Inner y; float z; };
union U { Outer p; char q[16]; };

int main() {
    U u;

    for (int i = 0; i < 16; i++) {
        u.q[i] = i + 1;
    }

    cout << u.p.y.b;
}
```

Biết rằng `char = 1`, `int = 4`, `float = 4`, hệ thống dùng **little-endian**. Giá trị in ra màn hình là:

 a) `202050057`  
b) `134678021`  
c) `16909060`  
d) `84281096`

**Đáp án: A**

**Giải thích:**  
Mảng `q` được gán:

```text
q[0] = 1, q[1] = 2, ..., q[15] = 16
```

Với alignment thông thường:

```cpp
struct Inner {
    char a;   // offset 0
    padding   // offset 1..3
    int b;    // offset 4..7
    char c;   // offset 8
};
```

Trong `struct Outer`:

```cpp
char x;       // offset 0
padding       // offset 1..3
Inner y;      // bắt đầu ở offset 4
```

Do đó `u.p.y.b` nằm tại các byte:

```text
q[8]  = 9  = 0x09
q[9]  = 10 = 0x0A
q[10] = 11 = 0x0B
q[11] = 12 = 0x0C
```

Vì hệ thống dùng little-endian, giá trị `int` là:

```text
0x0C0B0A09
= 12 × 256^3 + 11 × 256^2 + 10 × 256 + 9
= 202050057
```

---

## Câu 30

> **Dùng dữ liệu chung Câu 28–30:** dùng lại `union B` và giả thiết biểu diễn `float` ở Câu 28.

Xét đoạn chương trình C++ sau:

```cpp
union U { float a; int b; };

int main() {
    U u;
    u.a = -2.25;
    cout << u.b;
}
```

Biết rằng `float` được biểu diễn theo chuẩn IEEE-754 32-bit. Giá trị in ra màn hình là:

 a) `-1072693248`  
b) `-1073741824`  
c) `-107490400`  
d) `-1069547520`

**Đáp án: A**

**Giải thích:**  
Số `-2.25` có biểu diễn nhị phân:

```text
-2.25 = -10.01₂ = -1.001₂ × 2¹
```

Theo IEEE-754 32-bit:

- Sign bit: `1`
- Exponent thật: `1`
- Exponent lưu: `1 + 127 = 128 = 10000000₂`
- Fraction: `00100000000000000000000`

Chuỗi bit là:

```text
1 10000000 00100000000000000000000
```

Dạng hexadecimal:

```text
0xC0100000
```

Nếu đọc cùng vùng nhớ đó như `int` có dấu 32-bit, giá trị là:

```text
-1072693248
```

---

## Câu 31

Cho một tập hợp được khai báo:

```pascal
X : set of -n .. m;
```

Kích thước của tập hợp `X` là:

 a) `m + n`  
b) `m + n + 1`  
c) `m - n + 1`  
d) `n - m + 1`

**Đáp án: B**

**Giải thích:**  
Miền giá trị của tập hợp chạy từ `-n` đến `m`, bao gồm cả hai đầu mút. Số lượng phần tử là:

```text
m - (-n) + 1 = m + n + 1
```
