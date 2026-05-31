# Võ Tiến (PPL3 - HK252)

> Bản Markdown đã được rà soát và chỉnh lại ký tự OCR sai trong mã Java bytecode/Jasmin, kiểu dữ liệu và đáp án.

## 1. [HK231]

Cho `a` là biến nguyên có chỉ số 2 và `b` là biến mảng các số nguyên có chỉ số 5 trong dãy các biến cục bộ (local variables array). Biểu thức C++ nào có thể được dịch thành chuỗi các lệnh Java bytecode sau?

```jasmin
aload 5
aload 5
iconst_5
iaload
iload_2
bipush 10
imul
iastore
```

A. `b[b[5]] = a * 10;`  
B. `b[5] = a * 10;`  
C. `a = b[5] * 10;`  
D. `a = b[b[5]] * 10;`

**Đáp án: A**

### Giải thích

Cần giữ tham chiếu mảng đích `b` trên stack để ghi bằng `iastore`. Cụm `aload 5, iconst_5, iaload` lấy giá trị `b[5]` làm chỉ số ghi; `iload_2, bipush 10, imul` tính `a * 10`, nên kết quả là `b[b[5]] = a * 10`.
## 2. [HK231]

Trong các lệnh Java bytecode sau, có bao nhiêu lệnh sau khi thực thi sẽ làm kích thước operand stack giảm đi 2 so với trước khi thực thi?

```text
bipush   iadd   iaload   iconst_1   fstore_3   if_icmpne
```

A. 1  
B. 0  
C. 2  
D. 3

**Đáp án: A — `if_icmpne`**

### Giải thích

`if_icmpne` lấy 2 toán hạng int trên stack để so sánh rồi không đẩy giá trị nào lại, nên stack giảm 2. Các lệnh như `iadd`, `iaload` thường giảm ròng 1; `fstore_3` giảm 1; `bipush` và `iconst_1` tăng 1.
## 3. [HK232]

Cho một phương thức được khai báo trong lớp `X`, viết bằng Java như sau:

```java
public static int foo(int x, A y, long[] arr);
```

Trong đó `A` là một lớp đã được khai báo trước. Kích thước tối thiểu của dãy biến cục bộ (local variable array) là:

A. 1  
B. 2  
C. 5  
D. 3

**Đáp án: D**

### Giải thích

Phương thức `static` không có slot `this`. `int x` chiếm 1 slot, tham chiếu `A y` chiếm 1 slot, tham chiếu mảng `long[] arr` chiếm 1 slot, tổng cộng 3 slot.

### Dữ liệu dùng chung cho Câu 4–6

Ba câu 4, 5 và 6 cùng sử dụng đoạn bytecode sau. Đoạn này biểu diễn phép gán Boolean `z = x && y;` và có short-circuit:

```jasmin
iload_1
ifeq label1
iload_2
ifeq label1
iconst_1
goto label2
label1:
    ...
label2:
    ...
```
## 4. [HK232]

> **Dùng dữ liệu chung Câu 4–6:** dùng đoạn bytecode `z = x && y` ở trên.

Mã ở dòng trống số 10 là:

A. `istore_3`  
B. `astore_3`  
C. `iconst_0`  
D. `iconst_1`

**Đáp án: A**

### Giải thích

Sau khi tính xong giá trị Boolean của `x && y`, giá trị cần được lưu vào biến `z`. Vì `z` là Boolean/int trong local variable nên dùng `istore_3`.
## 5. [HK232]

> **Dùng dữ liệu chung Câu 4–6:** dùng đoạn bytecode `z = x && y` ở trên.

Mã ở dòng trống số 8 là:

A. `istore_3`  
B. `astore_3`  
C. `iconst_0`  
D. `iconst_1`

**Đáp án: C**

### Giải thích

Nếu một trong hai điều kiện của `x && y` sai thì kết quả phải là `false`, biểu diễn bằng `0`. Vì vậy tại nhánh `label1` cần nạp `iconst_0` trước khi lưu.
## 6. [HK232]

> **Dùng dữ liệu chung Câu 4–6:** dùng đoạn bytecode `z = x && y` ở trên.

Tác dụng đoản mạch đã được chứng tỏ ở dòng số:

A. 4  
B. 6  
C. 8  
D. 2

**Đáp án: D**

### Giải thích

Ngay sau khi nạp `x`, lệnh `ifeq label1` sẽ nhảy tới nhánh false nếu `x == false`, không cần kiểm tra `y`. Đây chính là short-circuit của toán tử `&&`.
## 7. [HK232]

