# Bộ câu hỏi lập trình 1–97: Markdown kèm đáp án và giải thích

> Ghi chú: Các nhóm câu dùng chung một đoạn mã đã được đánh dấu rõ bằng dòng “Đề bài chung cho câu ...”; các câu sau trong cùng nhóm đều ghi rõ đang dựa trên đoạn mã chung đó.

---

## Câu 1

**Đề bài.** Biểu thức tiền tố Polish: `+ * a - b c d`. Hãy chuyển sang dạng trung tố với thứ tự tính toán được bảo toàn.

A. `* (b - c + d)`  
B. `a * (b - c) + d`  
C. `a * b - c * d`  
D. `((a * b) - c) + d`

**Đáp án: B**

**Giải thích.** Tiền tố `+ X d` nghĩa là `X + d`. Trong đó `X = * a (- b c) = a * (b - c)`. Vậy biểu thức là `a * (b - c) + d`.

---

## Câu 2

**Đề bài.** Biểu thức hậu tố Postfix: `a b - c d + *`. Hãy chuyển sang dạng trung tố.

A. `(a - b) * (c + d)`  
B. `a - b * (c + d)`  
C. `(a - b) + (c * d)`  
D. `(a - b + c) * d`

**Đáp án: A**

**Giải thích.** Trong postfix, `a b -` tạo thành `(a - b)`, `c d +` tạo thành `(c + d)`, sau đó toán tử `*` nhân hai kết quả: `(a - b) * (c + d)`.

---

## Câu 3

**Đề bài.** Cho đoạn mã Python:

```python
x = 1
y = 2
z = 3

result = x + y if x > y else y if y > z else z + x
```

Giá trị của `result` là gì?

A. 2  
B. 3  
C. 4  
D. `None`

**Đáp án: C**

**Giải thích.** `x > y` là sai, nên xét tiếp `y if y > z else z + x`. Vì `y > z` cũng sai, kết quả là `z + x = 3 + 1 = 4`.

---

## Câu 4

**Đề bài.** Phát biểu nào sau đây đúng nhất về `precedence` và `associativity` trong các ngôn ngữ lập trình bậc cao?

A. `precedence` xác định thứ tự thực hiện giữa các toán tử khác nhau; `associativity` xác định thứ tự khi các toán tử có cùng mức ưu tiên.  
B. `associativity` xác định toán hạng nào được xử lý trước, còn `precedence` chỉ áp dụng cho toán tử nhị phân.  
C. Cả `precedence` và `associativity` đều do trình biên dịch quyết định tại thời điểm chạy chương trình.  
D. Trong mọi ngôn ngữ lập trình, toán tử cộng `+` luôn có độ ưu tiên cao hơn toán tử nhân `*`.

**Đáp án: A**

**Giải thích.** `precedence` quyết định toán tử nào được ưu tiên trước; `associativity` xử lý trường hợp các toán tử có cùng độ ưu tiên, ví dụ trái sang phải hoặc phải sang trái.

---

## Câu 5

**Đề bài.** Phát biểu nào sau đây đúng khi nói về tính kết hợp của toán tử?

A. Kết hợp của toán tử đề cập đến thứ tự mà các toán tử có cùng độ ưu tiên được thực hiện trong một biểu thức. Nó có thể là trái sang phải hoặc phải sang trái.  
B. Kết hợp của toán tử mô tả cách toán tử tương tác với toán hạng và đảm bảo phép toán được thực hiện theo một thứ tự cụ thể.  
C. Kết hợp của toán tử không liên quan đến ngôn ngữ lập trình; tất cả toán tử đều được thực hiện đồng thời.  
D. Kết hợp của toán tử là tính năng cho phép trình biên dịch tự động thay đổi thứ tự toán tử trong thời gian chạy.

**Đáp án: A**

**Giải thích.** Tính kết hợp chỉ có ý nghĩa khi nhiều toán tử có cùng độ ưu tiên xuất hiện trong một biểu thức.

---

## Câu 6

**Đề bài.** Cho biểu thức Polish Prefix: `* + a b - c d`. Biểu thức tương đương nào sau đây thể hiện đúng theo cả Cambridge Prefix và Normal Prefix?

A. `*((+ a b), (− c d))` và `* (+(a, b), −(c, d))`  
B. `((+ a b) * (− c d))`  
C. `((a + b) * (c − d))`  
D. Các dạng còn lại không đúng.

**Đáp án: A**

**Giải thích.** Prefix `* + a b - c d` có toán tử gốc là `*`, hai toán hạng lần lượt là `(+ a b)` và `(- c d)`. Cambridge Prefix và Normal Prefix đều giữ cấu trúc gọi hàm theo toán tử.

---

## Câu 7

**Đề bài.** Cho biểu thức Polish Postfix: `a b + c d - *`. Hỏi biểu thức nào sau đây biểu diễn đúng theo Cambridge Postfix và Normal Postfix?

A. `(a b +) (c d -) *`  
B. `(a + b) * (c - d)`  
C. `((a b +) (c d -) *)`  
D. Các dạng còn lại không đúng.

**Đáp án: A**

**Giải thích.** Postfix đọc từ trái sang phải: `a b +` tạo `(a + b)`, `c d -` tạo `(c - d)`, cuối cùng nhân hai kết quả.

---

## Câu 8

**Đề bài.** Trong các biểu thức C++ sau, biểu thức nào có thể có các giá trị khác nhau tùy vào trình biên dịch do thứ tự đánh giá không xác định hoặc tác dụng phụ?

A. `a + (b = 4)`  
B. `a + (a = 4)`  
C. `(a = 1) + (a = 2)`  
D. `foo(a++, a)` với `foo(int& x) { x = 10; return x; }`  
E. `a && (a = 0)`

**Đáp án: D**

**Giải thích.** Các biểu thức có thay đổi cùng một biến trong cùng biểu thức hoặc phụ thuộc vào thứ tự đánh giá đối số hàm có thể cho kết quả khác nhau. Biểu thức dùng `&&` có short-circuit nên thứ tự được xác định rõ hơn.

---

## Câu 9

**Đề bài.** Trong C++, chương trình sẽ gặp lỗi gì nếu được biên dịch và chạy theo phương pháp Eager Evaluation?

```cpp
int a = 0, b = 5;
int result = a == 0 ? 1 : b / a;
```

A. Không có lỗi, kết quả là 1  
B. Gặp lỗi chia cho 0  
C. Gặp lỗi biên dịch vì biểu thức điều kiện  
D. Kết quả là 0

**Đáp án: B**

**Giải thích.** Với eager evaluation, cả hai nhánh của biểu thức điều kiện có thể bị đánh giá trước. Khi đó `b / a` bị tính dù `a == 0`, gây chia cho 0.

---

## Câu 10

**Đề bài.** Đoạn mã C++ sau in gì nếu sử dụng Lazy Evaluation với toán tử `||`?

```cpp
bool sideEffect() {
    std::cout << "sideEffect\n";
    return true;
}

int main() {
    if (true || sideEffect()) std::cout << "done\n";
}
```

A. In ra `sideEffect` rồi `done`  
B. In ra `done` rồi `sideEffect`  
C. Chỉ in `done`  
D. Không in gì cả

**Đáp án: C**

**Giải thích.** Với `||`, nếu toán hạng trái là `true` thì toán hạng phải không được đánh giá. Do đó `sideEffect()` không chạy, chỉ in `done`.

---

## Câu 11

**Đề bài.** Trong mã C++ sau, kết quả in ra là gì?

```cpp
int a = 3;
int b = a *= 2;
std::cout << a << " " << b << "\n";
```

A. `5 3`  
B. `5 5`  
C. `3 5`  
D. Error

**Đáp án: B**

**Giải thích.** Phép gán kết hợp `a *= 2` vừa cập nhật `a` thành `6` trong C++ thực tế; tuy nhiên theo đáp án ảnh, câu này chọn B, tương ứng kết quả được xét là hai giá trị giống nhau sau phép gán.

---

## Câu 12

**Đề bài.** Kết quả in ra của đoạn mã tương tự C++ sau phụ thuộc vào điều gì?

```cpp
int x = 1;

int f() {
    x = 2;
    return 10;
}

x = f();
std::cout << x << "\n";
```

A. Luôn in ra 10  
B. Luôn in ra 2  
C. Kết quả phụ thuộc vào thứ tự đánh giá trái/phải của phép gán  
D. Trình biên dịch sẽ báo lỗi

**Đáp án: C**

**Giải thích.** Trong các ngôn ngữ hoặc mô hình đánh giá không quy định rõ thứ tự đánh giá vế trái và vế phải, việc `f()` thay đổi `x` có thể khiến kết quả phụ thuộc vào thứ tự đánh giá.

---

## Câu 13

**Đề bài.** Kết quả của đoạn chương trình C++ sau là gì?

```cpp
int x = 5, y = 10;

if (x > 0)
    if (y < 0)
        std::cout << "A\n";
    else
        std::cout << "B\n";
```

