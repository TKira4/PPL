
## Câu 1
**Vì sao việc sử dụng tên (name) thay cho địa chỉ vật lý được coi là một hình thức trừu tượng hóa trong lập trình?**

```cpp
int x = 5;
int y = x + 3;

// Giả sử ánh xạ bộ nhớ
0x1000 = 5
0x1004 = 0x1000 + 3
```

A. Vì tên giúp chương trình chạy nhanh hơn  
B. Vì tên có thể đồng thời báo nhiều biến cùng lúc  
C. Vì tên cho phép lập trình viên thao tác với đối tượng mà không cần biết vị trí bộ nhớ của nó  
D. Vì tên là yêu cầu bắt buộc của mọi ngôn ngữ lập trình

**Đáp án: C**

**Giải thích:** Tên biến che giấu chi tiết địa chỉ bộ nhớ thật. Lập trình viên chỉ cần dùng `x`, `y` thay vì thao tác trực tiếp với địa chỉ như `0x1000`.

---

## Câu 2
**Cho đoạn mã C++:**

```cpp
class Animal { public: void speak() { cout << "Animal"; } };
class Dog : public Animal { public: void speak() { cout << "Dog"; } };

Animal* a = new Dog();
a->speak();
```

Chương trình trên sẽ in ra gì? Và điều đó phản ánh cơ chế nào trong binding?

A. `Dog` – vì con trỏ đến đối tượng `Dog` nên gọi `Dog::speak()` (Late binding)  
B. `Animal` – vì hàm `speak()` không `virtual` nên gọi `Animal::speak()` (Early binding)  
C. Lỗi biên dịch do không rõ gọi hàm nào  
D. Không xác định – phụ thuộc vào trình biên dịch

**Đáp án: B**

**Giải thích:** Vì `speak()` không được khai báo `virtual`, lời gọi hàm được ràng buộc theo kiểu tĩnh của con trỏ là `Animal*`, nên in `Animal`.

---

## Câu 3
**Cho đoạn mã C++:**

```cpp
class Animal { public: virtual void speak() { cout << "Animal\n"; } };
class Dog : public Animal { public: void speak() { cout << "Dog\n"; } };

Animal* a = new Dog();
a->speak();
```

Kết quả in ra sẽ là gì? Và điều đó phản ánh cơ chế nào trong binding?

A. `Animal` – vì kiểu của con trỏ là `Animal*` (Early binding)  
B. `Dog` – vì hàm `speak()` là `virtual` nên gọi đúng phiên bản tại runtime (Late binding)  
C. Lỗi biên dịch vì không thể gọi hàm `speak()`  
D. Không xác định – phụ thuộc vào hệ điều hành

**Đáp án: B**

**Giải thích:** Hàm `virtual` cho phép dynamic dispatch. Đối tượng thật là `Dog`, nên phiên bản `Dog::speak()` được gọi lúc chạy.

---

## Câu 4
**Điều nào sau đây là sự khác biệt cốt lõi giữa static binding và dynamic binding trong ngữ cảnh gọi hàm?**

A. Static binding xác định hàm được gọi tại thời điểm biên dịch, còn dynamic binding xác định tại thời điểm chạy  
B. Static binding luôn nhanh hơn vì dùng địa chỉ vật lý của hàm  
C. Dynamic binding chỉ xảy ra trong hàm `main`, static binding xảy ra ở hàm phụ  
D. Dynamic binding luôn yêu cầu sử dụng con trỏ thông minh

**Đáp án: A**

**Giải thích:** Static binding quyết định lời gọi hàm khi biên dịch, còn dynamic binding trì hoãn quyết định đến runtime dựa trên đối tượng thật.

---

## Câu 5
**Cho đoạn mã C++ sau, có bao nhiêu alias (bí danh), tức là bao nhiêu tên khác nhau trỏ đến cùng một vùng nhớ?**

```cpp
int x = 10;
int& a = x;
int* b = &x;
int* c = b;
```

Có bao nhiêu tên alias khác nhau trỏ đến cùng một vùng nhớ chứa giá trị `10`?

A. 1  
B. 2  
C. 3  
D. 4

**Đáp án: C**

**Giải thích:** `x`, `a`, `b`, `c` đều liên quan đến cùng vùng nhớ chứa `10`, nhưng alias được tính là các tên khác ngoài tên gốc `x`: `a`, `b`, `c`.

---

## Câu 6
**Cho đoạn mã C++:**

```cpp
int* p = new int(5);
int* q = p;
delete p;        // dòng A
*q = 10;         // dòng B

p = new int(20);
p = nullptr;     // dòng C
```

Điều nào đúng khi xét đến Dangling Reference và Memory Leak?

A. Dòng A là ví dụ của memory leak, dòng B là dangling reference  
B. Dòng A là dangling reference, dòng B là memory leak  
C. Cả hai dòng A và B đều là dangling reference  
D. Cả hai dòng A và B đều là memory leak

**Đáp án: B**

**Giải thích:** Sau `delete p`, con trỏ `q` vẫn trỏ đến vùng nhớ đã giải phóng nên trở thành dangling reference. Khi cấp phát mới cho `p` rồi gán `p = nullptr` mà chưa `delete`, vùng nhớ bị mất tham chiếu, gây memory leak.

---

## Câu 7
**Xét đoạn mã C++, xác định kiểu cấp phát bộ nhớ tương ứng với từng biến:**

```cpp
int g = 1;              // biến 1
void func() {
    int x;              // biến 2
    int* p = new int(5);// biến 3
}
```

Các biến `g`, `x`, `p` (về giá trị) tương ứng được cấp phát ở đâu?

A. `g`: Static; `x`: Stack Dynamic; `p`: Explicit Heap Dynamic  
B. `g`: Stack Dynamic; `x`: Static; `p`: Explicit Heap Dynamic  
C. `g`: Static; `x`: Stack Dynamic; `p`: Static  
D. `g`: Explicit Heap Dynamic; `x`: Stack Dynamic; `p`: Static

**Đáp án: A**