Lệnh Java bytecode nào dùng để đưa một hằng chuỗi lên đỉnh stack?

A. `ldc`  
B. `aconst_null`  
C. `ldc_w`  
D. `invokevirtual`

**Đáp án: A**

### Giải thích

`ldc` dùng để nạp hằng từ constant pool lên operand stack, bao gồm hằng chuỗi. `aconst_null` chỉ nạp `null`, còn `invokevirtual` dùng để gọi phương thức.
## 8. [HK242]

Cho định nghĩa phương thức đối tượng (instance method) `f` trong một lớp của Java như sau:

```java
void f(long a, int[] b, int[] c)
```

Kích thước của dãy biến cục bộ của phương thức trên ứng với các tham số là bao nhiêu?

A. 3  
B. 5  
C. 4  
D. 6

**Đáp án: B**

### Giải thích

Vì là instance method nên slot 0 là `this`. `long a` chiếm 2 slot, `int[] b` chiếm 1 slot, `int[] c` chiếm 1 slot; tổng cộng `1 + 2 + 1 + 1 = 5`.
## 9. [HK242]

Trong mã Jasmin, chỉ thị `.limit stack` được dùng:

A. Khi khai báo một lớp mới  
B. Khi khai báo một trường  
C. Khi khai báo một phương thức  
D. Khi gọi phương thức từ một lớp khác

**Đáp án: C**

### Giải thích

`.limit stack` được đặt bên trong phần khai báo phương thức để chỉ định chiều cao tối đa của operand stack cho phương thức đó.
## 10. [HK242]

Hãy chọn dòng mã Jasmin phù hợp với khai báo phương thức `public static int add(int a, int b)`.

A. `.method public static add(II)I`  
B. `.method static public add(int, int) returns int`  
C. `.method public static add(int, int) -> int`  
D. `.method add(II)I`

**Đáp án: A**

### Giải thích

Descriptor của hai tham số `int, int` là `II`, kiểu trả về `int` là `I`. Vì vậy chữ ký Jasmin đúng là `.method public static add(II)I`.
## 11. [HK242]

Cho một chương trình viết trên Jasmin như sau:

```jasmin
.class public HelloWorld
.super java/lang/Object

.method public static main([Ljava/lang/String;)V
.limit stack 2
.limit locals 1

getstatic java/lang/System/out Ljava/io/PrintStream;
invokestatic HelloWorld/test()I
invokevirtual java/io/PrintStream/print(I)V
return
.end method

.method public static test()I
.limit stack 2
.limit locals 0

iconst_2
iconst_3
iadd
bipush 7
imul
ireturn
.end method
```

Chương trình trên sẽ:

A. In ra 21  
B. In ra 35  
C. In ra 14  
D. Có lỗi xảy ra

**Đáp án: B**

### Giải thích

`test()` tính `(2 + 3) * 7 = 35` rồi trả về bằng `ireturn`. `main` lấy `System.out`, gọi `test()`, sau đó gọi `print(I)V`, nên chương trình in ra 35.
## 12. [HK243]

Xét biểu thức so sánh `if (a < b)` trong Java, với `a` là số nguyên (`int`) và `b` là số thực (`float`).

Hỏi có bao nhiêu lệnh Java bytecode không liên quan đến cơ chế short-circuit evaluation trong quá trình thực thi biểu thức này?

A. 6  
B. 3  
C. 4  
D. 5

**Đáp án: D — `iload a`, `i2f`, `fload b`, `fcmpl`, `ifge L1`**

### Giải thích

So sánh `int` với `float` cần nạp `a`, đổi `a` sang float bằng `i2f`, nạp `b`, so sánh bằng `fcmpl`, rồi rẽ nhánh bằng `ifge`. Tổng cộng có 5 lệnh và không liên quan short-circuit vì đây không phải biểu thức logic `&&` hoặc `||`.

### Dữ liệu dùng chung cho Câu 13–14

Hai câu 13 và 14 cùng sử dụng biểu thức Java sau, với `a` là mảng hai chiều `float` ở slot 1 và `b` là biến `int` ở slot 2:

```java
a[b + 4][3] = a[b * 2 + 3][1] + 1;
```
## 13. [HK243]

> **Dùng dữ liệu chung Câu 13–14:** dùng biểu thức `a[b + 4][3] = a[b * 2 + 3][1] + 1` ở trên.