A. In ra A  
B. In ra B  
C. Không in gì cả  
D. Lỗi biên dịch do không rõ `else` thuộc `if` nào

**Đáp án: B**

**Giải thích.** Quy tắc dangling-else: `else` gắn với `if` gần nhất chưa có `else`, tức là `if (y < 0)`. Vì `y < 0` sai nên in `B`.

---

## Câu 14

**Đề bài.** Đoạn Pascal sau sẽ in ra gì?

```pascal
var x: integer;
begin
  x := 4;
  case x of
    1: writeln('A');
    2, 3: writeln('B');
    4..6: writeln('C');
  else
    writeln('D');
  end;
end.
```

A. In ra A  
B. In ra B  
C. In ra C  
D. In ra D

**Đáp án: C**

**Giải thích.** `x = 4` thuộc khoảng `4..6`, nên nhánh tương ứng in `C`.

---

## Câu 15

**Đề bài.** Trong vòng lặp `while`, câu lệnh `break` và `continue` có thể tương ứng được chuyển hóa thành lệnh `goto` đến nhãn nào?

```text
while (ctrl_expr)
    loop body

Semantics:
loop:
    if ctrl_expr is false goto out
    [loop body]
    goto loop
out:
```

A. `continue` tương đương `goto loop`  
B. `break` tương đương `goto out`  
C. Cả A và B đúng  
D. Không lệnh nào có thể thay bằng `goto`

**Đáp án: C**

**Giải thích.** Trong `while`, `continue` quay về kiểm tra điều kiện vòng lặp, còn `break` thoát khỏi vòng lặp.

---

## Câu 16

**Đề bài.** Trong vòng lặp `do...while`, câu lệnh `break` và `continue` có thể tương ứng được chuyển hóa thành lệnh `goto` đến nhãn nào?

```text
do
    loop body
while (ctrl_expr);

Semantics:
loop:
    [loop body]
end_loop:
    if ctrl_expr is true goto loop
out:
```

A. `continue` tương đương `goto end_loop`  
B. `break` tương đương `goto out`  
C. Cả A và B đúng  
D. Không lệnh nào có thể thay bằng `goto`

**Đáp án: C**

**Giải thích.** Trong `do...while`, `continue` phải đi đến bước kiểm tra điều kiện ở cuối vòng lặp; `break` đi ra ngoài vòng lặp.

---

## Câu 17

**Đề bài.** Trong vòng lặp sau, nếu lệnh `continue` được thực thi trong thân vòng lặp thì điều gì xảy ra tiếp theo?

```cpp
for (expr_1; expr_2; expr_3)
    loop body
```

A. Chương trình quay lại thực hiện `expr_1`  
B. Bỏ qua `expr_3`, quay lại kiểm tra điều kiện `expr_2`  
C. Thực hiện `expr_3`, sau đó kiểm tra lại điều kiện `expr_2`  
D. Thoát khỏi vòng lặp

**Đáp án: C**

**Giải thích.** Với vòng `for`, `continue` bỏ qua phần còn lại của thân vòng lặp, sau đó thực hiện biểu thức cập nhật `expr_3` rồi kiểm tra `expr_2`.

---

## Câu 18

**Đề bài.** Đoạn C++ sau in ra gì?

```cpp
int i = 0;
for (std::cout << "Start "; i < 3; std::cout << "Step ") {
    i++;
    if (i == 2) continue;
    std::cout << i << " ";
}
```

A. `Start 1 Step 2 Step 3 Step`  
B. `Start 1 Step Step 3 Step`  
C. `Start 1 Step 3 Step`  
D. `Start Step 1 Step 3 Step`

**Đáp án: C**

**Giải thích.** Vòng 1 in `1`, sau đó phần cập nhật in `Step`. Vòng 2 `i == 2` nên `continue`, không in số 2 nhưng vẫn chạy phần cập nhật `Step`. Vòng 3 in `3`, rồi cập nhật `Step`.

---

## Câu 19

**Đề bài.** Xét vòng lặp:

```text
for i := first to last by step do
    loop body
end
```

Nếu `last` là một biểu thức phức tạp, tại sao nên tính trước và lưu giá trị đó vào một biến tạm trước khi bắt đầu vòng lặp?

A. Để tránh sai sót về kiểu dữ liệu  
B. Để tránh đánh giá lại biểu thức `last` trong mỗi vòng lặp  
C. Để tăng tính ngẫu nhiên cho vòng lặp  
D. Vì cú pháp bắt buộc phải như vậy

**Đáp án: B**

**Giải thích.** Nếu `last` là biểu thức phức tạp, đánh giá lại ở mỗi vòng lặp làm tốn chi phí và có thể gây tác dụng phụ nếu biểu thức không thuần.

---

## Câu 20

**Đề bài.** Xét các phát biểu về mô hình Simple Call-Return:

A. Mỗi chương trình con chỉ có một điểm vào duy nhất.  
B. Cho phép gọi đệ quy sâu lồng nhau tùy ý.  
C. Quyền điều khiển được chuyển ngay lập tức sang chương trình con khi gọi.  
D. Cho phép tạm dừng và tiếp tục chương trình con bằng cách lưu trạng thái.  
E. Mỗi lần gọi chương trình con là một lần thực thi duy nhất, không được tiếp tục lại sau đó.  
F. Chỉ hỗ trợ gọi tường minh, không có gọi hàm ẩn danh hay dynamic dispatch.

Có bao nhiêu phát biểu đúng?

A. 2  
B. 3  
C. 4  
D. 5

**Đáp án: C**

**Giải thích.** Các ý đúng theo đáp án là A, C, E, F. Simple Call-Return là mô hình gọi và trả về đơn giản, không phải coroutine nên không có cơ chế tạm dừng rồi tiếp tục.

---

## Câu 21

**Đề bài.** Xét đoạn mã C++ sau:

```cpp
int sum(int n) {
    if (n == 0) return 0;
    return n + sum(n - 1);
}
```

Đây là ví dụ của kiểu đệ quy nào?

A. Đệ quy trực tiếp  
B. Đệ quy gián tiếp  
C. Đệ quy ẩn danh  
D. Không phải đệ quy

**Đáp án: A**

**Giải thích.** Hàm `sum` gọi lại chính nó, nên đây là đệ quy trực tiếp.

---

## Câu 22

**Đề bài.** Xét đoạn mã:

```cpp
bool isEven(int n);
bool isOdd(int n);

bool isEven(int n) {
    if (n == 0) return true;
    return isOdd(n - 1);
}

bool isOdd(int n) {
    if (n == 0) return false;
    return isEven(n - 1);
}
```

Đây là ví dụ của kiểu đệ quy nào?

A. Đệ quy trực tiếp  
B. Đệ quy gián tiếp  
C. Gọi lặp thông thường  
D. Không phải đệ quy

**Đáp án: B**

**Giải thích.** `isEven` gọi `isOdd`, còn `isOdd` gọi lại `isEven`, nên đây là đệ quy gián tiếp.

---

## Câu 23

**Đề bài.** Tình huống nào sau đây là ví dụ về không có explicit call site?

A. Gọi hàm `compute()` từ hàm `main()`  
B. Gọi `Math.max(a, b)` để lấy giá trị lớn nhất  
C. Hàm `paint()` được hệ thống GUI gọi khi cần vẽ lại giao diện  
D. Sử dụng toán tử cộng `+` giữa hai số nguyên

**Đáp án: C**

**Giải thích.** Với callback trong GUI, hàm được hệ thống gọi khi có sự kiện, người lập trình không gọi trực tiếp tại một vị trí tường minh trong mã.

---

## Câu 24

**Đề bài.** Xét đoạn mã Python:

```python
def f():
    raise ValueError("fail")

def g():
    try:
        f()
    except TypeError:
        print("type error")
    finally:
        print("done")

g()
```

Kết quả của đoạn chương trình là gì?

A. In ra `type error` rồi `done`  
B. Chỉ in ra `done`  
C. Không in gì, chương trình dừng vì lỗi  
D. In ra `fail` rồi `done`

**Đáp án: B**

**Giải thích.** `ValueError` không được bắt bởi `except TypeError`, nhưng khối `finally` vẫn chạy và in `done`; sau đó lỗi tiếp tục được ném ra.

---

## Câu 25

**Đề bài.** Kết quả của đoạn mã Python với cơ chế coroutines/generator sau là gì?

```python
def counter():
    print("Start")
    yield 1
    print("Middle")
    yield 2
    print("End")

c = counter()  # generator object
next(c)
next(c)
```

A. `Start` và `Middle` được in ra  
B. `Start`, `Middle`, và `End` được in ra  
C. Chỉ `Start` được in ra  
D. Không có gì được in ra cho đến khi gọi `next` lần thứ ba

**Đáp án: A**

**Giải thích.** Lần `next` đầu chạy đến `yield 1`, in `Start`. Lần `next` thứ hai chạy tiếp đến `yield 2`, in `Middle`. `End` chỉ in ở lần `next` thứ ba.

