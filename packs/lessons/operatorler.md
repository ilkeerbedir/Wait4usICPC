Matematikten bildiğin `+ - *` aynen çalışır, çarpma toplamadan önce yapılır, parantez sırayı değiştirir. Yeni olan iki işlem var: tam sayı bölmesi ve kalan.

## / ve %

- `17 / 5` sonucu 3. Küsurat atılır.
- `17 % 5` sonucu 2. Bölmeden kalan.

```cpp
int n = 1234;
std::cout << n % 10 << " ";   // son rakam: 4
std::cout << n / 10;          // son rakam atılmış hali: 123
```

Kalan, döngüsel her şeyde işe yarar: çift mi (`n % 2 == 0`), saat kaç olur (`(s + k) % 24`), son rakam ne.

## Yukarı yuvarlama

10 kişi, 4 kişilik araç: `10 / 4` 2 verir ama 3 araç lazım. Kalıp şu:

```cpp
int n = 10, k = 4;
std::cout << (n + k - 1) / k;
```

## Kısa yazımlar

`x += 3`, `x = x + 3` demektir. `++x` bir artırır. `x++` da artırır ama ifadenin değeri eski değerdir. Kafan karışmasın istiyorsan ikisini de tek başına bir satırda kullan.

## Karşılaştırma ve mantık

`== != < <= > >=` sonuç olarak doğru ya da yanlış verir. `&&` ikisi de, `||` en az biri, `!` değil.

```cpp
int yas = 20;
bool genc = 13 <= yas && yas <= 19;
std::cout << genc;
```

`13 <= yas <= 19` yazma. Derlenir ama matematikteki anlamı taşımaz.