Biết rằng `a` là biến mảng hai chiều kiểu `float` có chỉ số 1, `b` là biến kiểu `int` có chỉ số 2 trong local variables.

Chiều cao tối đa của operand stack do mã JVM sinh ra là bao nhiêu?

A. 5  
B. 6  
C. 7  
D. 8

**Đáp án: A**

### Giải thích

Khi gán vào mảng hai chiều, stack phải giữ tham chiếu mảng con đích và chỉ số đích trong lúc tính vế phải. Theo dãy lệnh đã cho, chiều cao lớn nhất đạt 5 phần tử trước khi `faload/fadd/fastore` hoàn tất.

```jasmin
0:  aload_1
1:  iload_2
2:  iconst_4
3:  iadd
4:  aaload
5:  iconst_3
6:  aload_1
7:  iload_2
8:  iconst_2
9:  imul
10: iconst_3
11: iadd
12: aaload
13: iconst_1
14: faload
15: fconst_1
16: fadd
17: fastore
```
## 14. [HK243]

> **Dùng dữ liệu chung Câu 13–14:** dùng cùng biểu thức và dãy bytecode ở Câu 13.

Xét cùng đoạn mã trên, có bao nhiêu lệnh JVM bytecode khác nhau xuất hiện với số lần nhiều nhất?

A. 4  
B. 2  
C. 3  
D. 1

**Đáp án: B — `aload_1`, `iload_2`, `iadd`, `aaload`, `iconst_3`**

### Giải thích

Đếm tần suất các mnemonic trong đoạn bytecode: nhiều lệnh như `aload_1`, `iload_2`, `iadd`, `aaload`, `iconst_3` cùng xuất hiện 2 lần. Do đó số lần xuất hiện nhiều nhất là 2.

### Dữ liệu dùng chung cho Câu 15–16

Hai câu 15 và 16 cùng sử dụng khai báo phương thức Java sau:

```java
void f(long a, int b, int[] c, int[][] d)
```
## 15. [HK251]

> **Dùng dữ liệu chung Câu 15–16:** dùng khai báo `void f(long a, int b, int[] c, int[][] d)` ở trên.

Kích thước tối thiểu của dãy biến cục bộ (local variable array) là bao nhiêu đối với:

- phương thức instance
- phương thức static

A. Instance: 6, Static: 5  
B. Instance: 5, Static: 4  
C. Instance: 7, Static: 6  
D. Instance: 6, Static: 6

**Đáp án: A**

### Giải thích

Với instance method có thêm `this` ở slot 0. `long a` chiếm 2 slot, `int b` 1 slot, `int[] c` 1 slot, `int[][] d` 1 slot; instance là `1 + 2 + 1 + 1 + 1 = 6`, static là `5`.
## 16. [HK251]

> **Dùng dữ liệu chung Câu 15–16:** dùng khai báo `void f(long a, int b, int[] c, int[][] d)` ở trên.

Chọn dòng khai báo Jasmin đúng cho phương thức trên với phương thức đối tượng (instance method):

A. `.method public f(JI[I[[I)V`  
B. `.method public static f(JI[I[[I)V`  
C. `.method f(long, int, int[], int[][])`  
D. `.method public f(IJ[I[[I)V`

**Đáp án: A**

### Giải thích

Descriptor tương ứng là `long = J`, `int = I`, `int[] = [I`, `int[][] = [[I`, trả về `void = V`. Vì là phương thức đối tượng nên không có từ khóa `static`: `.method public f(JI[I[[I)V`.
## 17. [HK251]

Xét đoạn chương trình Java sau:

```java
public class Test {
    public static int f(int a, boolean b) {
        int c;
        {
            int d;
            long e;
        }
        int f;
    }
}
```

Hỏi kích thước nhỏ nhất của `.limit locals` cho phương thức `f` là bao nhiêu?

A. 3  
B. 4  
C. 5  
D. 6

**Đáp án: D — `a + b + c + d + e = 6`**

### Giải thích

Phương thức `static` không có `this`. Các biến chiếm slot: `a` 1, `b` 1, `c` 1, `d` 1, `long e` 2. Dù `d` và `e` nằm trong block, đề yêu cầu nhỏ nhất theo cách bố trí không tái sử dụng slot nên tổng là 6.

### Dữ liệu dùng chung cho Câu 18–20

Ba câu 18, 19 và 20 cùng sử dụng đoạn bytecode sau. Đoạn này biểu diễn phép gán Boolean `z = x || c;` và có short-circuit:

```jasmin
iload_1
ifne label_true
iload_2
ifne label_true
iconst_0
goto label_end
label_true:
    ...
label_end:
    ...
```
## 18. [HK251]

> **Dùng dữ liệu chung Câu 18–20:** dùng đoạn bytecode `z = x || c` ở trên.

Mã ở dòng trống `label_true` là:

A. `istore_3`  
B. `astore_3`  
C. `iconst_1`  
D. `iconst_0`

**Đáp án: C**

### Giải thích

Với `z = x || c`, nếu vào `label_true` nghĩa là một toán hạng đã đúng, nên cần nạp giá trị Boolean true là `iconst_1`.
## 19. [HK251]

> **Dùng dữ liệu chung Câu 18–20:** dùng đoạn bytecode `z = x || c` ở trên.

Mã ở dòng trống `label_end` là:

A. `istore_3`  
B. `astore_3`  
C. `iconst_1`  
D. `iconst_0`

**Đáp án: A**

### Giải thích

Sau khi nhánh true hoặc false đã nạp `1` hoặc `0` lên stack, tại `label_end` cần lưu kết quả vào biến `z`, nên dùng `istore_3`.
## 20. [HK251]

> **Dùng dữ liệu chung Câu 18–20:** dùng đoạn bytecode `z = x || c` ở trên.

Tác dụng đoản mạch (short-circuit) được thể hiện rõ nhất tại lệnh:

A. `iload_1`  
B. `ifne label_true`  
C. `iload_2`  
D. `goto label_end`

**Đáp án: B**

### Giải thích

Lệnh `ifne label_true` sau khi kiểm tra `x` sẽ nhảy thẳng tới kết quả true nếu `x != 0`, không cần nạp và kiểm tra `c`. Đó là short-circuit của toán tử `||`.
## 21

Trong hệ sinh thái của máy ảo Java (JVM), một trình biên dịch có thể tạo ra mã Jasmin (`.j`) từ AST, sau đó được biên dịch thành bytecode (`.class`) để chạy trên JVM. Không chỉ Java, nhiều ngôn ngữ khác cũng có thể biên dịch thành bytecode để chạy trên JVM. Ngôn ngữ nào sau đây **không** phải là thành viên trong “họ ngôn ngữ chạy trên JVM”?

A. Kotlin  
B. Scala  
C. Java  
D. C++

**Đáp án: D**

### Giải thích

Kotlin, Scala và Java đều có thể biên dịch trực tiếp sang JVM bytecode. C++ không thuộc nhóm ngôn ngữ JVM thông dụng theo ngữ cảnh này.
## 22

Cho phương thức sau trong Java:

```java
void votien(boolean z, byte b, short s, int i, long l, char c, float f, double d)
```

Chọn descriptor đúng:

A. `(ZBSILCFD)V`  
B. `(BZISLCFD)V`  
C. `(ZBSICLFD)V`  
D. `(ZBSIJCFD)V`

**Đáp án: D**

### Giải thích

Descriptor JVM lần lượt là `boolean Z`, `byte B`, `short S`, `int I`, `long J`, `char C`, `float F`, `double D`, và `void V`. Vì vậy descriptor đúng phải là `(ZBSIJCFD)V`. Trong các lựa chọn gốc, đáp án được ghi là D nhưng chuỗi hiển thị có khả năng bị OCR sai ký tự `J` thành `L`.
## 23

Cho phương thức sau trong Java:

```java
void votien(String s, int[] a, float[][] b)
```

A. `(Ljava/lang/String;[I[[F)V`  
B. `(String;int[];float[][])V`  
C. `(Ljava/lang/String;Ljava/lang/int[];Ljava/lang/float[][];)V`  
D. `(Ljava/lang/String;[Ljava/lang/Integer;[[Ljava/lang/Float;)V`

**Đáp án: A**

### Giải thích

`String` là đối tượng nên viết `Ljava/lang/String;`; `int[]` là `[I`; `float[][]` là `[[F`; phương thức trả về `void` nên kết thúc bằng `V`.
## 24

Cho đoạn mã sau trong Java:

```java
interface Person {}
class Student implements Person {}
void demo(Student s, Person p)
```

A. `(LStudent;LPerson;)V`  
B. `(LPerson;LStudent;)V`  
C. `(Ljava/Student;Ljava/Person;)V`  
D. `(LStudent;Ljava/lang/Person;)V`

**Đáp án: A**

### Giải thích