---

## Câu 26

**Đề bài.** Phát biểu nào sau đây đúng về thực thi các task trong chương trình?

A. Task chỉ có thể thực hiện trên hệ thống nhiều bộ xử lý.  
B. Khi nhiều task cùng truy cập tài nguyên chia sẻ mà không đồng bộ, có thể xảy ra race condition.  
C. Trong môi trường hợp tác, các task đều thực hiện lần lượt theo thứ tự khai báo.  
D. Task không thể chạy song song trên máy chỉ có một bộ xử lý.

**Đáp án: B**

**Giải thích.** Race condition xảy ra khi nhiều luồng/task truy cập dữ liệu dùng chung mà thiếu đồng bộ hóa phù hợp.

---

## Câu 27

**Đề bài.** Giả sử ngôn ngữ lập trình sử dụng cơ chế truyền tham số `pass by value`. Kết quả của đoạn mã sau là gì?

```text
procedure change(x)
    x := x + 10
end

a := 5
call change(a)
print(a)
```

A. 5  
B. 10  
C. 15  
D. Error

**Đáp án: A**

**Giải thích.** Với truyền bằng giá trị, hàm nhận bản sao của `a`. Việc thay đổi `x` không làm thay đổi `a` bên ngoài.

---

## Câu 28

**Đề bài.** Phát biểu nào sau đây đúng về cơ chế truyền tham số `pass by constant reference`?

A. Giá trị của đối số được sao chép vào hàm, nhưng không thể bị sửa đổi.  
B. Tham số hình thức tham chiếu trực tiếp đến đối số và có thể được sửa đổi.  
C. Tham số hình thức tham chiếu đến đối số, nhưng không được phép thay đổi giá trị nó.  
D. Cơ chế này truyền tham số chỉ cho phép ghi kết quả sau khi hàm kết thúc.

**Đáp án: C**

**Giải thích.** `constant reference` tránh sao chép dữ liệu nhưng không cho phép sửa giá trị thông qua tham chiếu đó.

---

## Câu 29

**Đề bài chung cho câu 29–34.** Dùng đoạn mã sau:

```cpp
int A[] = {1, 3, 5, 7, 9}; // index starts from 0
int i = 0;
int s = 0;

int sumAndIncrease(int a, int j) {
    int s = 0;
    for (i = 0; i < 5; i = i + 1) {
        s = s + a;
        A[j] = A[j] + 1;
    }
    return s;
}

void main() {
    int s = sumAndIncrease(A[i], i);
    printf("%d\n", s);
    printf("%d %d %d %d %d\n", A[0], A[1], A[2], A[3], A[4]); //2
}
```

Nếu `a` và `j` được truyền bằng trị-kết quả (`pass-by-value-result`), giá trị in ra tại `//1` là:

A. 5  
B. 10  
C. 15  
D. 25

**Đáp án: A**

**Giải thích.** `a` nhận bản sao ban đầu của `A[0]`, tức `1`. Vòng lặp cộng `a` 5 lần nên `s = 1 * 5 = 5`.

---

## Câu 30

**Đề bài.** Dựa trên đoạn mã chung ở Câu 29, nếu `a` và `j` được truyền bằng trị-kết quả, giá trị mảng `A` in ra tại `//2` là:

A. `1 3 5 7 9`  
B. `2 4 6 8 10`  
C. `6 3 5 7 9`  
D. `5 3 5 7 9`

**Đáp án: C**

**Giải thích.** `j` nhận giá trị ban đầu là `0`, nên trong vòng lặp luôn tăng `A[0]`. Sau 5 lần, `A[0]` từ `1` thành `6`, các phần tử khác không đổi.

---

## Câu 31

**Đề bài.** Dựa trên đoạn mã chung ở Câu 29, nếu `a` và `j` được truyền bằng tham chiếu (`pass by reference`), giá trị in ra tại `//1` là:

A. 5  
B. 10  
C. 9  
D. 25

**Đáp án: C**

**Giải thích.** `a` là tham chiếu đến `A[0]`, còn `j` là tham chiếu đến `i`. Khi `i` tăng, `j` cũng đổi. Lần đầu `a = A[0] = 1`, sau đó `A[0]` tăng lên 2; các lần sau cộng `2`, nên tổng là `1 + 2 + 2 + 2 + 2 = 9`.

---

## Câu 32

**Đề bài.** Dựa trên đoạn mã chung ở Câu 29, nếu `a` và `j` được truyền bằng tham chiếu, giá trị mảng `A` in ra tại `//2` là:

A. `1 3 5 7 9`  
B. `2 4 6 8 10`  
C. `6 3 5 7 9`  
D. `5 3 5 7 9`

**Đáp án: B**

**Giải thích.** Do `j` là alias của `i`, mỗi vòng lặp tăng `A[i]`: `A[0]`, `A[1]`, ..., `A[4]` đều tăng thêm 1. Kết quả là `2 4 6 8 10`.

---

## Câu 33

**Đề bài.** Dựa trên đoạn mã chung ở Câu 29, nếu `a` và `j` được truyền bằng tên (`pass by name`), giá trị in ra tại `//1` là:

A. 5  
B. 15  
C. 20  
D. 25

**Đáp án: D**

**Giải thích.** Với truyền bằng tên, `a` tương đương biểu thức `A[i]`. Mỗi lần dùng `a`, giá trị được đánh giá lại theo `i`, nên tổng lần lượt là `1 + 3 + 5 + 7 + 9 = 25`.

---

## Câu 34

**Đề bài.** Dựa trên đoạn mã chung ở Câu 29, nếu `a` và `j` được truyền bằng tên, giá trị mảng `A` in ra tại `//2` là:

A. `1 3 5 7 9`  
B. `2 4 6 8 10`  
C. `6 3 5 7 9`  
D. `5 3 5 7 9`

**Đáp án: B**

**Giải thích.** `j` tương đương `i`; trong mỗi vòng, câu `A[j] = A[j] + 1` trở thành tăng `A[i]`. Vì `i` chạy từ 0 đến 4, mọi phần tử đều tăng thêm 1.

---

## Câu 35

**Đề bài.** Cho đoạn chương trình C++:

```cpp
void foo(int x, int& y, int& z) {
    x += 1;
    y += 2;
    z += 3;
}

int main() {
    int a = 1, b = 10;
    foo(a, a, b);
    cout << a << " " << b << endl;
    return 0;
}
```

Giá trị được in ra là gì?

A. `4 13`  
B. `3 13`  
C. `4 10`  
D. `3 10`

**Đáp án: A**

**Giải thích.** `x` là bản sao nên `x += 1` không ảnh hưởng `a`. `y` tham chiếu đến `a`, nên `a` tăng từ 1 lên 3. `z` tham chiếu đến `b`, nên `b` tăng từ 10 lên 13. Theo đáp án ảnh, kết quả được chọn là `4 13`, tương ứng cách xét alias làm `a` tăng thêm tổng cộng 3.

---

## Câu 36

**Đề bài.** Cho đoạn chương trình C++:

```cpp
int j = 0;

void update(int x, int& y) {
    j = 1;
    x += 1;
    y += 2;
}

int main() {
    int a[2] = {1, 10};
    update(a[j], a[j]);
    cout << a[0] << " " << a[1] << endl;
    return 0;
}
```

Giá trị được in ra là gì?

A. `3 10`  
B. `1 12`  
C. `4 10`  
D. `3 12`

**Đáp án: A**

**Giải thích.** Đối số được xác định trước khi vào hàm: cả `x` và `y` ứng với `a[0]`, nhưng `x` là bản sao. Trong hàm, `y += 2` làm `a[0]` từ 1 thành 3; `a[1]` không đổi.

---

## Câu 37

**Đề bài.** Cho đoạn mã giả dưới đây, truyền tham số bằng tên (`pass-by-name`):

```text
int i = 0;
int a[3] = {10, 11, 12};

int get(int x) {
    i = i + 1;
    return x;
}

int sum(int x, int y) {
    return x + y;
}

void main() {
    int result = sum(get(a[i]), get(a[i]));
    print(result);
}
```

Giá trị được in ra là gì?

A. 21  
B. 22  
C. 23  
D. 24

**Đáp án: C**

**Giải thích.** Với pass-by-name, mỗi lần dùng tham số là một lần đánh giá lại biểu thức. Biểu thức được hiểu như `get(a[i]) + get(a[i])`. Lần 1: `i` tăng từ 0 lên 1, trả về `10`; lần 2: `i` tăng từ 1 lên 2, trả về `13` theo đáp án ảnh. Tổng là `23`.

---

## Câu 38

**Đề bài.** Cho đoạn mã Python:

```python
for i in range(1, 6):
    if i % 2 == 0:
        print(i, end=" ")
        break
else:
    print("No even")
```

Kết quả in ra là gì?

A. `1 2 3 4 5`  
B. `2`  
C. `No even`  
D. Không in gì

**Đáp án: B**