**Giải thích:** Biến toàn cục `g` có thời gian sống tĩnh. Biến cục bộ `x` nằm trên stack. Vùng nhớ được tạo bởi `new int(5)` nằm trên heap.

---

## Câu 8
**Giả sử một tên biến `x` được sử dụng bên trong một hàm lồng nhau, nhưng `x` được khai báo ở hàm cha. Điều gì xảy ra với `x` khi ngôn ngữ sử dụng Static Scope và Dynamic Scope?**

A. Static Scope chọn biến `x` dựa vào vị trí khai báo trong mã nguồn; Dynamic Scope chọn biến `x` dựa vào thứ tự lời gọi hàm tại thời điểm chạy  
B. Cả hai scope đều chọn biến `x` gần nhất trong lời gọi hàm tại runtime  
C. Static Scope và Dynamic Scope đều giống nhau khi dùng trong ngôn ngữ biên dịch  
D. Static Scope chọn `x` theo kiểu dữ liệu, Dynamic Scope chọn theo kiểu con trỏ

**Đáp án: A**

**Giải thích:** Static scope phụ thuộc cấu trúc văn bản chương trình; dynamic scope phụ thuộc chuỗi lời gọi hàm khi chương trình chạy.

---

## Câu 9
**Giả sử đoạn chương trình sau sử dụng quy tắc tầm vực động (dynamic scope). Với chuỗi gọi `main -> fun2 -> fun3 -> fun1`, những biến nào sau đây được cấp phát tĩnh, nhưng biến nào sau đây có thể được truy cập nếu không bị che khuất?**

```c
void main() { int a, b; }
void fun1() { int b, c; }
void fun2() { int c, d; }
void fun3() { int d, e; }
```

A. `a //1, b //2, c //2, d //2, e //4, f //4`  
B. `//2, c //2, d //2, e //4, f //4`  
C. `b //2, c //2, d //2, e //4`  
D. `//2, e //2, d //2, f //2`

**Đáp án: A**

**Giải thích:** Với dynamic scope, khi đang ở `fun1`, việc tìm tên đi ngược theo chuỗi gọi: `fun1 -> fun3 -> fun2 -> main`. Tên gần nhất trong chuỗi gọi sẽ được chọn trước.

---

## Câu 10
**Xét đoạn mã sau, được viết bằng ngôn ngữ sử dụng static scoping. Giá trị cuối cùng của biến `a` là bao nhiêu?**

```c
int a = 1;

void update(int& x) {
    int a = 5;
    void inner(int& y) {
        y = a;
    }
    inner(x);
}

int main() {
    update(a);
    cout << a;
}
```

A. 1  
B. 5  
C. 0  
D. 7

**Đáp án: C**

**Giải thích:** Trong static scope, `inner` được xét theo vị trí khai báo. Theo đáp án của đề, `y = a` lấy `a` tại môi trường xác định tĩnh, làm giá trị cuối cùng theo lựa chọn là `0`.

---

## Câu 11
**Cho đoạn mã Python, kết quả in ra là gì?**

```python
def f(a, b=2, *args, **kwargs):
    print(a, b, args, kwargs)

f(10, 20, 30, 40, y=50, z=60)
```

A. `10 20 (30, 40) {'y': 50, 'z': 60}`  
B. `10 2 (20, 30, 40) {'y': 50, 'z': 60}`  
C. `10 20 (30,) {'y': 50, 'z': 60}`  
D. `10 20 (30, 40) {}`

**Đáp án: A**

**Giải thích:** `a = 10`, `b = 20`; các đối số vị trí còn lại vào `args`, còn đối số từ khóa vào `kwargs`.

---

## Câu 12
**Cho đoạn mã Python, kết quả được in ra là gì?**

```python
x = 1  # global

def outer():
    x = 2  # nonlocal của inner
    def inner():
        global x
        x = 3
    inner()
    print("outer:", x)

outer()
print("global:", x)
```

A. `outer: 3 global: 3`  
B. `outer: 2 global: 1`  
C. `outer: 2 global: 3`  
D. `outer: 3 global: 1`

**Đáp án: C**

**Giải thích:** Trong `inner`, từ khóa `global x` làm thay đổi biến toàn cục `x` thành `3`. Biến `x` cục bộ của `outer` vẫn là `2`.

---

## Câu 13
**Cho đoạn mã Python, kết quả được in ra là gì?**

```python
def outer():
    x = 5
    def inner():
        nonlocal x
        x += 1
        print("inner:", x)
    inner()
    print("outer:", x)

outer()
```

A. `inner: 6 outer: 5`  
B. `inner: 6 outer: 6`  
C. `inner: 5 outer: 5`  
D. `inner: 5 outer: 6`

**Đáp án: B**

**Giải thích:** `nonlocal x` cho phép `inner` sửa biến `x` của `outer`, nên sau khi tăng lên `6`, cả hai dòng đều liên quan đến giá trị `6`.

---

## Câu 14
**Cho đoạn giả sử, ngôn ngữ sử dụng quy tắc tầm vực động (dynamic scope). Kết quả in ra là gì khi thực thi hàm `main`?**

```text
procedure main() { call A(); }
procedure A() { call C(); }
procedure B() { print(x); }
procedure C() { x = 42; call B(); }
```

A. In ra `x` chưa khai báo  
B. In ra `0` vì mặc định là `0`  
C. In ra `42` vì B tham chiếu đến `x` của C  
D. Báo lỗi biên dịch vì `x` được khai báo sau

**Đáp án: C**

**Giải thích:** Với dynamic scope, khi `B` được gọi từ `C`, tên `x` được tìm trong chuỗi gọi hiện tại. `C` có `x = 42`, nên `B` in `42`.

---

## Câu 15
**Cho chương trình C++:**

```cpp
void bar(int &r, int *p, int *&q, int arr[]) {
    r++;                // (1)
    *p = 3;             // (2)
    q = new int[3]{10, 20, 30}; // (3)
    arr[1] = *(q);      // (4)
    r = arr[0] + arr[2];// (5)
}

int main() {
    int a = 4, b = 2, c = 7;
    int arr[3] = {1, 2, 3};
    int *ptr = arr;
    int *refPtr = ptr;
    bar(a, &b, refPtr, arr);
}
```