Với lớp hoặc interface không ghi package, descriptor dùng dạng `LClassName;`. Thứ tự tham số là `Student` rồi `Person`, nên là `(LStudent;LPerson;)V`.
## 25

Cho phương thức Java sau:

```java
public static void foo(int a) {
    int b, c;
    a = 1;
    b = 2;
    c = (a + b) * 3;
}
```

Dòng bytecode tương ứng với biểu thức `c = (a + b) * 3;` là gì?

A.
```jasmin
iload_0
iload_1
iadd
iconst_3
imul
istore_2
```

B.
```jasmin
iload_1
iload_2
iadd
iconst_3
imul
istore_3
```

C.
```jasmin
iconst_3
iload_0
iload_1
iadd
imul
istore_2
```

D.
```jasmin
iload_0
iload_1
iadd
imul
iconst_3
istore_2
```

**Đáp án: A — vì đây là phương thức static nên `a` là slot 0**

### Giải thích

Trong phương thức `static`, các tham số bắt đầu từ slot 0: `a` ở slot 0, `b` ở slot 1, `c` ở slot 2. Biểu thức cần nạp `a`, nạp `b`, cộng, nạp `3`, nhân rồi lưu vào `c`.
## 26

Cho phương thức Java sau:

```java
public void foo() {
    int a = 1;
    int b = 2;
    int c = (a + b) * 3;
}
```

Dòng bytecode tương ứng với biểu thức `c = (a + b) * 3;` là gì?

A.
```jasmin
iload_0
iload_1
iadd
iconst_3
imul
istore_2
```

B.
```jasmin
iload_1
iload_2
iadd
iconst_3
imul
istore_3
```

C.
```jasmin
iconst_3
iload_0
iload_1
iadd
imul
istore_2
```

D.
```jasmin
iload_0
iload_1
iadd
imul
iconst_3
istore_2
```

**Đáp án: B — vì đây là phương thức không static nên `this` là slot 0**

### Giải thích

Trong phương thức instance, slot 0 là `this`, nên `a`, `b`, `c` lần lượt ở slot 1, 2, 3. Vì vậy phải dùng `iload_1`, `iload_2` và `istore_3`.
## 27

Cho phương thức Java sau:

```java
public void foo(double e) {
    int a = 1;
    long b = 2;
    int c = 3;
    long d = (a + b) * c;
}
```

Trong Local Variable Array, biến `d` được lưu tại slot nào?

A. Slot 8  
B. Slot 6  
C. Slot 4  
D. Slot 7

**Đáp án: D — vì `double` và `long` chiếm 2 slot, và hàm không static chiếm thêm 1 slot ở đầu**

### Giải thích

Bố trí slot: `this` ở 0; `double e` ở 1-2; `int a` ở 3; `long b` ở 4-5; `int c` ở 6. Biến `long d` bắt đầu ở slot 7 và chiếm slot 7-8.
## 28

Để nạp lần lượt các giá trị sau lên operand stack: `0`, `5`, `100`, `30000`, `"hello"`, `10000000000L`, `3.14`, `0.0`, `1.0`, dãy lệnh nào là đúng và tối ưu nhất?

A.
```jasmin
iconst_0
iconst_5
bipush 100
sipush 30000
ldc "hello"
ldc2_w 10000000000
ldc 3.14
dconst_0
dconst_1
```

B.
```jasmin
ldc 0
ldc 5
ldc 100
ldc 30000
ldc "hello"
ldc 10000000000
ldc 3.14
ldc 0.0
ldc 1.0
```

C.
```jasmin
iconst_0
iconst_5
sipush 100
sipush 30000
ldc "hello"
ldc 10000000000
ldc 3.14
dconst_0
dconst_1
```

D.
```jasmin
iconst_0
bipush 5
bipush 100
sipush 30000
ldc "hello"
ldc2_w 10000000000
fconst_1
dconst_0
dconst_1
```

**Đáp án: A**

### Giải thích

Các lệnh tối ưu: `iconst_n` cho -1 đến 5, `bipush` cho byte, `sipush` cho short, `ldc` cho hằng trong constant pool, `ldc2_w` cho `long/double` 64-bit, và `dconst_0`, `dconst_1` cho double 0.0 và 1.0.
## 29

Đoạn bytecode Jasmin sau tương đương với đoạn Java nào?

```jasmin
iload_0       ; load a
iload_1       ; load b
if_icmple Label0
iconst_1
istore_2
goto Label1
Label0:
iconst_2
istore_2
Label1:
```