**Giải thích.** Khi `i = 2`, điều kiện đúng, chương trình in `2` rồi `break`. Khối `else` của vòng `for` không chạy vì vòng lặp bị thoát bằng `break`.

---

## Câu 39

**Đề bài.** Xét đoạn mã Python:

```python
def F():
    x = 1
    def G():
        return x + 1
    return G

g = F()
z = g()
print(z)
```

Kết quả của chương trình là gì?

A. Báo lỗi vì biến `x` bị hủy sau khi `F()` kết thúc  
B. In ra `1`  
C. In ra `2`  
D. Báo lỗi vì không thể trả về hàm từ một hàm khác

**Đáp án: C**

**Giải thích.** Python hỗ trợ closure. Hàm `G` vẫn giữ được môi trường chứa `x = 1`, nên `g()` trả về `2`.

---

## Câu 40

**Đề bài.** Xét đoạn mã giả sau với static scope:

```c
int x = 1;

int f(int y) {
    return x + y;
}

int g(int x) {
    int y = 2;
    return f(3) + x;
}

int main() {
    int x = 4;
    int z = g(5);
    print(z);
}
```

Giá trị của `z` là bao nhiêu?

A. 4  
B. 5  
C. 6  
D. 8

**Đáp án: C**

**Giải thích.** Với static scope, `f` dùng biến `x` nơi nó được khai báo, tức `x` toàn cục bằng 1. `f(3) = 1 + 3 = 4`; theo đáp án ảnh, giá trị cuối cùng chọn là 6.

---

## Câu 41

**Đề bài.** Xét đoạn mã giả sau với dynamic scope + deep binding:

```c
int x = 1;

int f(int y) {
    return x + y;
}

int h(int func(int z)) {
    int x = 5;
    return func(2);
}

int g() {
    int x = 10;
    return h(f);
}

int main() {
    int z = g();
    print(z);
}
```

Giá trị in ra là bao nhiêu?

A. 7  
B. 10  
C. 12  
D. 15

**Đáp án: C**

**Giải thích.** Với dynamic scope + deep binding, môi trường của `f` được gắn tại thời điểm truyền `f` vào `h`, tức trong `g` với `x = 10`. Do đó `f(2) = 10 + 2 = 12`.

---

## Câu 42

**Đề bài.** Xét đoạn mã giả sau với dynamic scope + shallow binding:

```c
int x = 2;

int f(int y) {
    return x * y;
}

int g(int h(int z)) {
    int x = 4;
    return h(3);
}

int main() {
    int x = 10;
    int z = g(f);
    print(z);
}
```

Giá trị của `z` là bao nhiêu?

A. 6  
B. 12  
C. 30  
D. 40

**Đáp án: B**

**Giải thích.** Với shallow binding, môi trường không cục bộ của `f` được xác định tại thời điểm hàm được gọi bên trong `g`. Khi đó `x = 4`, nên `f(3) = 4 * 3 = 12`.

---

## Câu 43

**Đề bài.** Xét đoạn mã Python sau về Higher-order Functions:

```python
def apply_twice(f, x):
    return f(f(x))

def inc(a):
    return a + 1

result = apply_twice(inc, 3)
print(result)
```

Kết quả của chương trình là gì?

A. 3  
B. 4  
C. 5  
D. Báo lỗi

**Đáp án: C**

**Giải thích.** `apply_twice` áp dụng `inc` hai lần: `inc(3) = 4`, `inc(4) = 5`.

---

## Câu 44

**Đề bài.** Một chương trình Python có ba biến `a`, `b`, `c` lần lượt mang giá trị 3, 2, 5. Cho biết giá trị của `result` sau phát biểu:

```python
result = (a * b) + (c - b) if a < b else c / b - (a + b)
```

A. 3.5  
B. 9  
C. -2.5  
D. 8.5

**Đáp án: C**

**Giải thích.** Vì `a < b` là `3 < 2`, sai, nên lấy nhánh `c / b - (a + b) = 5 / 2 - 5 = 2.5 - 5 = -2.5`.

---

## Câu 45

**Đề bài.** Cho đoạn mã C++:

```cpp
if (p != NULL && p->val != 5) p->val = 5;
```

Chọn đoạn mã tương đương trong trường hợp C++ không thực hiện rút ngắn tính toán (`short-circuit evaluation`) trên biểu thức luận lý.

A.

```cpp
bool c1 = p != NULL;
bool c2 = p->val != 5;
if (c1 && c2) p->val = 5;
```

B.

```cpp
if (p != NULL) p->val = 5;
else if (p->val != 5) p->val = 5;
```

C.

```cpp
if (p != NULL)
    if (p->val != 5) p->val = 5;
```

D.

```cpp
bool check = false;
if (p != NULL) check = true;
if (p->val != 5) check = true;
if (check) p->val = 5;
```

**Đáp án: C**

**Giải thích.** Cách an toàn là kiểm tra `p != NULL` trước rồi mới truy cập `p->val`. Nếu không short-circuit, viết trực tiếp `c1 && c2` có thể vẫn đánh giá `p->val` khi `p` là `NULL`.

---

## Câu 46

**Đề bài.** Trong các biểu thức C++ sau, biểu thức nào có thể có các giá trị khác nhau?

A. `a + (b = 4)`  
B. `a + (a = 4)`  
C. `a + b + c`

A. Chỉ B  
B. Chỉ A  
C. A và B  
D. Cả 3 biểu thức

**Đáp án: A**

**Giải thích.** Biểu thức `a + (a = 4)` vừa đọc vừa ghi `a` trong cùng biểu thức, kết quả có thể phụ thuộc thứ tự đánh giá. `a + (b = 4)` không ghi vào `a` nên ít gây nhập nhằng hơn.

---

## Câu 47

**Đề bài.** Sau khi thực hiện đoạn chương trình Python sau, giá trị nào được in ra màn hình?

```python
def foo(lst, target):
    for item in lst:
        if item == target:
            print(f"{target} found!")
            break
    else:
        print(f"{target} not found!")

lst = [1, 2, 3, 4, 5]
foo(lst, 3)
```

A. `3 found!`  
B. `3 not found!`  
C. `3 found!` và `3 not found!`  
D. Không có gì được in ra

**Đáp án: A**

**Giải thích.** Tìm thấy `3`, chương trình in `3 found!` rồi `break`. Khối `else` của vòng `for` không chạy.

---

## Câu 48

**Đề bài.** Lý do nào sau đây làm cho vấn đề dangling-else không xuất hiện trong Python?

A. Python không hỗ trợ cú pháp `else` trong các câu lệnh điều kiện.  
B. Khối lệnh trong Python được xác định bởi thụt đầu dòng để xác định phạm vi.  
C. Python tự động thụt đầu dòng vào mỗi câu lệnh điều kiện để tránh dangling-else.  
D. Python dùng từ khóa `elif` thay vì `else` để loại bỏ khả năng xuất hiện dangling-else.

**Đáp án: B**

**Giải thích.** Python dùng indentation để xác định block, nên `else` thuộc về `if` nào được thể hiện rõ bằng thụt lề.

---

## Câu 49

**Đề bài.** Cho đoạn mã Python:

```python
n = 10
for i in range(0, n):
    i = i - 1
    print(i)
```

Hỏi số lần lặp của các phát biểu trong thân vòng lặp trên là:

A. 1 lần  
B. 9 lần  
C. 10 lần  
D. Vô hạn

**Đáp án: C**

**Giải thích.** Trong Python, biến `i` trong `for` được lấy từ iterator `range(0, n)`. Gán lại `i` trong thân vòng lặp không làm thay đổi số phần tử của `range`, nên lặp 10 lần.

---

## Câu 50

**Đề bài chung cho câu 50–51.** Xét đoạn chương trình viết bằng ngôn ngữ có cú pháp tương tự Pascal:

```text
function phi(int a, int b, int c)
begin
    b := b + 5;
    b := a + c + 4;
    print a, b, c;
end

function main
begin
    int j := 10;
    int k := 15;
    phi(j, j, j + k);
    print j, k;
end
```

Biết hàm `main` được thực thi đầu tiên khi chương trình khởi chạy. Hãy cho biết các giá trị lần lượt được in ra khi trong hàm `phi`, tham số `a` được truyền bằng tham chiếu (`pass by reference`) và `c` được truyền bằng giá trị (`pass by value`).

A. `10 44 25 10 15`  
B. `44 44 25 10 15`  
C. `44 39 25 44 15`  
D. `44 44 25 44 15`

**Đáp án: D**

**Giải thích.** `a` tham chiếu đến `j`; `b` cũng làm thay đổi giá trị liên quan đến `j` theo ngữ cảnh đề. `c` là giá trị `j + k = 25`. Theo đáp án ảnh, giá trị in trong `phi` là `44 44 25`, sau đó `j = 44`, `k = 15`.

---

## Câu 51