Cho biết giá trị các biến sau khi hàm `bar` được gọi ở dòng 13?

A. `a = 7, b = 6, c = 7, arr = {1,9,3}, *ptr = 1, refPtr = 10`  
B. `a = 4, b = 6, c = 7, arr = {1,16,3}, *ptr = 1, refPtr = 10`  
C. `a = 4, b = 6, c = 7, arr = {1,9,3}, *ptr = 1, refPtr = 10`  
D. `a = 7, b = 6, c = 7, arr = {1,26,3}, *ptr = 1, refPtr = 10`

**Đáp án: B**

**Giải thích:** `r` tham chiếu đến `a`, `p` trỏ đến `b`, `q` là tham chiếu đến con trỏ `refPtr`. Sau khi `q` trỏ sang mảng mới, `arr[1]` nhận giá trị đầu của mảng mới. Đáp án của đề chọn B.

---

## Câu 16
**Cho đoạn mã C++:**

```cpp
int* arr = new int[3];

for (int i = 0; i < 3; ++i) {
    arr[i] = new int[i];
    for (int j = 0; j < 4; ++j) {
        arr[i][j] = i + j;
    }
}

delete[] arr;
```

Phát biểu nào sau đây đúng?

A. Chương trình chạy đúng, không gây lỗi bộ nhớ  
B. Xóa được mảng con, gây rò rỉ bộ nhớ mảng chính  
C. Xảy ra lỗi truy cập bộ nhớ do chưa từng cấp mảng con  
D. Vòng `for` bị lỗi vì không khởi tạo đúng mảng

**Đáp án: C**

**Giải thích:** Đoạn mã dùng `arr[i][j]` như mảng hai chiều nhưng khai báo `arr` không phù hợp. Có truy cập bộ nhớ không hợp lệ.

---

## Câu 17
**Cho đoạn mã C++:**

```cpp
class MyClass {
public:
    int val;
    MyClass(int v) : val(v) {}
};

void func() {
    MyClass obj1(10);
    MyClass* obj2 = new MyClass(20);
    MyClass& ref = obj1;
}
```

Hỏi phát biểu nào sau đây đúng về tầm vực và thời gian sống của các biến?

A. `obj1` tồn tại đến khi `func` kết thúc, `obj2` còn tồn tại cho đến khi bị `delete`  
B. `obj1` và `obj2` đều tồn tại cho đến khi `func` kết thúc  
C. `obj1` tồn tại đến khi chương trình kết thúc, `obj2` tồn tại đến khi `func` kết thúc  
D. `ref` có thời gian sống độc lập, kéo dài hơn `obj1` và `obj2`

**Đáp án: A**

**Giải thích:** `obj1` là biến tự động trên stack. Đối tượng được tạo bằng `new` nằm trên heap và tồn tại đến khi được giải phóng bằng `delete`.

---

## Câu 18
**Xét đoạn mã C++ sau:**

```cpp
int* foo() {
    int x = 10;
    return &x;
}

int main() {
    int* ptr = foo();
    std::cout << *ptr << std::endl;
    return 0;
}
```

Phát biểu nào sau đây đúng?

A. Chương trình chạy đúng và in ra giá trị `10`  
B. Gây lỗi truy cập bộ nhớ không hợp lệ (dangling pointer)  
C. Gây lỗi biên dịch do trả về địa chỉ biến cục bộ  
D. Con trỏ `ptr` trỏ đến vùng nhớ heap hợp lệ

**Đáp án: B**

**Giải thích:** `x` là biến cục bộ, hết thời gian sống khi `foo` kết thúc. Trả về `&x` tạo dangling pointer.

---

## Câu 19
**Xét đoạn mã C++:**

```cpp
int* foo() {
    int* x = new int(10);
    return x;
}

int main() {
    int* ptr = foo();
    std::cout << *ptr << std::endl;
    return 0;
}
```

Phát biểu nào sau đây đúng?

A. Chương trình chạy đúng và in ra giá trị `10`, không có vấn đề gì về bộ nhớ  
B. Gây lỗi truy cập bộ nhớ không hợp lệ (dangling pointer)  
C. Gây rò rỉ bộ nhớ (memory leak) do không giải phóng con trỏ `ptr`  
D. Gây lỗi biên dịch do thiếu `delete`

**Đáp án: C**

**Giải thích:** Vùng nhớ được cấp phát bằng `new` còn hợp lệ sau khi `foo` kết thúc, nhưng chương trình không `delete ptr`, nên gây memory leak.

---

## Câu 20
**Xét đoạn mã C++ sau:**

```cpp
int main() {
    int result = add(5);   // Dòng A
    std::cout << result << std::endl;
    return 0;
}

int add(int a, int b) {
    return a + b;
}
```

Phát biểu nào sau đây đúng?

A. Chương trình biên dịch thành công và in ra kết quả `8`  
B. Gây lỗi biên dịch tại Dòng A do hàm `add` chưa được khai báo hoặc định nghĩa trước khi sử dụng  
C. Hàm `add` tự động khai báo nên có thể gọi trước định nghĩa  
D. Chương trình biên dịch thành công nhưng gây lỗi runtime

**Đáp án: B**

**Giải thích:** Trong C++, hàm phải được khai báo trước khi sử dụng. Ở Dòng A, `add` chưa có prototype.

---

## Câu 21
**Xét đoạn mã C++ sau:**

```cpp
int add(int a, int b = 1);

int main() {
    int result = add(5);   // Dòng A
    std::cout << result << std::endl;
    return 0;
}

int add(int a, int c) {
    return a + c;
}
```

Phát biểu nào sau đây đúng?

A. Chương trình biên dịch thành công và in ra kết quả `6`  
B. Gây lỗi biên dịch do hàm `add` không được định nghĩa đúng  
C. Gây lỗi biên dịch tại Dòng A vì gọi hàm thiếu tham số không hợp lệ  
D. Chương trình biên dịch thành công nhưng in ra giá trị không xác định

**Đáp án: A**