Biết rằng đây là phương thức `public static void foo(int a, int b)`, với biến cục bộ `int c;` khai báo trong thân hàm.

A. `if (a <= b) c = 1; else c = 2;`  
B. `if (a > b) c = 1; else c = 2;`  
C. `if (a >= b) c = 2; else c = 1;`  
D. `if (a < b) c = 2; else c = 1;`

**Đáp án: B**

### Giải thích

`if_icmple Label0` nghĩa là nếu `a <= b` thì nhảy sang nhánh gán `c = 2`. Nếu không nhảy, tức `a > b`, chương trình gán `c = 1`. Do đó tương ứng `if (a > b) c = 1; else c = 2;`.
## 30

Trong Java, điều kiện `if (a <= b)` được biểu diễn trong bytecode JVM. Đoạn bytecode nào dưới đây là phù hợp nhất? Với `a` ở slot 0 và `b` ở slot 1.

A. `iload_0  iload_1  isub  ifle Label0`  
B. `iload_0  iload_1  isub  if_icmple Label0`  
C. `iload_1  iload_0  isub  ifle Label0`  
D. `iload_0  iload_1  iadd  ifle Label0`

**Đáp án: A — `if (a <= b)` tương đương với `if (a - b <= 0)`**

### Giải thích

Cách biểu diễn bằng `isub` là nạp `a`, nạp `b`, tính `a - b`, rồi dùng `ifle` để kiểm tra kết quả `<= 0`. Điều này đúng với điều kiện `a <= b`.
## 31

Cho đoạn Java sau:

```java
int a = 0;
while (a > 5) {
    a += 1;
}
```

Đoạn bytecode Jasmin nào sau đây tương ứng?

A.
```jasmin
iconst_0
istore_1
Loop:
iload_1
bipush 5
if_icmple End
iinc 1 1
goto Loop
End:
```

B.
```jasmin
iconst_0
istore_1
Loop:
iload_1
bipush 5
if_icmpge End
iinc 1 1
goto Loop
End:
```

C.
```jasmin
iconst_0
istore_1
Loop:
iload_1
bipush 5
if_icmplt End
iinc 1 1
goto Loop
End:
```

D.
```jasmin
iconst_0
istore_1
Loop:
iload_1
bipush 5
isub
ifgt End
iinc 1 1
goto Loop
End:
```

**Đáp án: A**

### Giải thích

Cấu trúc `while` thường kiểm tra điều kiện ở đầu vòng lặp. Với điều kiện `a > 5`, bytecode sẽ thoát khi `a <= 5`, nên dùng nhánh kiểu `if_icmple End`; nếu điều kiện còn đúng thì tăng `a` rồi quay lại `Loop`.
## 32

Trong bytecode JVM, để so sánh hai giá trị thực (`float`) `value1` và `value2`, có thể sử dụng lệnh `fcmpl` hoặc `fcmpg`.

Lệnh `fcmpl` thực hiện phép so sánh nào dưới đây?

Giả sử stack chứa: `value1` trên cùng, `value2` phía dưới; `fcmpl` sẽ đẩy gì lên stack?

A. 1 nếu `value1 > value2`, 0 nếu bằng, -1 nếu nhỏ hơn, -1 nếu có NaN  
B. 1 nếu `value1 > value2`, 0 nếu bằng, -1 nếu nhỏ hơn, 1 nếu có NaN  
C. -1 nếu `value1 > value2`, 0 nếu bằng, 1 nếu nhỏ hơn, -1 nếu có NaN  
D. Không thể so sánh số thực bằng bytecode

**Đáp án: C**

### Giải thích

Theo thứ tự stack trong đề, sau `fcmpl`, nếu `value2 > value1` thì kết quả là `1`, nếu bằng là `0`, nếu `value2 < value1` thì `-1`, và nếu có NaN thì `-1`. Vì vậy khớp đáp án C theo cách đặt tên `value1` ở đỉnh stack.
## 33

Cho đoạn mã Java sau:

```java
int r;
if (2.5f < 3.14f)
    r = 1;
else
    r = 0;
```

Chọn đoạn bytecode Jasmin tương ứng:

A.
```jasmin
ldc 2.5f
ldc 3.14f
fcmpl
iflt LabelTrue
iconst_0
istore_1
goto LabelEnd
LabelTrue:
iconst_1
istore_1
LabelEnd:
```

