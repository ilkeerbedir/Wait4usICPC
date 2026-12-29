Referans, var olan bir değişkene verilen ikinci addır. Yeni kutu açmaz.

```cpp
int a = 5;
int& r = a;
r = 9;
std::cout << a;
```

Çıktı 9. `int k = a;` ise kopyadır, onu değiştirmek a’yı etkilemez.

## Fonksiyon dışarıyı değiştirsin istiyorsan

```cpp
void takas(int& a, int& b) {
    int gecici = a;
    a = b;
    b = gecici;
}
```

`&` olmasaydı kopyalar takas edilir, dışarıda hiçbir şey değişmezdi.

## Döngüde &

```cpp
std::vector<int> v = {1, 2, 3};
for (int& x : v) {
    x *= 10;
}
```

`&` ile elemanın kendisi değişir. Okurken de aynı: `for (int& x : v) std::cin >> x;`.

## const &

Büyük bir diziyi ya da metni yalnızca okuyacaksan `const std::vector<int>& v` yaz. Kopyalanmaz (hızlı) ve yanlışlıkla değiştirilemez (güvenli). LeetCode’da parametrelerin yanında gördüğün `&` bunun içindir.