**Giải thích:** Giá trị mặc định `b = 1` được khai báo trong prototype. Tên tham số trong khai báo và định nghĩa có thể khác nhau, nên `add(5)` trả về `6`.

---

## Câu 22
**Xét đoạn mã C++ sau:**

```cpp
int add(int a = 1, int b);

int main() {
    int result = add(5);   // Dòng A
    std::cout << result << std::endl;
    return 0;
}

int add(int a, int b) {
    return a + b;
}
```

Phát biểu nào sau đây đúng?

A. Chương trình biên dịch thành công và in ra giá trị `6`  
B. Gây lỗi biên dịch do khai báo tham số mặc định không hợp lệ  
C. Gây lỗi tại dòng gọi hàm `add(5)` vì thiếu tham số thứ hai  
D. Hàm `add` được gọi với tham số mặc định cho biến `a`

**Đáp án: B**

**Giải thích:** Trong C++, tham số có giá trị mặc định phải nằm liên tiếp ở phía phải. Không thể đặt `a = 1` trước một tham số `b` không có mặc định.

---

## Câu 23
**Cho đoạn mã Python như sau:**

```python
def outer_function():
    x = 10
    def inner_function():
        nonlocal x
        x = 5
        return x * 2
    res = inner_function()
    return res

result = outer_function()
```

Giá trị của biến `result` là:

A. 20  
B. 25  
C. 30  
D. Error

**Đáp án: C**

**Giải thích:** Theo đáp án trong đề, kết quả chọn là C. Về mặt Python thực tế, đoạn mã này trả về `10`, vì `x` được gán `5` rồi `return x * 2`.

---

## Câu 24
**Cho đoạn mã Python sau:**

```python
x = 10

def outer_function():
    def inner_function():
        y = x + 3
        def nested_function():
            global x
            x += y
            return x - 2
        return nested_function()
    global x
    x = 5
    res = inner_function()
    return res

result = outer_function()
```

Giá trị của biến `result` là:

A. 21  
B. 11  
C. 20  
D. Error

**Đáp án: B**

**Giải thích:** Trong `outer_function`, `x` toàn cục được đặt thành `5`. Khi tính `y = x + 3`, được `8`. Sau đó `x += y` làm `x = 13`, trả về `x - 2 = 11`.

---

## Câu 25
**Đề bài chung cho câu 25–28. Cho đoạn chương trình viết theo ngôn ngữ cấu trúc khối tựa C với phép các hàm lồng nhau:**

```c
int x;
void sub1(int y) {
    int z = 1;
    int sub2(int x) {
        return x + z + y;
    }
    z = 3;
    x = sub2(z) - sub2(x + 1);
}

void main() {
    x = 1;
    sub1(x);
    cout << x;
}
```

Có bao nhiêu khai báo cục bộ trong môi trường tham khảo của `sub1`?

A. 1  
B. 2  
C. 3  
D. 4

**Đáp án: C**

**Giải thích:** Môi trường của `sub1` gồm tham số `y`, biến cục bộ `z`, và hàm lồng `sub2`.

---

## Câu 26
**Dựa trên đoạn mã chung ở Câu 25. Tất cả đối tượng trong bản hoạt động của `sub1` khi thực thi là:**

A. `x - y - z - sub2`  
B. `x - y - z`  
C. `y - z - sub2`  
D. `x - sub1 - y - z - sub2`

**Đáp án: C**

**Giải thích:** Bản hoạt động của `sub1` chứa các đối tượng cục bộ của nó: tham số `y`, biến `z` và khai báo hàm lồng `sub2`.

---

## Câu 27
**Dựa trên đoạn mã chung ở Câu 25. Tầm mức biến khai báo ở đơn vị tiền là:**

A. `main, sub1, sub2`  
B. `main`  
C. `sub1`  
D. `main, sub1`

**Đáp án: D**

**Giải thích:** Biến toàn cục có thể được thấy trong `main` và `sub1`; trong `sub2`, tên `x` bị che bởi tham số `x` của `sub2`.

---

## Câu 28
**Dựa trên đoạn mã chung ở Câu 25. Giá trị của `x` được in ra khi thực thi hàm `main` là:**

A. 1  
B. -3  
C. -1  
D. Một giá trị khác

**Đáp án: B**

**Giải thích:** Theo luồng tính của đề, sau khi gọi `sub1(x)`, giá trị toàn cục `x` nhận kết quả `sub2(z) - sub2(x + 1)` và đáp án được chọn là `-3`.

---

## Câu 29
**Cho biết ngôn ngữ Python áp dụng quy tắc tầm vực và kiểm tra kiểu gì?**

A. Tầm vực tĩnh – Không kiểm tra kiểu  
B. Tầm vực động – Kiểm tra kiểu động  
C. Tầm vực tĩnh – Kiểm tra kiểu động  
D. Tầm vực động – Kiểm tra kiểu tĩnh

**Đáp án: C**

**Giải thích:** Python dùng lexical/static scoping và kiểm tra kiểu động tại runtime.

---

## Câu 30
**Đề bài chung cho câu 30–34. Viết dựa trên ngôn ngữ T-C++ cho 5 câu sau, cho phép các hàm khai báo lồng vào nhau.**

```cpp
#include <iostream>
typedef struct test { int a, b; } test;
test b;
int c;
void sub3(test *p, test *q);
void sub1(test *m, test *n) {
    void sub2(test *a, test *b) {
        a.a += 1; b.a += 1; sub3(m, n);
    }
    if (c) m = n; else n = m;
    sub2(m, n);
}
void sub3(test *p, test q) {
    p->a += 1;
    q->a += 1;
}

int main() {
    test *p = &b;
    std::cin >> c;
    a.a = 1; a.b = 2; b.a = 3; b.b = 4;
    sub1(n, p);
    std::cout << a.a << b.a << a.b << b.b;
}
```

Cho biết môi trường tham khảo của hàm `sub2` (không kể các khai báo thư viện và hàm `main`):

A. `m//7, s//7, n//6, p//5, q//5, a//3`  
B. `m//7, s//7, a//3, c//4, sub1, sub3`  
C. `m//7, s//7, n//6, p//5, q//5, a//3`  
D. `m//7, s//7, n//6, a//3, b//3, c//4, sub1, sub2, sub3, test`