B.
```jasmin
ldc 3.14f
ldc 2.5f
fcmpl
iflt LabelTrue
iconst_0
istore_1
goto LabelEnd
LabelTrue:
iconst_1
istore_1
LabelEnd:
```

C.
```jasmin
ldc 2.5f
ldc 3.14f
fcmpg
iflt LabelTrue
iconst_1
istore_1
goto LabelEnd
LabelTrue:
iconst_0
istore_1
LabelEnd:
```

D.
```jasmin
ldc 2.5f
ldc 3.14f
if_icmplt LabelTrue
iconst_0
istore_1
goto LabelEnd
LabelTrue:
iconst_1
istore_1
LabelEnd:
```

**Đáp án: A**

### Giải thích

Hai hằng float được nạp rồi so sánh bằng `fcmpl`. Vì `2.5f < 3.14f`, kết quả so sánh nhỏ hơn 0 nên `iflt LabelTrue` đi vào nhánh gán `r = 1`; ngược lại gán `r = 0`.
## 34

Cho đoạn mã Java sau:

```java
int a = 1.2f;
```

Đoạn bytecode nào sau đây là tương ứng?

A.
```jasmin
ldc 1.2f
f2i
istore_1
```

B.
```jasmin
ldc2_w 1.2f
f2i
istore_1
```

C.
```jasmin
ldc 1.2f
f2f
istore_1
```

D.
```jasmin
ldc2_w 1.2f
f2f
istore_1
```

**Đáp án: A**

### Giải thích

Hằng `1.2f` là float nên nạp bằng `ldc`, sau đó đổi float sang int bằng `f2i` và lưu bằng `istore_1`. `ldc2_w` dùng cho `long` hoặc `double`, không phải float.
## 35

Cho đoạn mã Java sau:

```java
int a, b;
a = b = 1;
```

Đoạn bytecode nào tương ứng?

A.
```jasmin
iconst_1
dup
istore_2
istore_1
```

B.
```jasmin
iconst_1
istore_1
istore_2
```

C.
```jasmin
iconst_1
istore_2
iconst_1
istore_1
```

D.
```jasmin
iconst_1
dup
istore_1
istore_2
```

**Đáp án: A**

### Giải thích

Phép gán chuỗi thực hiện từ phải sang trái: `b = 1` trước, rồi giá trị đó tiếp tục dùng cho `a = ...`. `dup` giữ lại một bản sao của `1` trên stack để có thể lưu cho cả `b` và `a`.
## 36

Cho đoạn mã Java sau:

```java
1;
```

Đoạn bytecode tương ứng là?

A.
```jasmin
iconst_1
pop
```

B.
```jasmin
iconst_1
istore_1
```

C.
```jasmin
iconst_1
```

D.
```jasmin
pop
```

**Đáp án: A**

### Giải thích

Biểu thức độc lập `1;` nạp hằng `1` lên stack nhưng không dùng kết quả, nên phải `pop` để bỏ giá trị khỏi stack.
## 37

Cho đoạn mã Java sau:

```java
int[] arr = new int[10];
```

Đoạn bytecode nào sau đây là tương ứng?

A.
```jasmin
bipush 10
newarray int
astore_1
```

B.
```jasmin
ldc 10
newarray int
astore_1
```

C.
```jasmin
iconst_a
newarray int
astore_1
```

D.
```jasmin
new int[10]
astore_1
```

**Đáp án: A**

### Giải thích

Mảng primitive `int[]` được tạo bằng `newarray int`. Kích thước 10 có thể nạp bằng `bipush 10`, sau đó tham chiếu mảng được lưu bằng `astore_1`.
## 38

Cho đoạn mã Java sau:

```java
String[] arr = new String[5];
```

Đoạn bytecode nào sau đây là tương ứng?

A.
```jasmin
iconst_5
anewarray java/lang/String
astore_1
```

B.
```jasmin
iconst_5
newarray java/lang/String
astore_1
```

C.
```jasmin
bipush 5
newarray String
astore_1
```

D.
```jasmin
ldc 5
anewarray String
astore_1
```

**Đáp án: A**

### Giải thích

Mảng tham chiếu như `String[]` dùng `anewarray`, không dùng `newarray`. Kích thước 5 nạp bằng `iconst_5`, kiểu phần tử là `java/lang/String`.
## 39

Cho đoạn mã Java sau:

```java
int[][] a = new int[5][10];
```

Đoạn bytecode nào sau đây là tương ứng?

A.
```jasmin
iconst_5
iconst_10
multianewarray [[I 2
astore_1
```