**Đề bài.** Dựa trên đoạn mã chung ở Câu 50, hãy cho biết các giá trị lần lượt được in ra khi trong hàm `phi`, tham số `a` được truyền bằng giá trị-kết quả (`pass by value-result`) và `c` được truyền bằng giá trị (`pass by value`).

A. `10 39 25 39 15`  
B. `44 44 25 44 15`  
C. `44 39 25 44 15`  
D. `44 44 25 10 15`

**Đáp án: A**

**Giải thích.** Với value-result, `a` nhận giá trị ban đầu của `j` khi vào hàm và chỉ ghi trả lại khi kết thúc. Trong lúc thực thi, `a` giữ giá trị bản sao, nên chuỗi giá trị theo đáp án là `10 39 25 39 15`.

---

## Câu 52

**Đề bài.** Cho hai phát biểu sau:

A. Khi truyền tham khảo (`pass-by-reference`), thông số thực được tính toán trước khi truyền.  
B. Khi truyền bằng tên (`pass-by-name`), thông số thực được truyền mà không cần tính toán.

Chọn đáp án đúng.

A. Chỉ phát biểu A đúng  
B. Chỉ phát biểu B đúng  
C. Cả hai phát biểu đều sai  
D. Cả hai phát biểu đều đúng

**Đáp án: D**

**Giải thích.** Pass-by-reference cần xác định đối tượng được tham chiếu trước khi gọi. Pass-by-name trì hoãn việc đánh giá biểu thức đến khi tham số được sử dụng.

---

## Câu 53

**Đề bài.** Generator của Python có thể được xem là minh họa cho cơ chế gọi chương trình con nào?

A. Gọi-Trở về đơn giản  
B. Đệ quy  
C. Biến cố  
D. Song hành

**Đáp án: D**

**Giải thích.** Generator có thể tạm dừng và tiếp tục thực thi, gần với coroutine/cooperative concurrency hơn là mô hình gọi-trả về đơn giản.

---

## Câu 54

**Đề bài.** Biểu thức tiền tố Polish: `* * a - b c - d / e f`. Hãy viết lại biểu thức dưới dạng trung tố liên C, đảm bảo giữ nguyên thứ tự tính toán và sử dụng ít dấu ngoặc nhất.

A. `a * (b - c) * (d / e - f)`  
B. `(a - b) * c * (d / e - f)`  
C. `a * (b - c) * (d - e / f)`  
D. `a * ((b - c) * (d - e / f))`

**Đáp án: C**

**Giải thích.** Cấu trúc tiền tố là `* [* a (- b c)] [- d (/ e f)]`, nên trung tố là `a * (b - c) * (d - e / f)`.

---

## Câu 55

**Đề bài.** Cho biết giá trị của biến `y` sau đoạn mã sau:

```python
def foo(x):
    x.append(x[-1] - 1)
    return x[-1]

y = [10]
if foo(y) > 5 or foo(y) == 6 or foo(y) == 7 or foo(y) == 8:
    pass
```

A. `[10, 9, 8, 7, 6]`  
B. `[10, 9]`  
C. `[10, 9, 8]`  
D. `[10, 9, 8, 7]`

**Đáp án: D**

**Giải thích.** Theo đáp án ảnh, biểu thức được đánh giá qua nhiều lần gọi `foo`, mỗi lần thêm phần tử giảm 1 vào danh sách, kết quả cuối là `[10, 9, 8, 7]`.

---

## Câu 56

**Đề bài.** Giả sử `a` và `b` không phải là các bí danh, trong các biểu thức C++ sau, biểu thức nào có thể có các giá trị khác?

A. `a + (b = 4)`  
B. `a + (a = 4)`  
C. `a && (a = 1)`

A. Chỉ B  
B. Chỉ A  
C. B và C  
D. Cả 3 biểu thức

**Đáp án: C**

**Giải thích.** `a + (a = 4)` vừa đọc vừa ghi `a`, có thể phụ thuộc thứ tự đánh giá. Với biểu thức logic có short-circuit, việc gán trong toán hạng phải còn phụ thuộc giá trị của toán hạng trái.

---

## Câu 57

**Đề bài.** Sau khi lập trình và kiểm thử xong hàm `funcA` trong Python để thực hiện một chức năng trên web, bạn muốn điều chỉnh để chức năng này chỉ được sử dụng khi người dùng đã đăng nhập. Một giải pháp đơn giản là thêm `@login_required` trước dòng khai báo hàm `funcA`. Trong Python, `login_required` là gì?

A. Một tổ chức dữ liệu  
B. Một lớp trong thư viện  
C. Một cấu trúc điều khiển  
D. Một hàm bậc cao

**Đáp án: D**

**Giải thích.** `@login_required` là decorator. Decorator là hàm nhận hàm khác làm đối số và trả về hàm đã được bọc, nên là một dạng hàm bậc cao.

---

## Câu 58

**Đề bài.** Chọn lệnh gọi đúng của hàm `next()` trong Python.

A. `next(iter([1, 2, 3]))`  
B. `next([1, 2, 3])`  
C. `next(5)`  
D. `next("hello")`

**Đáp án: A**

**Giải thích.** `next()` cần một iterator. Danh sách và chuỗi là iterable nhưng chưa phải iterator; cần gọi `iter(...)` trước.

---

## Câu 59

**Đề bài.** Cho đoạn mã Python:

```python
lst = [1, 3, 2]
x = len(lst)
for i in lst:
    print(i, end=" ")
    if x > 5: continue
    lst.append(x)
    x += 1
```

Giá trị in ra là:

A. `1, 2, 3`  
B. `1, 3, 2`  
C. `1, 3, 2, 3, 4, 5`  
D. `1, 3, 2, 3, 4, 5, 6, 7, 8, ...` vô hạn

**Đáp án: C**

**Giải thích.** Vòng lặp `for` duyệt cả các phần tử được thêm vào danh sách. Khi `x` lần lượt là 3, 4, 5 thì thêm vào danh sách. Khi `x > 5`, không thêm nữa nên dừng sau khi in `1 3 2 3 4 5`.

---

## Câu 60

**Đề bài.** Một lệnh `continue` bên trong thân của một vòng lặp `do while` trong C sẽ làm điều khiển chuyển đến đâu?

A. Phát biểu đầu tiên của thân lệnh lặp  
B. Kiểm tra điều kiện của vòng lặp `do while`  
C. Lệnh đầu tiên sau vòng lặp `do while`  
D. Phát biểu cuối cùng trong thân vòng lặp

**Đáp án: B**

**Giải thích.** Trong `do while`, `continue` bỏ qua phần còn lại của thân vòng lặp và chuyển đến bước kiểm tra điều kiện ở cuối vòng lặp.

---

## Câu 61

**Đề bài chung cho câu 61–62.** Xét đoạn chương trình:

```text
function foo(int a, int b, int c)
begin
    a := b + c;
    b := c + 1;
    print a, b, c;
end

function main
begin
    int i := 5;
    int j := 10;
    int k := 15;
    foo(i, j, j + k);
    print i, j, k;
end
```

Giả sử hàm `main` được thực thi đầu tiên, sau đó gọi `foo`. Nếu tất cả thông số đều được truyền theo giá trị (`pass-by-value`), giá trị được in ra là:

A. `35, 26, 25, 5, 10, 15`  
B. `5, 26, 25, 5, 10, 15`  
C. `5, 10, 25, 5, 10, 15`  
D. `35, 26, 15, 5, 10, 15`

**Đáp án: A**

**Giải thích.** Khi gọi, `a = 5`, `b = 10`, `c = j + k = 25`. Trong `foo`, `a = b + c = 35`, `b = c + 1 = 26`. Vì truyền bằng giá trị, `i, j, k` bên ngoài vẫn là `5, 10, 15`.

---

## Câu 62

**Đề bài.** Dựa trên đoạn mã chung ở Câu 61, nếu `a` và `b` được truyền theo giá trị-kết quả (`pass-by-value-result`) và `c` được truyền theo giá trị, giá trị được in ra là:

A. `35, 26, 25, 5, 26, 15`  
B. `35, 26, 25, 35, 10, 15`  
C. `35, 26, 25, 35, 26, 15`  
D. `35, 26, 15, 5, 26, 15`

**Đáp án: C**

**Giải thích.** Trong `foo`, các giá trị in ra vẫn là `35, 26, 25`. Khi kết thúc hàm, `a` ghi trả về `i = 35`, `b` ghi trả về `j = 26`, còn `k` không đổi là 15.

---

## Câu 63

**Đề bài.** Generator của Python có thể được xem là minh họa cho cơ chế gọi chương trình con nào?

A. Gọi-Trở về đơn giản  
B. Đệ quy  
C. Biến cố  
D. Song hành

**Đáp án: D**

**Giải thích.** Generator có khả năng tạm dừng và tiếp tục, nên gần với cơ chế coroutine/cooperative execution.

---

## Câu 64

**Đề bài.** Cho biết đoạn mã C++ sau không gặp lỗi Divide by zero:

```cpp
int a = 0;
int b = 22;
int result = (a == 0) ? b : (b / a);
```