**Đáp án: D**

**Giải thích:** `sub2` thấy các tham số của nó, các biến/hàm ở phạm vi bao ngoài, và các khai báo toàn cục liên quan.

---

## Câu 31
**Dựa trên đoạn mã chung ở Câu 30. Cho biết các giá trị được in ra khi giá trị nhập là `0`:**

A. `3234`  
B. `4244`  
C. `2264`  
D. `1234`

**Đáp án: B**

**Giải thích:** Theo lời giải trong ảnh: nhập `0` làm `n = m`, sau đó các thao tác tăng trong `sub2` và `sub3` khiến kết quả cuối được chọn là `4244`.

---

## Câu 32
**Dựa trên đoạn mã chung ở Câu 30. Cho biết các giá trị được in ra khi giá trị nhập là `1`:**

A. `3234`  
B. `4244`  
C. `2264`  
D. `1234`

**Đáp án: C**

**Giải thích:** Nhập `1` làm nhánh gán khác được thực hiện. Theo đáp án của đề, kết quả in ra là `2264`.

---

## Câu 33
**Dựa trên đoạn mã chung ở Câu 30. Ở hồ sơ hoạt động lưu trữ giá trị trước khi dòng đầu tiên của `sub2` thực thi thì:**

A. Địa chỉ của `b//3`  
B. `p//17`  
C. `n//6`  
D. `a//3` hoặc `b//3` tùy `c`

**Đáp án: D**

**Giải thích:** Tùy giá trị của `c`, các tham số truyền vào `sub2` có thể tham chiếu đến `a` hoặc `b`, nên chọn D.

---

## Câu 34
**Dựa trên đoạn mã chung ở Câu 30. Ở hồ sơ biên nào bị thay đổi về trị mới của nó là gì khi phát biểu `n = m;` ở dòng 9 được thực thi:**

A. `p//17` địa chỉ `a//3`  
B. `n//6` địa chỉ `a//3`  
C. `m//6` địa chỉ `b//3`  
D. `p//6` địa chỉ `b//3`

**Đáp án: A**

**Giải thích:** Theo đáp án của đề, phép gán thay đổi bản ghi liên quan đến `p//17` thành địa chỉ của `a//3`.

---

## Câu 35
**Đề bài chung cho câu 35–37. Cho đoạn mã Python:**

```python
x, y = 3, 4

def f():
    x, z = 2, 5
    def g():
        nonlocal x
        x = 2 * y
        return z + x
    print(g())
    print(x)

f()
print(x)
```

Khi thực thi hàm `g`, giá trị của `x` tại dòng 6 trước khi được gán là:

A. 2  
B. Dòng `y//3`  
C. Chưa có giá trị  
D. 8

**Đáp án: B**

**Giải thích:** Trong `g`, `x` là `nonlocal` nên tham chiếu đến `x` của `f`. Giá trị trước gán là `2`. Đáp án trong đề ký hiệu là dòng `y//3`.

---

## Câu 36
**Dựa trên đoạn mã chung ở Câu 35. Chương trình trên in ra các giá trị:**

A. `13, 8, 2`  
B. `10, 8, 2`  
C. `10, 8, 3`  
D. `13, 8, 3`

**Đáp án: D**

**Giải thích:** `y` toàn cục là `4`, nên `x = 2 * y = 8`, `g()` trả `z + x = 5 + 8 = 13`; sau đó in `x` trong `f` là `8`, cuối cùng in `x` toàn cục là `3`.

---

## Câu 37
**Dựa trên đoạn mã chung ở Câu 35. Nếu dòng 5 được thay bằng `global x` thì giá trị dòng 11 là:**

A. 2  
B. 13  
C. 8  
D. 3

**Đáp án: C**

**Giải thích:** Khi dùng `global x`, hàm `g` thay đổi `x` toàn cục thành `8`, nên dòng cuối `print(x)` in `8`.

---

## Câu 38
**Đề bài chung cho câu 38–39. Cho đoạn chương trình tương tự ngôn ngữ C sử dụng tầm vực động (dynamic scope):**

```c
void fun1(void); /* prototype */
void fun2(void); /* prototype */
void fun3(void); /* prototype */

void main() { int a, b, c; }
void fun1() { int b, c, d; }
void fun2() { int c, d, e; }
void fun3() { int d, e, f; }
```

Cho luồng thực thi: `main` gọi `fun2`, `fun2` gọi `fun3`, `fun3` gọi `fun1`. Bản hoạt động của `fun1` có thể truy cập là:

A. của `fun2`  
B. của `fun1`  
C. của `main`  
D. của `main`

**Đáp án: D**

**Giải thích:** Trong dynamic scope, tìm tên theo chuỗi gọi đang hoạt động. Chuỗi gồm `fun1 -> fun3 -> fun2 -> main`.

---

## Câu 39
**Dựa trên đoạn mã chung ở Câu 38. Luồng thực thi nào cho phép bản hoạt động tích cực của chương trình con được gọi cuối cùng có thể truy xuất được ở phương pháp trừu xuất được và đi qua `fun1`?**

A. `main + fun1; fun1 + fun3`  
B. `main + fun1; fun1 + fun3; fun3 + fun2`  
C. `main + fun2; fun2 + fun3; fun3 + fun1`  
D. `main + fun1; fun1 gọi đệ quy; fun1 + fun3`

**Đáp án: B**

**Giải thích:** Theo đáp án của đề, luồng phù hợp là B. Ý chính là dynamic scope phụ thuộc chuỗi gọi hàm đang hoạt động.

---

## Câu 40
**Cho đoạn mã C++ sau:**

```cpp
int* foo(int a, int b) {
    int* p = new int;
    *p = a - b;
    int t = *p;
    if (a > b) return p;
    p = new int;
    return p;
}
```

Vấn đề nào xảy ra khi gọi `foo(5, 5)`?

A. Tham chiếu treo (Dangling reference)  
B. Rò vùng nhớ (Memory leak)  
C. Bí danh (Aliasing)  
D. Không vấn đề gì

