# Adres ve değer
> Adres | Adres ve değer | Değere ulaşma | Yazım | Kullanım | Boyut | Yön değiştirme

Bellek numaralı kutulardan oluşur. Her değişkenin durduğu yerin bir numarası vardır, buna adres denir. İşaretçi (pointer), içinde sayı değil adres tutan değişkendir.

```cpp
int x = 5;
int* p = &x;
*p = 8;
std::cout << x << " " << *p << " " << (p == &x);
```

```cikti
8 8 1
```

- `&x` "x’in adresi"
- `int* p` "int’in adresini tutan p"
- `*p` "p’nin gösterdiği kutu"

`*` iki yerde iki iş yapıyor: tanımda türün parçası, sonra kullanırken "git oraya bak" emri.

## p mi, *p mi?

`p = &y;` işaretçinin yönünü değiştirir, artık `y`’yi gösterir. `*p = 3;` yönü değiştirmez, gösterilen kutuya 3 yazar. Referanstan farkı burada: referans bir kez bağlanır, işaretçi istediğin kadar yön değiştirir.

```cpp
int a = 1, b = 2;
int* p = &a;
*p = 10;
p = &b;
*p = 20;
std::cout << a << " " << b;
```

```cikti
10 20
```

Kutular ve oklar çizerek izle. `p` bir ok, `*p` okun ucundaki kutu.

`int* a, b;` yazınca yalnızca `a` işaretçidir, `b` düz int olur. Her tanımı ayrı satıra yazmak karışıklığı önler. 64 bit bilgisayarda bütün işaretçiler 8 bayttır, neyi gösterdikleri fark etmez.

# nullptr ve const
> nullptr | const | Hata bulma

Hiçbir yeri göstermeyen işaretçiye `nullptr` verilir. "Henüz yok" ya da "bulunamadı" demektir.

```cpp
int* p = nullptr;
if (p != nullptr) std::cout << *p;
else std::cout << "bos";
```

```cikti
bos
```

`nullptr`’a `*` ile ulaşmak programı çökertir (segmentation fault). O yüzden önce kontrol, sonra kullanım. `if (p)` kısa yazımı da `p != nullptr` demektir. Birleşik koşulda sıra önemli: `p != nullptr && *p > 0`. Kısa devre sayesinde `p` boşsa `*p`’ye hiç bakılmaz.

## Başlangıçsız işaretçi

`int* p;` yazıp bırakırsan içinde rastgele bir adres vardır. `nullptr`’dan daha kötüdür, çünkü çökmek yerine başka bir verini bozabilir. Tanımlarken ya bir adres ya `nullptr` ver.

## const nerede?

- `const int* p`: gösterilen değer bu işaretçi üzerinden değiştirilemez, `p` başka yere bakabilir.
- `int* const p`: `p` hep aynı yeri gösterir, değer değişebilir.

Sağdan sola oku: "p, const olan bir int’e işaretçidir". Yalnızca okuyacak fonksiyonlara `const int*` ver.

## Çöken program

Sıra ile sor: işaretçi boş olabilir mi, gösterdiği değişken hâlâ yaşıyor mu, dizinin dışına mı çıktı? İşaretçi hatalarının neredeyse hepsi bu üçünden biridir.

# Fonksiyonlarda işaretçi
> Parametre | Fonksiyon | Referans | Arama

Fonksiyona bir değişkenin adresini verirsen fonksiyon o değişkeni değiştirebilir. Referanstan önceki dil olan C’de bunun tek yolu buydu, hâlâ çok kodda göreceksin.

```cpp
#include <iostream>

void sifirla(int* p) {
    if (p == nullptr) return;
    *p = 0;
}

int main() {
    int x = 7;
    sifirla(&x);
    sifirla(nullptr);
    std::cout << x;
}
```

```cikti
0
```

Çağırırken `&x` yazmak zorundasın, bu sayede çağrıya bakan kişi `x`’in değişebileceğini görür.

## Referans mı, işaretçi mi?

- Değer kesin var ve değişmeyecek bir bağ kuruyorsan: referans. Yazımı temiz, boş olamaz.
- "Olmayabilir" diyorsan ya da sonradan başka yeri gösterecekse: işaretçi.

## Bulamayan arama

İşaretçi döndüren fonksiyon hem bulduğunu verir hem de "yok" diyebilir:

```cpp
#include <iostream>

int* bul(int* d, int n, int x) {
    for (int i = 0; i < n; ++i)
        if (d[i] == x) return &d[i];
    return nullptr;
}

int main() {
    int d[] = {4, 9, 2};
    int* p = bul(d, 3, 9);
    if (p) *p = 90;
    std::cout << d[1] << " " << (bul(d, 3, 5) == nullptr);
}
```

```cikti
90 1
```

Yerel bir değişkenin adresini döndürme. Fonksiyon bitince o kutu yok olur, elinde ölü bir adres kalır.

# İşaretçi ve dizi
> Aritmetik | Diziler | Dizi parçası | Sınır | Diziyi gez

C dizisinin adı çoğu yerde ilk elemanının adresine dönüşür. İşaretçiye 1 eklemek de bir bayt değil, bir eleman ileri gitmek demektir.

```cpp
int d[] = {10, 20, 30, 40};
int* p = d;
std::cout << *p << " " << *(p + 2) << " " << p[1];
p += 3;
std::cout << " " << *p << " " << p - d;
```

```cikti
10 30 20 40 3
```

`p[1]` ile `*(p + 1)` tamamen aynı şeydir. İki işaretçinin farkı aralarında kaç eleman olduğunu verir.

## Baş ve son ile gezmek

Diziyi anlatmanın yaygın yolu iki işaretçidir: ilk eleman ve son elemanın bir ötesi.

```cpp
#include <iostream>

int topla(const int* b, const int* s) {
    int t = 0;
    for (; b != s; ++b) t += *b;
    return t;
}

int main() {
    int d[] = {1, 2, 3, 4, 5};
    std::cout << topla(d, d + 5) << " " << topla(d + 1, d + 4);
}
```

```cikti
15 9
```

`s` okunmaz, yalnızca "burada dur" der. Dizinin bir parçasını vermek de bedavaya gelir, `d + 1` ile `d + 4` arası 2, 3, 4’tür. STL algoritmalarının `begin` ve `end` istemesinin sebebi bu düşüncedir.

Fonksiyona verilen dizi boyunu taşımaz. İçeride `sizeof` ile eleman sayısı bulunamaz, ya boyu ya da son adresi ayrıca verirsin. Sınırın dışındaki adrese bakmak tanımsızdır.

# Yapı işaretçisi ve bağlı liste
> İşaretçi ve struct | Yapılar | Bağlı liste

Bir struct’ı gösteren işaretçiden üyeye `->` ile ulaşılır. `p->deger`, `(*p).deger`’in kısa yazımıdır.

Bağlı liste bu işaretle yaşar. Her düğüm bir değer ve sıradaki düğümün adresini tutar, sonuncusunun `sonraki`’si `nullptr`’dır.

```cpp
#include <iostream>

struct Dugum {
    int deger;
    Dugum* sonraki;
};

int main() {
    Dugum c{30, nullptr}, b{20, &c}, a{10, &b};
    for (Dugum* p = &a; p != nullptr; p = p->sonraki) std::cout << p->deger << " ";
}
```

```cikti
10 20 30
```

`p = p->sonraki` bir sonraki düğüme geçer. Döngü koşulu `p->sonraki != nullptr` olsaydı son düğüm atlanırdı, boş listede de program çökerdi.

## Bağ değiştirmek

Düğüm silmek için onu atlatırsın: `onceki->sonraki = silinecek->sonraki;`. Ortaya eklemede sıra önemli: önce yeni düğümü ileriye bağla, sonra öncekini yeniye. Ters yaparsan listenin gerisini kaybedersin.

## Listeyi ters çevirmek

Üç işaretçiyle yürünür: önceki, şimdiki, sıradaki. Her adımda sıradakini sakla, oku geriye çevir, bir ilerle.

```cpp
#include <iostream>

struct Dugum { int deger; Dugum* sonraki; };

Dugum* ters(Dugum* bas) {
    Dugum* onceki = nullptr;
    while (bas) {
        Dugum* siradaki = bas->sonraki;
        bas->sonraki = onceki;
        onceki = bas;
        bas = siradaki;
    }
    return onceki;
}

int main() {
    Dugum c{3, nullptr}, b{2, &c}, a{1, &b};
    for (Dugum* p = ters(&a); p; p = p->sonraki) std::cout << p->deger;
}
```

```cikti
321
```

Bağlı liste sorularını kâğıtsız çözmeye çalışma. Üç kutu ve oklar çiz, her satırdan sonra okları güncelle. Boş liste ve tek düğümlü liste, denemen gereken ilk iki durumdur.