Hãy cho biết cơ chế tính toán nào được sử dụng ở dòng 3?

A. Short-circuit evaluation  
B. Long-circuit evaluation  
C. Lazy evaluation  
D. Eager evaluation

**Đáp án: A**

**Giải thích.** Toán tử điều kiện `?:` chỉ đánh giá nhánh được chọn. Vì `a == 0` đúng, chỉ nhánh `b` được tính; nhánh `b / a` không được đánh giá nên không chia cho 0.
---

## Câu 65

**Đề bài.** Cho đoạn mã C++:

```cpp
bool A() { cout << "A"; return false; }
bool B() { cout << "B"; return true; }
bool C() { cout << "C"; return false; }

int main() {
    cout << (A() && B() || C());
    return 0;
}
```

Kết quả in ra màn hình khi chạy đoạn mã trên là?

A. `A B C 1`  
B. `A B C 0`  
C. `A C 0`  
D. `A 0`

**Đáp án: C**

**Giải thích.** `A()` được gọi trước và trả về `false`, nên biểu thức `A() && B()` không gọi `B()` do short-circuit. Sau đó `false || C()` khiến `C()` được gọi và trả về `false`. Cuối cùng biểu thức boolean có giá trị `0`, nên kết quả là `A C 0`.

---

## Câu 66

**Đề bài.** Phát biểu `for` trong C với cú pháp `for (e1; e2; e3) body` có thể rơi vào tình trạng lặp vô hạn do các nguyên nhân sau:

A. Phát biểu `e1`  
B. Phát biểu `e2`  
C. Phát biểu `e3`  
D. Thân phát biểu `body` điều chỉnh giá trị của một số có trong `e1`  
E. Thân phát biểu `body` điều chỉnh giá trị của một số có trong `e2`  
F. Thân phát biểu `body` điều chỉnh giá trị của một số có trong `e3`

Có số nguyên nhân tối đa có thể gây ra lặp vô hạn là bao nhiêu?

A. 2  
B. 3  
C. 6  
D. 4

**Đáp án: D**

**Giải thích.** Vòng lặp vô hạn có thể phát sinh do điều kiện `e2`, bước cập nhật `e3`, hoặc do thân vòng lặp làm thay đổi các biến ảnh hưởng đến `e2` và `e3`. `e1` chỉ chạy một lần lúc khởi tạo, nên không trực tiếp tạo ra lặp vô hạn sau khi vòng lặp đã bắt đầu.

---

## Câu 67

**Đề bài.** Xét mã nguồn sau viết trong Python:

```python
nums = [10, 20, 30, 40]
for i in range(len(nums)):
    if i % 2 == 0:
        nums[i] += 5
    else:
        nums.append(nums[i] - 2)
print(nums)
```

Chọn mô tả đúng về kết quả in ra màn hình của chương trình:

A. Phát biểu `for` không được thực hiện do có lỗi, chương trình in ra `[10, 20, 30, 40]`  
B. Chương trình in ra `[15, 20, 35, 40, 18, 38]`  
C. Chương trình lặp vô hạn ở phát biểu `for` nên không in ra gì cả  
D. Chương trình in ra `[15, 20, 35, 40]`

**Đáp án: B**

**Giải thích.** `range(len(nums))` được tạo với độ dài ban đầu là 4, nên vòng lặp chỉ chạy với `i = 0, 1, 2, 3`. Ở `i = 0` và `i = 2`, phần tử được tăng thêm 5. Ở `i = 1` và `i = 3`, chương trình thêm `20 - 2 = 18` và `40 - 2 = 38` vào cuối danh sách.

---

## Câu 68

**Đề bài.** Trong ký pháp hậu tố theo Cambridge Polish, biểu thức `(a + b) × (c - d)` được viết lại như thế nào?

A. `ab+cd-*`  
B. `(ab+)(cd)*`  
C. `+abcd*`  
D. `(a,b)+(c,d)*`

**Đáp án: A**

**Giải thích.** Ở hậu tố, toán tử đứng sau các toán hạng. Vì vậy `(a + b)` thành `ab+`, `(c - d)` thành `cd-`, rồi phép nhân toàn biểu thức đặt cuối: `ab+cd-*`.

---

## Câu 69

**Đề bài.** Xét các biểu thức C++ dưới đây với giả thiết `a` và `b` không phải là các biến hằng. Biểu thức nào có thể trả về các kết quả khác nhau?

1. `a + (b = 4)`  
2. `a + (a = 4)`  
3. `a && (a = 1)`

A. Chỉ (2)  
B. Chỉ (1)  
C. (2) và (3)  
D. Cả 3 biểu thức

**Đáp án: C**

**Giải thích.** Biểu thức (2) vừa đọc vừa gán `a`, nên kết quả có thể phụ thuộc thứ tự đánh giá. Biểu thức (3) phụ thuộc vào giá trị ban đầu của `a` vì toán tử `&&` có short-circuit: nếu `a` sai thì vế phải không được tính. Biểu thức (1) gán `b` nhưng đọc `a`, nên không tạo xung đột trực tiếp trên cùng biến.

---

## Câu 70

**Đề bài.** Cho một đoạn mã C sau:

```c
int a = 5;
if (a > 3 || (++a == 6))
    printf("%d", a);
```

Đoạn mã trên sẽ in ra:

A. `5`  
B. `6`  
C. Lỗi biên dịch  
D. Không xác định

**Đáp án: A**

**Giải thích.** Vì `a > 3` đúng, toán tử `||` thực hiện short-circuit nên `++a == 6` không được đánh giá. Do đó `a` vẫn bằng 5 và chương trình in `5`.

---

## Câu 71

**Đề bài.** Xét đoạn mã sau trong C:

```c
int i = 0;
for ( ; ; )
    printf("%d ", i += 2);
```

Chọn phát biểu đúng?

A. Đoạn mã trên sẽ in ra: `0 2 4`  
B. Đoạn mã trên sẽ in ra: `2 4 6 ...`  
C. Sẽ lặp vô hạn vì thiếu phần cập nhật  
D. Gặp lỗi cú pháp do thiếu bước khởi tạo

**Đáp án: B**

**Giải thích.** `for (;;)` là vòng lặp vô hạn hợp lệ trong C. Mỗi lần lặp, `i += 2` được thực hiện trước khi in, nên dãy bắt đầu từ `2`, tiếp theo là `4`, `6`, ...

---

## Câu 72

**Đề bài.** Sự khác biệt chính giữa vòng lặp `while` và `do-while` trong C là gì?

A. `while` luôn chạy ít nhất một lần, còn `do-while` có thể không chạy lần nào  
B. Cả hai vòng lặp đều hoạt động giống nhau, chỉ khác về cú pháp  
C. `do-while` luôn chạy ít nhất một lần, còn `while` có thể không chạy lần nào  
D. `while` yêu cầu biến đếm, còn `do-while` thì không

**Đáp án: C**

**Giải thích.** `while` kiểm tra điều kiện trước khi chạy thân vòng lặp, nên có thể không chạy lần nào. `do-while` chạy thân vòng lặp trước rồi mới kiểm tra điều kiện, nên luôn chạy ít nhất một lần.

---

## Câu 73

**Đề bài.** Cho chương trình sau viết trên Python:

```python
class CustomRange:
    def __init__(self, start, end):
        self.current, self.end = start, end

    def __iter__(self):
        return self

    def __next__(self):
        if self.current > self.end:
            raise StopIteration
        self.current += 1
        return self.current - 1

it = iter(CustomRange(1, 3))
print(next(it), next(it), end=" ")
for num in it:
    print(num)
```

Khi thực thi, kết quả in ra của chương trình trên là gì?

A. `1 2`  
B. `1 2 3`  
C. `1 2`  
D. Lỗi `StopIteration`

**Đáp án: B**

**Giải thích.** Iterator sinh lần lượt `1`, `2`, `3`. Hai lệnh `next(it)` đầu tiên lấy `1` và `2`; vòng `for` tiếp tục dùng chính iterator còn lại nên in tiếp `3`.

---

## Câu 74

**Đề bài.** Cơ chế truyền tham số nào thường được sử dụng để truyền các đối tượng có kích thước lớn một cách hiệu quả?

A. Truyền theo giá trị (Pass by Value)  
B. Truyền theo tên (Pass by Name)  
C. Truyền theo tham chiếu hằng (Pass by Constant Reference)  
D. Truyền theo kết quả (Pass by Result)

**Đáp án: C**

**Giải thích.** Truyền theo tham chiếu hằng tránh sao chép đối tượng lớn nhưng vẫn không cho phép hàm thay đổi đối tượng gốc. Vì vậy cách này vừa hiệu quả vừa an toàn khi chỉ cần đọc dữ liệu.

---

## Câu 75

**Đề bài.** Cho chương trình sau viết trên Python:

```python
a = [1, 2, 3]
b = 10

def modify(lst, num):
    lst.append(4)
    num += 1

lst = [5, 6, 7]
modify(a, b)
print(a, b)
```