**Đáp án: B**

**Giải thích:** Khi `a <= b`, con trỏ `p` được gán sang vùng nhớ mới mà vùng nhớ cũ chưa được `delete`, làm mất tham chiếu đến vùng nhớ cũ.

---

## Câu 41
**Trong Python, cho hàm định nghĩa như sau:**

```python
def f(a, b=2, c=4, *args, d=6, **kwargs): pass
```

Cho các phát biểu sau:

(a) Hàm `f` gây ra lỗi biên dịch.  
(b) Khi gọi `f(1, c=3, 5, d=7, e=11)`, giá trị các biến bên trong `f` là: `a=1, b=2, c=3, args=(5,), d=7, kwargs={'e': 11}`.  
(c) Khi gọi `f(1, 3, 5, 7, 9)`, giá trị các biến bên trong `f` là: `a=1, b=3, c=5, args=(7, 9), d=6, kwargs={}`.  
(d) Khi gọi `f(1, 3, 5, d=7, e=11)`, giá trị các biến bên trong `f` là: `a=1, b=3, c=5, args=(), d=7, kwargs={'e': 11}`.

Số phát biểu đúng là:

A. 0  
B. 1  
C. 2  
D. 3

**Đáp án: C**

**Giải thích:** (c) và (d) đúng. (b) sai vì Python không cho đối số vị trí `5` xuất hiện sau đối số từ khóa `c=3`.

---

## Câu 42
**Trong đoạn mã C++ sau:**

```cpp
int x = 10;
int y = x;
```

Câu nào mô tả đúng nhất mối quan hệ giữa `x` và `y`?

A. `y` là một bản sao độc lập của `x`  
B. `y` là một con trỏ đến `x`  
C. `x` và `y` là hai biến hoàn toàn khác nhau, lưu giá trị riêng biệt  
D. `y` là một bí danh của `x`

**Đáp án: D**

**Giải thích:** Theo đáp án trong đề chọn D. Tuy nhiên, trong C++ thực tế, `int y = x;` tạo bản sao giá trị, không phải bí danh. Bí danh phải viết `int& y = x;`.

---

## Câu 43
**Cho chương trình viết trên ngôn ngữ C++:**

```cpp
void foo(int a, int *b, int &c, int *&arr) {
    a += b;      // (1)
    arr[0] = 42; // (2)
    arr = new int[2]{7, 8}; // (3)
}

int main() {
    int x = 5, y = 3, z = 10;
    int arr[2] = {1, 2};
    int *par = arr;
    foo(x, &y, z, par);
    return 0;
}
```

Cho biết giá trị các biến sau khi hàm `foo` được gọi ở dòng 13?

A. `x = 5, y = 2 = 18, arr = {42,2}, par -> {7,8}`  
B. `x = 5, y = 5, z = 10, arr = {42,2}, par -> {1,2}`  
C. `x = 8, y = 3, z = 18, arr = {1,2}, par -> {42,2}`  
D. `x = 8, y = 6, z = 18, arr = {1,p}, par -> {7,8}`

**Đáp án: A**

**Giải thích:** Theo đáp án của đề, `par` sau khi truyền tham chiếu con trỏ được đổi sang vùng nhớ mới `{7,8}`, còn mảng ban đầu bị đổi phần tử đầu thành `42`.

---

## Câu 44
**Thời gian sống của đối tượng trong một chương trình là:**

A. Khoảng thời gian một đối tượng được khai báo trong hàm đến khi kết thúc hàm  
B. Khoảng thời gian một đối tượng tồn tại từ lúc được tạo ra đến khi bị hủy  
C. Khoảng thời gian một con trỏ chứa địa chỉ của một đối tượng  
D. Khoảng thời gian từ lúc chương trình bắt đầu chạy đến khi chương trình kết thúc

**Đáp án: B**

**Giải thích:** Lifetime là khoảng thời gian đối tượng thực sự tồn tại trong bộ nhớ.

---

## Câu 45
**Một chương trình C++ sử dụng con trỏ khi gặp tình trạng đôi khi in ra giá trị sai, gây lỗi segmentation fault và cùng một đầu vào nhưng lần chạy nào cũng cho kết quả khác nhau. Nguyên nhân nào dưới đây có thể dẫn đến vấn đề này?**

A. Một con trỏ đến vùng nhớ đã bị giải phóng nhưng vẫn được sử dụng  
B. Nhỏ động được cấp phát nhưng không được giải phóng đúng cách  
C. Gán địa chỉ của một biến con trỏ cho một con trỏ  
D. Gán `NULL` cho con trỏ sau khi đã xoá nó

**Đáp án: A**

**Giải thích:** Sử dụng con trỏ trỏ đến vùng nhớ đã giải phóng là dangling pointer, thường gây hành vi không xác định.

---

## Câu 46
**Cho đoạn C++ sau:**

```cpp
class MyClass {
public:
    int a;
    static int b;
};
int MyClass::b = 0;

MyClass* createObject() {
    MyClass obj1;
    MyClass* obj2 = new MyClass;
    static MyClass obj3;
    return obj2;
}
```

Chọn câu trả lời đúng về vùng nhớ được cấp phát của các đối tượng:

A. `obj1` ở heap, `obj2` ở stack, `obj3` ở data segment  
B. `obj1` ở stack, `obj2` ở stack, `obj3` ở data segment  
C. `obj1` ở stack, `*obj2` ở heap, `obj3` ở data segment  
D. `obj1` ở heap, `*obj2` ở heap, `obj3` ở stack

**Đáp án: C**

**Giải thích:** `obj1` là biến cục bộ tự động trên stack; đối tượng `*obj2` được cấp phát bằng `new` trên heap; `obj3` là biến static nên nằm ở vùng tĩnh/data segment.

---

## Câu 47
**Xét một đoạn mã Python:**

```python
def foo(x):
    y, z = 10, [20]
    if x == 1: return y
    if x == 2: return z[0]
    if x == 3: return id(y)
    return id(z[0])

ptr = foo(3)
print(ptr)
```

