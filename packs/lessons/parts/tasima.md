# move ne yapar?
> Fikir | move | move ne yapar? | lvalue ve rvalue | Taşındıktan sonra | int | const

Bir milyon harflik metni kopyalamak bir milyon harfi yeniden yazmaktır. Eskisi zaten atılacaksa bu boşuna iştir. Taşıma, içeriği yeniden yazmak yerine belleğin sahipliğini devreder: üç beş sayı el değiştirir, o kadar.

```cpp
std::string a = "uzun bir metin olsun ki yer ayrilsin";
std::string b = std::move(a);
std::cout << b.size() << " " << a.size();
```

```cikti
36 0
```

`std::move` adına rağmen hiçbir şey taşımaz. Yalnızca "bu nesneye artık ihtiyacım yok, içini alabilirsin" diye işaretler. Taşımayı yapan, karşı tarafın kurucusu ya da atamasıdır.

## lvalue, rvalue

Adı olan ve sonra da kullanabileceğin şeye lvalue, birazdan yok olacak geçici değere rvalue denir. `a` lvalue, `a + "x"` ya da `f()` sonucu rvalue. Geçiciler kendiliğinden taşınır, adı olanlar için `move` ile izin vermen gerekir.

## Taşındıktan sonra

Nesne hâlâ geçerlidir ama içinde ne olduğuna güvenme. Yeni değer atayabilir ya da ölmesine bırakabilirsin. Taşıdığın değişkeni okumak hatadır.

## İşe yaramadığı yerler

- `int`, `double` gibi küçük türlerde taşımak kopyalamakla aynıdır, eski değer yerinde kalır
- `const` nesne taşınamaz, içi boşaltılamaz. `move` yazsan da sessizce kopyalanır

# Taşıma kurucusu ve noexcept
> Kurucu seçimi | Taşıma kurucusu | Aşırı yükleme | Üye | noexcept | swap

`T&&` geçici ya da `move` edilmiş değerlere bağlanan referanstır. Aynı fonksiyonun iki hâli olabilir: `const T&` kopyalar, `T&&` içini alır. Hangisinin çalışacağını verdiğin değer belirler.

```cpp
#include <iostream>
#include <utility>

class Tampon {
    int* d;
    int n;

public:
    Tampon(int n) : d(new int[n]()), n(n) {}
    Tampon(const Tampon& o) : d(new int[o.n]), n(o.n) {
        for (int i = 0; i < n; ++i) d[i] = o.d[i];
        std::cout << "kopya ";
    }
    Tampon(Tampon&& o) noexcept : d(o.d), n(o.n) {
        o.d = nullptr;
        o.n = 0;
        std::cout << "tasima ";
    }
    ~Tampon() { delete[] d; }
    int boy() const { return n; }
};

int main() {
    Tampon a(5);
    Tampon b = a;
    Tampon c = std::move(a);
    std::cout << a.boy() << c.boy();
}
```

```cikti
kopya tasima 05
```

`o.d = nullptr;` satırı şart. Unutulursa iki nesne aynı belleği gösterir ve ikisi de siler.

## Üyeleri taşımak

Üye `string` ya da `vector` ise başlatma listesinde `ad(std::move(o.ad))` yazarsın. `&&` ile gelen parametrenin bir adı vardır, o yüzden içeride lvalue sayılır ve `move` yazmazsan kopyalanır.

## noexcept

`vector` büyürken elemanları yeni yere taşır, ama ancak taşıma kurucusu `noexcept` ise. Değilse yarıda hata çıkma ihtimaline karşı kopyalar. Küçük bir kelime, büyük fark.

Üyelerin hepsi kendini yönetiyorsa hiçbirini yazma, derleyicinin ürettiği doğru ve hızlıdır. `std::swap` da üç taşımayla çalışır.

# Dönüş değeri ve push_back
> Dönüş değeri | push_back | Parametreden taşımak

Fonksiyondan büyük bir nesne döndürmek pahalı mı? Çoğu zaman hayır. Derleyici nesneyi doğrudan çağıranın yerinde kurar, olmazsa kendiliğinden taşır:

```cpp
#include <iostream>
#include <vector>

std::vector<int> kareler(int n) {
    std::vector<int> v;
    for (int i = 1; i <= n; ++i) v.push_back(i * i);
    return v;
}

int main() {
    std::vector<int> r = kareler(4);
    std::cout << r.size() << r.back();
}
```

```cikti
416
```

`return std::move(v);` yazma. Yerel değişken zaten taşınmaya adaydır, `move` eklemek derleyicinin en iyi yöntemini kapatır ve işi yavaşlatır.

## push_back

İki hâli vardır. `v.push_back(s)` kopyalar, `v.push_back(std::move(s))` `s`’nin içini alır:

```cpp
std::vector<std::string> v;
std::string s = "yeterince uzun bir satir daha yazdik";
v.push_back(s);
v.push_back(std::move(s));
std::cout << (v[0] == v[1]) << s.size();
```

```cikti
10
```

Satırı bir daha kullanmayacaksan ikincisi daha hızlıdır. Döngüde okuduğun satırı listeye eklerken tipik kullanım budur.

## Saklayacağın parametre

Değeri saklayacak kurucularda parametreyi değerle alıp taşımak sade bir yoldur: `Kisi(std::string a) : ad(std::move(a)) {}`. Geçici verildiyse hiç kopya olmaz, değişken verildiyse tek kopya olur.

Küçük nesnelerde bunların hiçbirini düşünme. Önce doğru yaz, ölçünce yavaş çıkan yeri taşımayla düzelt.
