`std::cout <<` dışarı yazar, `std::cin >>` içeri okur. Oklar verinin gittiği yönü gösterir.

```cpp
int a, b;
std::cin >> a >> b;
std::cout << a + b;
```

## cin nasıl okur?

`cin >>` boşlukları ve satır sonlarını atlar, sıradaki değeri alır. Sayıların aynı satırda ya da alt alta olması fark etmez. Değerler, yazdığın sırayla değişkenlere dağıtılır.

Metin okurken de boşlukta durur, yani tek kelime alır. Bütün satırı istiyorsan `getline` kullan:

```cpp
std::string satir;
std::getline(std::cin, satir);
```

## Küsurat ayarı

`#include <iomanip>` ile virgülden sonra kaç basamak yazılacağını seçersin:

```cpp
double x = 3.14159;
std::cout << std::fixed << std::setprecision(2) << x;
```

Çıktı `3.14`.

## Yarışma kuralı

Çıktını bir insan değil, bir program okur. "Sonuc:" ya da "Sayi girin:" yazarsan cevap yanlış sayılır. Ne istendiyse yalnızca onu yaz.

Girdi çok büyükse (100 bin satır gibi) programın başına şu satırı koy, okuma belirgin biçimde hızlanır:

```cpp
std::ios::sync_with_stdio(false);
std::cin.tie(nullptr);
```