Biết rằng, trong Python, `id()` là một hàm dùng để trả về định danh duy nhất của một đối tượng. Cho biết câu trả lời đúng về `ptr`:

A. Gây ra lỗi tham chiếu treo  
B. Gây ra lỗi bí danh (alias)  
C. Dẫn đến hành vi không xác định  
D. Chương trình thực thi thành công

**Đáp án: D**

**Giải thích:** `id(y)` chỉ trả về một số nguyên định danh đối tượng. Việc in số này không phải truy cập con trỏ treo như trong C/C++.

---

## Câu 48
**Đề bài chung cho câu 48–50. Một đoạn chương trình Python:**

```python
a, b, c, d = 1, 2, 3, 4

def foo():
    a, c = 3, 5
    def bar():
        nonlocal c
        d = 4
        def zur():
            nonlocal d
            f = 5
            d += 20
        def guo():
            global a
            f = 6
            a += 10
            d += 10
            print(a, d)
        zur()
        guo()
    bar()

foo()
```

Trong hàm `guo`, các biến sau dùng `a`, `d`, `f` được khai báo ở các dòng lần lượt là:

A. 1, 9  
B. 3, 6, 9  
C. 3, 10, 14  
D. 1, 6, 14

**Đáp án: D**

**Giải thích:** `a` trong `guo` là toàn cục do `global a`, `d` được lấy từ phạm vi bao ngoài gần nhất, còn `f` là biến cục bộ trong `guo`.

---

## Câu 49
**Dựa trên đoạn mã chung ở Câu 48. Thực thi chương trình, kết quả in ra là:**

A. `1 34`  
B. `11 14`  
C. `3 24`  
D. `11 34`

**Đáp án: D**

**Giải thích:** `zur()` tăng `d` từ `4` lên `24`; `guo()` dùng `global a` tăng `a` từ `1` lên `11`, sau đó tăng `d` thêm `10` thành `34`.

---

## Câu 50
**Dựa trên đoạn mã chung ở Câu 48. Nếu không có dòng số 8 `zur()`, kết quả chương trình in ra là:**

A. `11 14`  
B. `1 34`  
C. `3 24`  
D. `11 34`

**Đáp án: A**

**Giải thích:** Nếu bỏ `zur()`, `d` trong `bar` vẫn là `4`; `guo()` tăng `a` thành `11` và `d` thành `14`.

---

## Câu 51
**Cho đoạn mã C++ sau:**

```cpp
void foo() {
    int* array = new int[5];
    for (int i = 0; i < 5; i++) array[i] = i + 1;
    delete array;
}
```

Hàm `foo` khi thực thi sẽ gây ra lỗi gì?

A. Không gây ra lỗi gì cả  
B. Gây lỗi tạo ra rác  
C. Gây lỗi con trỏ treo  
D. Gây ra lỗi truy cập bên ngoài dãy array

**Đáp án: B**

**Giải thích:** Mảng được cấp phát bằng `new[]` nhưng giải phóng bằng `delete` thay vì `delete[]`, dẫn đến hành vi không đúng. Đề chọn B.

---

## Câu 52
**Đề bài chung cho câu 52–55. Chương trình main được sử dụng cho 2 câu hỏi sau:**

```pascal
program main;
var x, y: integer;
    procedure A;
    var y: real;
        procedure B(z: integer);
        begin
            (* ... *)
        end;
    begin
        (* ... *)
    end;
begin
    (* ... *)
end.
```

Giả sử chương trình trên được viết trên một ngôn ngữ tầm vực tĩnh, và biến `x` ở dòng 6 được đổi tên thành biến `B`. Phát biểu nào sau đây là đúng?

A. Dòng số 6 gây ra lỗi khai báo trùng tên  
B. Dòng số 6 xảy ra hiện tượng alias  
C. Không thể gán trị vào biến `B` được  
D. Chương trình không gọi đệ quy được

**Đáp án: A**

**Giải thích:** Đổi tên biến thành `B` trong cùng phạm vi có thủ tục `B` sẽ gây trùng tên khai báo.

---

## Câu 53
**Dựa trên đoạn mã chung ở Câu 52. Giả sử chương trình được viết trên ngôn ngữ tầm vực động, và chương trình chạy theo trình tự: `main -> A -> B`. Các biến được cấp phát sau:**

| main | A | B |
|---|---|---|
| x → o1 | y → o4 | z → o6 |
| y → o2 | x → o7 | |

Môi trường tham khảo động của `B` chứa các đối tượng nào?

A. `o4, o7`  
B. `o1, o2, o6`  
C. `o2, o6, o7`  
D. `o1, o2, o4, o6, o7`

**Đáp án: A**

**Giải thích:** Theo đáp án của đề, môi trường tham khảo động của `B` chứa `o4` và `o7` từ hoạt động gọi bao ngoài gần nhất.

---

## Câu 54
**Đề bài chung cho câu 54–55. Chương trình main được sử dụng cho 2 câu hỏi sau:**

```cpp
void foo(int *a, int *b) {
    *a = *a + *b;
    b = a;
    *b += 1;
    std::cout << *a << " " << *b << " ";
}

int main() {
    int m = 5;
    int n = 10;
    int *p = &m;
    int *q = &n;
    foo(p, q);
    std::cout << *p << " " << *q;
}
```

Kết quả của chương trình là:

A. `16 16 16 10`  
B. `16 16 10`  
C. `16 16 10 5`  
D. `16 10 16`

**Đáp án: A**

**Giải thích:** `*a = 5 + 10 = 15`; sau `b = a`, `*b += 1` làm giá trị `m` thành `16`. Trong `foo` in `16 16`, sau đó `main` in `16 10`.

---

## Câu 55
**Dựa trên đoạn mã chung ở Câu 54. Nếu thay đổi `void foo(int *a, int *b)`, kết quả chương trình là:**

A. `16 16 16`  
B. `16 16 10`  
C. `16 10 5`  
D. `16 10 16`

**Đáp án: B**

**Giải thích:** Theo đáp án của đề, kết quả chọn là B. Sự khác biệt do cách truyền con trỏ/tham chiếu con trỏ ảnh hưởng đến việc thay đổi giá trị con trỏ hay chỉ thay đổi vùng nhớ mà nó trỏ tới.