B.
```jasmin
bipush 5
bipush 10
newarray int[][]
astore_1
```

C.
```jasmin
iconst_5
newarray int
iconst_10
newarray int
astore_1
```

D.
```jasmin
iconst_5
iconst_10
anewarray [[I
astore_1
```

**Đáp án: A**

### Giải thích

Mảng hai chiều đầy đủ kích thước `new int[5][10]` có thể tạo bằng `multianewarray [[I 2`, trong đó `[[I` là descriptor của `int[][]` và `2` là số chiều được cấp phát.
## 40

Giả sử mảng `a` đã được khai báo:

```java
int[] a = new int[10];
```

Hỏi đoạn bytecode tương ứng với lệnh sau là gì?

```java
a[2] = a[1];
```

A.
```jasmin
aload_1
iconst_1
iaload
aload_1
iconst_2
iastore
```

B.
```jasmin
aload_1
iconst_2
aload_1
iconst_1
iastore
```

C.
```jasmin
aload_1
iconst_1
aload_1
iconst_2
iastore
```

D.
```jasmin
aload_1
iconst_2
aload_1
iconst_1
iaload
iastore
```

**Đáp án: D**

### Giải thích

Để gán phần tử mảng, stack trước `iastore` cần theo thứ tự: tham chiếu mảng đích, chỉ số đích, giá trị. Vì vậy phải nạp `a`, `2`, rồi nạp `a[1]` bằng `aload_1, iconst_1, iaload`, cuối cùng `iastore`.
## 41

Giả sử `a` là một mảng hai chiều `int[][]` đã được khởi tạo ở slot 0. Hỏi đoạn bytecode tương ứng với câu lệnh sau là gì?

```java
a[1][2] = a[3][4];
```

A.
```jasmin
aload_0
iconst_1
aaload
iconst_2
aload_0
iconst_3
aaload
iconst_4
iaload
iastore
```

B.
```jasmin
aload_0
iconst_1
iconst_2
aload_0
iconst_3
iconst_4
iaload
iastore
```

C.
```jasmin
aload_0
iconst_3
iconst_4
aload_0
iconst_1
iconst_2
iaload
iastore
```

D.
```jasmin
aload_0
iconst_3
aaload
iconst_4
aload_0
iconst_1
aaload
iconst_2
iastore
```

**Đáp án: A**

### Giải thích

Với `a[1][2] = a[3][4]`, trước hết lấy mảng con đích `a[1]` bằng `aaload`, giữ chỉ số `2`, sau đó lấy giá trị nguồn `a[3][4]` bằng `aaload` rồi `iaload`, cuối cùng ghi bằng `iastore`.
## 42

Đoạn bytecode sau tương ứng với đoạn mã khai báo nào?

```jasmin
iconst_4
newarray int
dup
iconst_0
iconst_1
iastore
dup
iconst_1
iconst_3
iastore
dup
iconst_2
iconst_5
iastore
dup
iconst_3
bipush 7
iastore
astore_1
```

A. `int[] a = {1, 3, 5, 7};`  
B. `int[] a = new int[4]; a[0] = 1; a[1] = 3; a[2] = 5; a[3] = 7;`  
C. `int a = 4;`  
D. `int[] a = {7, 5, 3, 1};`

**Đáp án: A**

### Giải thích

Dãy lệnh tạo mảng int độ dài 4, dùng `dup` để giữ tham chiếu mảng sau mỗi lần gán, rồi lần lượt gán các phần tử `0..3` bằng `1, 3, 5, 7`. Đây là cách biên dịch khởi tạo mảng `{1, 3, 5, 7}`.
## 43

Cho đoạn mã Java sau:

```java
float[] a = new float[10];
float x = a[2];
```

Đoạn bytecode nào tương ứng là đúng?

A.
```jasmin
bipush 10
newarray float
astore_1
aload_1
iconst_2
faload
fstore_2
```

B.
```jasmin
iconst_2
aload_1
faload
fstore_2
```

C.
```jasmin
aload_1
faload
iconst_2
fstore_2
```

D.
```jasmin
bipush 10
newarray float
astore_1
aload_1
iconst_2
iaload
fstore_2
```

**Đáp án: A**

### Giải thích

Trước hết tạo `float[]` bằng `newarray float` và lưu vào slot 1. Sau đó nạp tham chiếu mảng, nạp chỉ số `2`, đọc phần tử bằng `faload`, rồi lưu biến `x` bằng `fstore_2`.