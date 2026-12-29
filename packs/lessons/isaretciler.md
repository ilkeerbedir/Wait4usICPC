Her değişken bellekte numaralı bir yerde durur. Bu numaraya adres denir. İşaretçi (pointer), içinde adres tutan değişkendir.

```cpp
int puan = 5;
int* p = &puan;
*p = 9;
std::cout << puan;
```

- `&puan`: puan’ın adresi.
- `int* p`: "p, bir `int`’in adresini tutar".
- `*p`: o adresteki kutunun kendisi. Okunur da yazılır da.

Yukarıdaki kod 9 yazar, çünkü `*p` ile `puan` aynı kutudur.

## Boş işaretçi

Şu an bir yeri göstermiyorsa `nullptr` verilir. Boş işaretçinin gösterdiği yer okunmaz, program çöker. Önce sorulur:

```cpp
int* p = nullptr;
if (p != nullptr) std::cout << *p;
```

## Referanstan farkı

Referans doğarken bir değişkene bağlanır ve hep ona bağlı kalır. İşaretçi boş olabilir ve sonradan başka bir yeri gösterebilir. "Her zaman var" dediğin yerde referans, "olmayabilir" dediğin yerde işaretçi kullan.

## Ok işareti

İşaretçi bir yapıyı gösteriyorsa üyelerine `->` ile ulaşılır. `p->deger`, `(*p).deger` yazmanın kısa yoludur.

## Bağlı liste

Her düğüm bir değer ve sonraki düğümün adresini tutar. LeetCode’daki liste ve ağaç sorularının hepsi bu yapıyla gelir:

```cpp
struct Dugum {
    int deger;
    Dugum* sonraki;
};
```

Listeyi gezmenin tek kalıbı var: baştan başla, boşa gelene kadar ilerle.

```cpp
Dugum b = {2, nullptr};
Dugum a = {1, &b};
for (Dugum* d = &a; d != nullptr; d = d->sonraki) {
    std::cout << d->deger << " ";
}
```

Takıldığında kâğıda kutuları çiz, okları göster. İşaretçi soruları kafada değil, kâğıtta çözülür.
