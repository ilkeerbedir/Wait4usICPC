Yüz sayı için yüz değişken açılmaz. `std::vector` yan yana kutulardan oluşan bir dizidir.

```cpp
std::vector<int> v = {4, 7, 1};
std::cout << v[0] << " " << v[2] << " " << v.size();
```

Numaralar (index) 0’dan başlar. Üç elemanlı dizinin geçerli numaraları 0, 1, 2. `v[3]` sınırın dışıdır, ne okuyacağın belli değildir ve programın çökebilir.

## Okumak

```cpp
int n;
std::cin >> n;
std::vector<int> v(n);
for (int i = 0; i < n; ++i) {
    std::cin >> v[i];
}
```

Bu dört satırı yüzlerce kez yazacaksın.

## Gezmek

Numara lazımsa `for (int i = 0; i < n; ++i)`, yalnızca değer lazımsa kısa biçim:

```cpp
int toplam = 0;
for (int x : v) {
    toplam += x;
}
```

## Dört temel kalıp

- **En büyük:** ilk elemanla başla, büyüğünü görünce değiştir.
- **Sayaç:** koşula uyanı gördükçe bir artır.
- **Arama:** cevabı -1 say, bulunca değiştir ve `break`.
- **Sayma dizisi:** değerin kendisini kutu numarası yap.

```cpp
std::vector<int> sayac(101, 0);
for (int x : v) {
    ++sayac[x];
}
```

Son kalıp "hangisi kaç kez geçti" sorularını tek geçişte bitirir. Değerler 0-100 arasındaysa 101 kutu gerekir.

## Tablo

İki boyutlu dizi, dizilerin dizisidir. `t[i][j]` i. satır, j. sütun:

```cpp
std::vector<std::vector<int>> t(3, std::vector<int>(4, 0));
t[1][2] = 5;
```