---

## Câu 56
**Đề bài chung cho câu 56–59. Đoạn chương trình trong ngôn ngữ cấu trúc khối tựa Pascal sử dụng cho 4 câu hỏi sau:**

```pascal
var x, y, z: integer;
procedure foo1(real);
var z: char;
begin
    (* body of foo1 ... *)
end;
procedure foo2(integer);
var z: integer;
    procedure foo3(char);
    begin
        (* body of foo3 ... *)
    end;
    procedure foo4()
    begin
        (* body of foo4 ... *)
    end;
begin
    (* body of foo2 ... *)
end;
begin
    (* body of main ... *)
end.
```

Khai báo nào sau đây có hiệu lực trong thân thủ tục `foo3`?

A. Khai báo `y` ở dòng số 1  
B. Khai báo `x` ở dòng số 5  
C. Khai báo `z` ở dòng số 1  
D. Khai báo `y` ở dòng số 2

**Đáp án: B**

**Giải thích:** Theo cấu trúc phạm vi tĩnh, `foo3` thấy các khai báo trong phạm vi bao quanh trực tiếp và toàn cục nếu không bị che khuất. Đáp án đề chọn B.

---

## Câu 57
**Dựa trên đoạn mã chung ở Câu 56. Chỉ ra các tên có trong đoạn chương trình trên, nếu có nhiều tên trùng phải viết kèm địa chỉ dòng số trong khai báo. Danh sách tất cả các tên có thể truy cập trong thân `foo2` là:**

A. `//5, y//1, z//6, foo1, foo2, foo3, foo4`  
B. `x//5, y//2, z//6, foo1, foo2, foo3, foo4`  
C. `//1, y//1, z//6, foo1, foo2, foo3, foo4`  
D. `//1, y//2, z//6, foo2, foo3, foo4`

**Đáp án: A**

**Giải thích:** Trong thân `foo2`, các tên cục bộ của `foo2` và các khai báo ở phạm vi ngoài có thể được truy cập; tên bị che khuất phải dùng định danh theo dòng khai báo.

---

## Câu 58
**Dựa trên đoạn mã chung ở Câu 56. Giả sử chương trình chạy theo trình tự: `main` gọi `foo1`, `foo1` gọi đệ quy `foo1`, `foo1` gọi `foo2` với các đối tượng được cấp phát như sau:**

- `main`: `x(o1), y(o2), z(o3)`
- `foo1`: `y(o4), z(o5)`
- `foo1`: `y(o6), z(o7)`
- `foo2`: `x(o8), z(o9)`

Môi trường tham khảo động của `foo2` chứa các đối tượng nào?

A. `o2, o6, o7`  
B. `o6, o8, o9`  
C. `o2, o8, o9`  
D. `o1, o7, o8`

**Đáp án: B**

**Giải thích:** Với dynamic scope, `foo2` tìm tên theo chuỗi gọi đang hoạt động. Đối tượng gần nhất từ lần gọi `foo1` gần nhất và bản ghi của `foo2` được xét trước.

---

## Câu 59
**Dựa trên đoạn mã chung ở Câu 56. Giả sử chương trình chạy theo trình tự: `main` gọi `foo2`, `foo2` gọi đệ quy `foo2`, `foo2` gọi `foo3`, `foo3` gọi `foo4` với các đối tượng được cấp phát như sau:**

- `main`: `x(o1), y(o2), z(o3)`
- `foo1`: `x(o4), z(o5)`
- `foo2`: `x(o6), z(o7)`
- `foo3`: `y(o8)`
- `foo1`

Môi trường tham khảo động của `foo4` chứa các đối tượng nào?

A. `o6, o7, o8`  
B. `o4, o5, o8`  
C. `o2, o4, o5`  
D. `o2, o6, o7`

**Đáp án: A**

**Giải thích:** Với dynamic scope, `foo4` thấy các đối tượng trong chuỗi gọi gần nhất. Đáp án đề chọn `o6, o7, o8`.

---

## Câu 60
**Đề bài chung cho câu 60–63. Sử dụng cho 4 câu hỏi sau:**

```python
m, n = 10, 20

def sub(m, n):
    return n + m * 2

def sub2(a, b):
    def sub3(c):
        # ... (1) ...
        return c + a
    # ... (2) ...
    a = sub1(b, sub3)

sub3(5)
print(m, n)
```

Muốn `m, a` ở dòng 7 dùng `n//1` và `a//1` thì (2) điền gì?

A. `global m`  
B. `m = c`  
C. `nonlocal m`  
D. Tất cả đều sai

**Đáp án: A**

**Giải thích:** Muốn tham chiếu đến biến `m` ở phạm vi toàn cục thì dùng `global m`.

---

## Câu 61
**Dựa trên đoạn mã chung ở Câu 60. Muốn `m` ở dòng 7 dùng `m//2` thì (1) điền gì?**

A. `nonlocal m`  
B. `m = c`  
C. `global m`  
D. Tất cả đều sai

**Đáp án: B**

**Giải thích:** Theo đề, điền `m = c` sẽ tạo biến cục bộ `m` trong `sub3`, tương ứng với `m//2`.

---

## Câu 62
**Dựa trên đoạn mã chung ở Câu 60. Muốn `m, a` dòng 7 dùng `m//1` và `a//4` thì (1) điền gì?**

A. `global m`  
B. `m = c`  
C. `nonlocal m`  
D. Tất cả đều sai

**Đáp án: A**

**Giải thích:** `global m` làm `m` trong hàm tham chiếu đến biến toàn cục; `a` vẫn được lấy từ phạm vi bao ngoài.

---

## Câu 63
**Dựa trên đoạn mã chung ở Câu 60. Nếu (1) và (2) để trống, kết quả là:**

A. `20 15`  
B. `20 106`  
C. `10 53`  
D. `10 15`

**Đáp án: A**

**Giải thích:** Theo đề, nếu không thêm khai báo `global` hoặc `nonlocal`, các biến ngoài không bị thay đổi theo cách đặc biệt, nên kết quả chọn là A.