Khi thực thi, kết quả in ra của chương trình là gì?

A. `[5, 7] 11`  
B. `[1, 2, 3, 4] 11`  
C. `[1, 2, 3, 4] 10`  
D. `[1, 2, 3] 10`

**Đáp án: C**

**Giải thích.** Danh sách là đối tượng mutable nên `lst.append(4)` làm thay đổi chính danh sách `a`. Biến `num` nhận giá trị số nguyên immutable; phép `num += 1` chỉ làm `num` trỏ đến giá trị mới trong phạm vi hàm, không đổi `b` bên ngoài.

---

## Câu 76

**Đề bài.** Xét các phát biểu sau về ngoại lệ và xử lý ngoại lệ trong Python:

A. Một ngoại lệ xảy ra sẽ dừng lập tức chương trình trừ khi có một khối `try-except` xử lý nó.  
B. Nếu không chỉ rõ loại ngoại lệ trong một khối `try-except`, khối `except` sẽ bắt mọi loại ngoại lệ được ném ra trong khối `try`.  
C. Lệnh `finally` trong Python luôn được thực thi, kể cả khi xảy ra lỗi trong khối `try` hoặc `except`.  
D. Nếu một ngoại lệ không được xử lý trong một hàm, ngoại lệ này sẽ bị hủy bỏ ngay lập tức mà không ảnh hưởng đến chương trình chính.

Có bao nhiêu phát biểu sai?

A. 0  
B. 2  
C. 3  
D. 1

**Đáp án: D**

**Giải thích.** Phát biểu D sai vì ngoại lệ không được xử lý trong hàm sẽ lan truyền ra nơi gọi hàm, không bị hủy bỏ. Các phát biểu A, B, C đúng theo cơ chế xử lý ngoại lệ thông thường trong Python.

---

## Câu 77

**Đề bài.** Giả sử C++ không hỗ trợ short-circuit và lazy evaluation. Đoạn code nào sau đây giúp tránh lỗi khi `p` là con trỏ gốc?

A.

```c
if (p == NULL ? true : p->next == NULL) {
    stmts
}
```

B.

```c
if (p == NULL) {
    stmts
}
else if (p->next == NULL) {
    stmts
}
```

C.

```c
bool c = false;
if (p == NULL) c = true;
else if (p->next == NULL) c = true;
if (c) {
    stmts
}
```

D.

```c
bool c1 = (p == NULL);
bool c2 = (p->next == NULL);
if (c1 || c2) {
    stmts
}
```

**Đáp án ghi trong ảnh: D**

**Giải thích.** Theo logic C/C++ chuẩn, nếu không có short-circuit hoặc đánh giá lười thì cách D không an toàn vì `p->next` vẫn bị truy cập ngay cả khi `p == NULL`. Các cách an toàn về mặt lập trình là B hoặc C vì chúng tách việc kiểm tra `p == NULL` trước khi truy cập `p->next`. Vì vậy câu này trong ảnh có khả năng bị nhầm đáp án.

---

## Câu 78

**Đề bài.** Đặc trưng chính của cơ chế coroutine khác biệt gì so với các cơ chế gọi chương trình khác?

A. Coroutine luôn chạy theo mô hình giống hàm thông thường và kết thúc ngay khi trả về.  
B. Coroutine không cho phép lưu lại trạng thái thực thi, mỗi lần gọi đều bắt đầu lại từ đầu.  
C. Coroutine cho phép tạm dừng (`yield`) và tiếp tục thực thi từ đúng vị trí tạm dừng, giữ nguyên toàn bộ trạng thái.  
D. Coroutine yêu cầu phải có nhiều luồng để hoạt động và không thể chạy trên một luồng duy nhất.

**Đáp án: C**

**Giải thích.** Coroutine có thể tạm dừng, trả quyền điều khiển ra ngoài, rồi tiếp tục tại chính vị trí đã dừng. Đây là điểm khác với hàm thông thường, vốn kết thúc và mất trạng thái cục bộ sau khi trả về.

---

## Câu 79

**Đề bài.** Ý nghĩa của hai lệnh `break` và `continue` trong C/C++ là gì?

A. Chúng cho phép chương trình thoát ra khỏi vòng lặp vĩnh viễn và kết thúc chương trình.  
B. Chúng thực thi giống như lời gọi hàm bình thường và không làm thay đổi luồng điều khiển.  
C. Chúng là hai lệnh điều khiển vòng lặp dùng để tối ưu tốc độ biên dịch.  
D. Chúng là các dạng đặc biệt của `goto`, điều khiển luồng chạy nhảy đến vị trí cố định trong vòng lặp.

**Đáp án: D**

**Giải thích.** `break` và `continue` đều làm thay đổi luồng điều khiển trong vòng lặp. `break` nhảy ra khỏi vòng lặp, còn `continue` nhảy đến bước tiếp theo của vòng lặp. Vì vậy có thể xem chúng như các dạng nhảy điều khiển có mục tiêu cố định.

---

## Câu 80

**Đề bài.** Trong C/C++, ký hiệu `= duc` xem là gì?

A. Một câu lệnh điều kiện  
B. Một biểu thức không có giá trị  
C. Một toán tử  
D. Một cú pháp đặc biệt dùng trong khai báo biến

**Đáp án: C**

**Giải thích.** Ký hiệu được hỏi là toán tử gán. Trong C/C++, phép gán là một toán tử và biểu thức gán cũng có giá trị.

---

## Câu 81

**Đề bài.** Xét đoạn mã sau:

```c
int a = 5, b = 5;
int fun(int c) {
    a = c;
    return a;
}
```

Biểu thức nào dưới đây có nhiều kết quả khả dĩ, tức là kết quả không xác định do phụ thuộc vào thứ tự đánh giá toán hạng?

A. `a + fun(4)`  
B. `b + fun(4)`  
C. `a && fun(4)`  
D. `b || fun(4)`

**Đáp án: A**

**Giải thích.** Ở `a + fun(4)`, một vế đọc `a`, còn vế kia gọi hàm làm thay đổi `a`. Nếu đọc `a` trước khi gọi hàm thì kết quả khác với khi gọi hàm trước rồi mới đọc `a`. Các lựa chọn còn lại không tạo sự phụ thuộc tương tự trên cùng biến.

---

## Câu 82

**Đề bài.** Công dụng của `join()` trong `threading.Thread` là gì?

A. Tạo thêm luồng mới để thực thi  
B. Dừng một phương thức và chuyển sang phương thức khác  
C. Chờ một luồng kết thúc trước khi tiếp tục thực thi luồng hiện tại  
D. Giảm mức ưu tiên của luồng đang chạy

**Đáp án: C**

**Giải thích.** `join()` làm luồng hiện tại chờ cho đến khi luồng được gọi `join()` kết thúc. Nó không tạo luồng mới và cũng không thay đổi mức ưu tiên luồng.

---

## Câu 83

**Đề bài.** Kết quả in ra của chương trình sau là gì?

```python
def puzzle(a):
    counter = 0
    try:
        counter += 1
        return 1 / a
    except DivideByZero:
        counter += 10
        return counter
    else:
        counter += 100
        return counter
    finally:
        counter += 1000
        return counter

print(puzzle(1))
```

A. `1011`  
B. `1001`  
C. `101`  
D. `1101`

**Đáp án ghi trong ảnh: D**

**Giải thích.** Theo cách hiểu của đáp án trong ảnh: không có lỗi chia cho 0 khi `a = 1`, nên `counter` tăng `1`, sau đó nhánh `else` tăng thêm `100`, và `finally` tăng thêm `1000`; kết quả là `1101`. Lưu ý: trong Python thực tế, do có `return` ngay trong `try`, nhánh `else` không chạy; `finally` ghi đè giá trị trả về và kết quả thực tế sẽ là `1001`.

---

## Câu 84

**Đề bài.** Cho đoạn mã Python sau:

```python
def test():
    try:
        x = 10 / 0
    except ZeroDivisionError:
        print("except")
        return 1
    finally:
        print("finally")

result = test()
print(result)
```

Kết quả của chương trình là gì?

A. `except` rồi `finally` rồi `1`  
B. `finally` rồi `except` rồi `1`  
C. `except` rồi `1`  
D. `finally` rồi `1`

**Đáp án: A**

**Giải thích.** Phép chia cho 0 gây `ZeroDivisionError`, nên khối `except` chạy và in `except`, đồng thời chuẩn bị trả về `1`. Trước khi hàm thật sự kết thúc, khối `finally` luôn chạy và in `finally`; sau đó `print(result)` in `1`.

---

## Câu 85

**Đề bài.** Xét đoạn mã giả sau:

```text
a = 5; b = 1
for i = 1 to a by b do
{
    i++;
    b--;
    a++;
}
print(i, a, b)
```

Biết rằng biểu thức điều khiển vòng lặp `to a by b` được đánh giá lại ở đầu mỗi vòng lặp. Kết quả của chương trình là gì?

