# unique_ptr: tek sahip
> unique_ptr | make_unique | move | reset | get | Karışım

`std::unique_ptr` belleğin tek sahibidir. Kendisi yok olunca gösterdiği nesneyi siler, `delete` yazmazsın.

```cpp
#include <iostream>
#include <memory>

struct Lamba {
    int no;
    Lamba(int n) : no(n) {}
    ~Lamba() { std::cout << "sondu" << no << " "; }
};

int main() {
    auto a = std::make_unique<Lamba>(1);
    {
        auto b = std::make_unique<Lamba>(2);
        std::cout << a->no << b->no << " ";
    }
    std::cout << "bitti ";
}
```

```cikti
12 sondu2 bitti sondu1 
```

Kullanımı normal işaretçi gibidir: `*p`, `p->uye`, `if (p)`. `make_unique<T>(...)` parantezdeki değerleri T’nin kurucusuna verir.

## Kopyalanmaz, taşınır

`auto c = a;` derlenmez, iki sahip olamaz. Sahipliği devretmek için `std::move` kullanılır ve eskisi boşalır:

```cpp
auto a = std::make_unique<int>(5);
auto b = std::move(a);
std::cout << (a == nullptr) << *b;
```

```cikti
15
```

Fonksiyona sahipliği vermek istiyorsan parametre `unique_ptr<T>`, yalnızca kullandıracaksan `T&` ya da `const T&` olsun.

## reset ve get

`p.reset()` nesneyi hemen siler, `p.reset(yeni)` eskisini silip yenisini alır. `p.get()` çıplak adresi verir ama sahiplik `p`’de kalır. O adrese `delete` yapma, iki kez silinir. `p.release()` ise sahipliği bırakır ve silmez, adı benzediği için karıştırılır.

# shared_ptr ve weak_ptr
> shared_ptr | weak_ptr | Döngü | Seçim

Bir nesneyi birden çok yer kullanıyor ve hangisinin en son bırakacağı belli değilse `std::shared_ptr` kullanılır. İçinde bir sayaç tutar, kopyalandıkça artar, kopya öldükçe azalır, 0 olunca nesne silinir.

```cpp
auto a = std::make_shared<int>(7);
{
    auto b = a;
    *b = 8;
    std::cout << a.use_count() << " ";
}
std::cout << a.use_count() << " " << *a;
```

```cikti
2 1 8
```

`b` aynı kutuyu gösteriyor, yeni bir int yok.

## Birbirini tutanlar

A, B’yi, B de A’yı `shared_ptr` ile tutarsa sayaçlar hiç 0 olmaz ve ikisi de silinmez. Çare, yönlerden birini `std::weak_ptr` yapmaktır. O sayacı artırmaz, yalnızca bakar:

```cpp
std::weak_ptr<int> w;
{
    auto p = std::make_shared<int>(3);
    w = p;
    if (auto q = w.lock()) std::cout << *q;
}
std::cout << w.expired();
```

```cikti
31
```

`lock()` nesne hâlâ yaşıyorsa geçici bir `shared_ptr`, yaşamıyorsa boş döndürür. Ağaçta çocuğu `shared_ptr`, ebeveyni `weak_ptr` ile tutmak bilinen kalıptır.

## Hangisi?

- Önce hiç işaretçi gerekmediğini düşün: üye ya da `vector` yetiyor mu?
- Tek sahip varsa `unique_ptr`, çoğu durum budur
- Gerçekten ortaksa `shared_ptr`
- Sahip değilsen, yalnızca bakıyorsan çıplak işaretçi ya da referans

`shared_ptr`’ı kolay geldiği için her yere koyma, sayacın bir bedeli var ve sahiplik belirsizleşir.

# Liste ve ağaçta akıllı işaretçi
> Bağlı liste | Ağaç | Yarışma

Her düğüm bir sonrakinin sahibi olursa listeyi silmek için kod yazmana gerek kalmaz:

```cpp
#include <iostream>
#include <memory>

struct Dugum {
    int x;
    std::unique_ptr<Dugum> sonraki;
};

int main() {
    std::unique_ptr<Dugum> bas;
    for (int i = 3; i >= 1; --i)
        bas = std::make_unique<Dugum>(Dugum{i, std::move(bas)});
    for (Dugum* p = bas.get(); p; p = p->sonraki.get()) std::cout << p->x;
    bas = std::move(bas->sonraki);
    std::cout << " " << bas->x;
}
```

```cikti
123 2
```

Gezerken çıplak işaretçi kullanıldı. `auto p = std::move(bas)` ile gezmeye kalksaydın listeyi yolda silerdin. Gezen sahip değildir, sadece bakar.

`bas = std::move(bas->sonraki);` baştaki düğümü siler: yeni baş alınınca eskisi sahipsiz kalır.

## Çok uzun liste

Baş silinince o bir sonrakini, o da bir sonrakini siler ve her biri iç içe bir çağrıdır. Yüz binlerce düğümde yığın taşabilir. Uzun listelerde baştan döngüyle tek tek kopararak sil.

## Ağaç

Çocuklar `unique_ptr` olunca kök silindiğinde bütün ağaç gider. Fonksiyonlar `const Dugum*` alsın, sahipliği taşımaya gerek yok.

LeetCode’da düğümler çıplak işaretçi olarak verilir, silmek senden beklenmez. Yarışmalarda ağaç genellikle numaralı dizilerle tutulur, akıllı işaretçi gerçek programların aracıdır.