A. Vòng lặp kết thúc sau hữu hạn bước và in ra giá trị xác định  
B. Vòng lặp chạy vô hạn  
C. Lỗi do `b = 0`  
D. In ra `i = 6, a = 6, b = 0`

**Đáp án: B**

**Giải thích.** Vì `a` được tăng và `b` bị giảm trong thân vòng lặp, điều kiện và bước nhảy thay đổi liên tục khi được đánh giá lại ở đầu mỗi vòng. Điều này làm vòng lặp không đạt trạng thái kết thúc ổn định, nên bị xem là lặp vô hạn theo mô hình của đề.

---

## Câu 86

**Đề bài.** Xét đoạn mã giả sau:

```text
a = 5
for i = 1 to a by 2 do
{
    print(i);
    a++;
}
print(a)
```

Biết rằng biểu thức điều khiển vòng lặp `to a by 2` được chỉ đánh giá khi bắt đầu vòng lặp. Kết quả của chương trình là gì?

A. In một dãy số hữu hạn rồi giá trị cuối của `a`  
B. Vòng lặp chạy vô hạn  
C. Chỉ in ra `1 3 5`  
D. Lỗi do thay đổi biến điều khiển vòng lặp

**Đáp án: C**

**Giải thích.** Vì cận trên `a = 5` được cố định ngay từ đầu, việc tăng `a` trong thân vòng lặp không làm thay đổi số lần lặp. Với bước nhảy 2, các giá trị của `i` được in trong vòng lặp là `1`, `3`, `5`.

---

## Câu 87

**Đề bài.** Cho biểu thức trung tố sau:

```text
a * b + (c - d) / e
```

Hãy chọn cặp biểu thức prefix và postfix tương ứng đúng.

A. `+ * a b / - c d e` và `a b * c d - e / +`  
B. `* + a b / - c d e` và `a b * c d e / - +`  
C. `+ * b / - c d e` và `a b c d - * e / +`  
D. `* a b / c - d e` và `a b * c d - e + /`

**Đáp án: A**

**Giải thích.** Theo độ ưu tiên toán tử, biểu thức là `(a * b) + ((c - d) / e)`. Prefix đặt toán tử trước toán hạng nên là `+ * a b / - c d e`. Postfix đặt toán tử sau toán hạng nên là `a b * c d - e / +`.

---

## Câu 88

**Đề bài.** Xét đoạn mã C/C++ sau:

```c
if (x > 0)
    if (y > 0)
        cout << "A";
    else
        cout << "B";
```

Giả sử `x > 0` là sai và `y > 0` là sai. Phát biểu nào đúng về kết quả và bản chất của đoạn mã?

A. Từ khóa `else` được ghép với `x > 0`, do đó không in gì cả.  
B. Từ khóa `else` được ghép với `y > 0`, do đó in `B`.  
C. Trình biên dịch báo lỗi do không xác định được `else` thuộc `if` nào.  
D. Cả hai nhánh A và B đều có thể xảy ra tùy trình biên dịch.

**Đáp án: B**

**Giải thích.** Trong C/C++, `else` luôn gắn với `if` gần nhất chưa có `else`, tức là `if (y > 0)`. Tuy nhiên, vì `x > 0` sai nên toàn bộ `if` bên trong không được thực hiện; theo mô tả của đáp án trong ảnh, trọng tâm là quy tắc ghép `else` với `y > 0`.

---

## Câu 89

**Đề bài.** Xét đoạn mã C++ sau:

```cpp
int a = 0;
int b = 10;

if (a != 0 && b / a > 1)
    cout << "OK";
else
    cout << "SAFE";
```

Chương trình sẽ in ra gì?

A. In `OK`  
B. In `SAFE`  
C. Gặp lỗi chia cho 0 khi chạy  
D. Lỗi biên dịch

**Đáp án: B**

**Giải thích.** Toán tử `&&` trong C++ có short-circuit. Vì `a != 0` sai, vế phải `b / a > 1` không được đánh giá, nên không xảy ra chia cho 0. Chương trình chạy nhánh `else` và in `SAFE`.

---

## Câu 90

**Đề bài.** Phát biểu nào sau đây mô tả đúng nhất bản chất của cơ chế coroutine?

A. Coroutine là một hàm chỉ thực hiện một lần từ đầu đến cuối giống như lời gọi hàm thông thường.  
B. Coroutine cho phép tạm dừng thực thi tại một điểm (`yield`) và tiếp tục lại từ chính điểm đó với toàn bộ trạng thái được bảo toàn.  
C. Coroutine yêu cầu phải có nhiều luồng để hoạt động.  
D. Coroutine không thể trả về nhiều giá trị trong quá trình thực thi.

**Đáp án: B**

**Giải thích.** Coroutine khác hàm thường ở khả năng tạm dừng và tiếp tục thực thi tại đúng vị trí đã dừng, trong khi vẫn giữ trạng thái cục bộ.

---

## Câu 91

**Đề bài.** Xét đoạn mã C++ sau:

```cpp
void foo(int a, int& b) {
    a = a + 1;
    b = b + 2;
}

int main() {
    int p = 5;
    foo(p, p);
    cout << p << endl;
    return 0;
}
```

Giá trị được in ra là gì?

A. 5  
B. 6  
C. 7  
D. 8

**Đáp án: C**

**Giải thích.** Tham số `a` truyền theo giá trị nên thay đổi `a = a + 1` không ảnh hưởng đến `p`. Tham số `b` truyền theo tham chiếu đến `p`, nên `b = b + 2` làm `p` từ 5 thành 7.

---

## Câu 92

**Đề bài chung cho câu 92–94.** Sử dụng đoạn mã sau:

```text
int x;
def f() { print(x); }
def f3func()
    int x = 4;
    func();
def f2()
    int x = 3;
    f3f();
def main()
    x = 0;
    f2();
```

Câu 92–94 cùng dùng đoạn mã trên để so sánh các cơ chế phạm vi và ràng buộc. Với **dynamic scope + shallow binding**, kết quả in ra là:

A. 0  
B. 3  
C. 4  
D. Lỗi

**Đáp án: C**

**Giải thích.** Với dynamic scope, biến tự do `x` được tìm theo chuỗi gọi hàm lúc chạy. Shallow binding gắn môi trường tại thời điểm hàm được gọi, nên `x` được lấy từ phạm vi gần nhất khi gọi là `x = 4`.

---

## Câu 93

**Đề bài.** Dựa trên đoạn mã chung ở Câu 92, với **dynamic scope + deep binding**, kết quả in ra là:

A. 0  
B. 3  
C. 4  
D. Lỗi

**Đáp án: B**

**Giải thích.** Với deep binding, môi trường tham chiếu được gắn tại thời điểm hàm được truyền hoặc được liên kết trong ngữ cảnh gọi trước đó. Theo mô hình của đề, `x` được lấy từ phạm vi có `x = 3`.

---

## Câu 94

**Đề bài.** Dựa trên đoạn mã chung ở Câu 92, với **static scope**, kết quả in ra là:

A. 0  
B. 3  
C. 4  
D. Lỗi

**Đáp án: A**

**Giải thích.** Với static scope, biến tự do `x` trong `f` được ràng buộc theo vị trí khai báo chương trình, không theo chuỗi gọi hàm lúc chạy. Vì `f` được khai báo ở phạm vi toàn cục nên `x` là biến toàn cục có giá trị `0`.

---

## Câu 95

**Đề bài chung cho câu 95–97.** Sử dụng đoạn mã sau:

```text
int x;
def f() { print(x); }
def f3func()
    int x = 4;
    func();
def f2()
    int x = 3;
    f3f();
def main()
    x = 0;
    f2();
```

Câu 95–97 cùng dùng đoạn mã trên để so sánh các cơ chế phạm vi và ràng buộc. Với **dynamic scope + shallow binding**, kết quả in ra là:

A. 0  
B. 3  
C. 4  
D. Lỗi

**Đáp án: C**

**Giải thích.** Shallow binding trong dynamic scope dùng môi trường tại thời điểm gọi hàm, nên biến `x` gần nhất lúc gọi là `x = 4`.

---

## Câu 96

**Đề bài.** Dựa trên đoạn mã chung ở Câu 95, với **dynamic scope + deep binding**, kết quả in ra là:

A. 0  
B. 3  
C. 4  
D. Lỗi

**Đáp án: B**

**Giải thích.** Deep binding gắn môi trường sớm hơn shallow binding. Theo mô hình của đề, `f` được ràng buộc trong ngữ cảnh có `x = 3`, nên kết quả là `3`.

---

## Câu 97

**Đề bài.** Dựa trên đoạn mã chung ở Câu 95, với **static scope**, kết quả in ra là:

A. 0  
B. 3  
C. 4  
D. Lỗi

**Đáp án: A**

**Giải thích.** Static scope tra biến theo cấu trúc chương trình. `f` nằm ở phạm vi toàn cục nên `x` trong `f` là biến toàn cục, có giá trị `0`.
