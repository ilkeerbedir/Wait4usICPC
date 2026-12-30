# struct ile kendi türün
> struct | Üyeler | Tanımlama | Atama | Kopya | Varsayılan üye | Varsayılan değer | İç içe struct | İç içe yapı | Dizi üyesi | Hata bulma

Bir öğrencinin adı, numarası ve notu birlikte anlamlıdır. Üç ayrı değişken yerine bunları tek türde toplarsın:

```cpp
#include <iostream>
#include <string>

struct Ogrenci {
    std::string ad;
    int no = 0;
    double not_ = 0;
};

int main() {
    Ogrenci a{"Ece", 12, 85.5};
    Ogrenci b = a;
    b.ad = "Can";
    std::cout << a.ad << " " << b.ad << " " << b.no;
}
```

```cikti
Ece Can 12
```

`struct` bloğu yeni bir tür tanımlar, henüz ortada öğrenci yoktur. `Ogrenci a{...}` bir tane üretir, süslü parantezdeki değerler üyelere yazıldıkları sırayla gider. Üyeye nokta ile ulaşılır.

`b = a` bütün üyeleri kopyalar. Sonra `b`’yi değiştirmek `a`’ya dokunmaz.

## Sık unutulanlar

- Kapanan parantezden sonraki noktalı virgül. Unutunca hata bir alttaki satırda görünür.
- Başlangıç değeri. `int no = 0;` yazmazsan `Ogrenci x;` içinde çöp olur.
- Tür ile değişkeni karıştırmak. `Ogrenci.ad` yazılmaz, `a.ad` yazılır.

## İç içe

Üyenin türü başka bir struct ya da `vector` olabilir. Noktalar zincirlenir: `d.merkez.x`, `s.notlar[0]`. Kullanılan tür daha yukarıda tanımlanmış olmalı.

# struct ve fonksiyonlar
> struct parametre | Fonksiyon ve struct | Karşılaştırma | Kesir | Çakışma

struct’ı fonksiyona vermek ve döndürmek int kadar kolaydır. Birden çok değer döndürmenin en okunaklı yolu da budur.

```cpp
#include <iostream>
#include <numeric>

struct Kesir { int pay, payda; };

Kesir topla(const Kesir& a, const Kesir& b) {
    Kesir r{a.pay * b.payda + b.pay * a.payda, a.payda * b.payda};
    int g = std::gcd(r.pay, r.payda);
    return {r.pay / g, r.payda / g};
}

int main() {
    Kesir k = topla({1, 2}, {1, 6});
    std::cout << k.pay << "/" << k.payda;
}
```

```cikti
2/3
```

Yalnızca okuyacaksan `const Kesir&`, değiştireceksen `Kesir&`. Küçük struct’larda kopya almak da sorun değildir.

## İki struct’ı karşılaştırmak

`a == b` kendiliğinden çalışmaz, derleyici eşitliğin ne demek olduğunu bilmez. Ya üyeleri tek tek karşılaştır ya da işlemi sen tanımla:

```cpp
#include <iostream>

struct Nokta { int x, y; };
bool operator==(const Nokta& a, const Nokta& b) { return a.x == b.x && a.y == b.y; }

int main() {
    std::cout << (Nokta{1, 2} == Nokta{1, 2});
}
```

```cikti
1
```

Kesirleri karşılaştırırken bölüp `double` ile bakmak yerine çapraz çarp: `a.pay * b.payda < b.pay * a.payda`. Paydalar pozitifse kesin sonuç verir.

Dikdörtgen ya da zaman aralığı çakışması gibi sorularda tersini düşün. İki aralık, biri ötekinin başlamasından önce bitiyorsa çakışmaz, başka her durumda çakışır.

# struct dizisi
> struct dizisi | Dizi ve struct | Sıralama | Seçim | Benzetim | Simülasyon

Birden çok kayıt varsa her alan için ayrı dizi tutma, tek bir struct dizisi tut. Sıraladığında ad ile puan birbirinden kopmaz.

```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Oyuncu { std::string ad; int puan; };

int main() {
    int n;
    std::cin >> n;
    std::vector<Oyuncu> v(n);
    for (Oyuncu& o : v) std::cin >> o.ad >> o.puan;
    std::sort(v.begin(), v.end(), [](const Oyuncu& a, const Oyuncu& b) {
        return a.puan > b.puan;
    });
    for (const Oyuncu& o : v) std::cout << o.ad << " ";
}
```

```girdi
3
ali 40
ece 95
can 70
```

```cikti
ece can ali
```

Okurken `Oyuncu& o` yazıldı, `&` olmasa girdiler kopyalara gider ve dizi boş kalırdı.

## En iyiyi seçmek

Numarasını tut: `if (v[i].puan > v[en].puan) en = i;`. Eşitlikte ne olacağını sorudan kontrol et. "Eşitse adı önce gelen" gibi ikinci ölçüt varsa koşul şöyle olur: puan daha büyükse ya da puan eşit ve ad daha küçükse.

## Benzetim

Bir nesnenin durumu (konum, can, yön) zamanla değişiyorsa hepsini struct’ta tut, her adımda güncelleyen küçük bir fonksiyon yaz. Döngünün içi `adim(o);` kadar kısa kalır.

# enum ile seçenekler
> enum | enum class | enum ve switch

Trafik ışığının durumunu 0, 1, 2 ile tutarsan bir hafta sonra 1’in hangisi olduğunu hatırlamazsın. `enum class` seçeneklere ad verir:

```cpp
#include <iostream>

enum class Isik { Kirmizi, Sari, Yesil };

Isik sonraki(Isik i) {
    switch (i) {
        case Isik::Kirmizi: return Isik::Yesil;
        case Isik::Yesil: return Isik::Sari;
        case Isik::Sari: return Isik::Kirmizi;
    }
    return i;
}

int main() {
    Isik i = Isik::Kirmizi;
    i = sonraki(sonraki(i));
    std::cout << (i == Isik::Sari) << " " << static_cast<int>(i);
}
```

```cikti
1 1
```

Değerler arkada 0’dan başlayan sayılardır. Sayıyı görmek istersen açıkça çevirmen gerekir. İstersen kendin de verebilirsin: `enum class Not { Zayif = 1, Orta = 3, Iyi = 5 };`.

## enum ile enum class

Eski `enum` adları dışarı saçar ve kendiliğinden int’e döner. Yani `if (renk == 5)` ya da iki farklı enum’u karşılaştırmak derlenir ve hata gizli kalır. `enum class`’ta `Isik::Sari` diye tam ad yazarsın ve karıştırınca derleyici durdurur. Yeni kodda `enum class` kullan.

`switch` ile birlikte bir faydası daha var: seçeneklerden birini unutursan derleyici `-Wall` ile uyarır. Bunun için `default` yazmamak gerekir.

Ekrana adını yazdırmanın hazır yolu yoktur. Metin döndüren küçük bir `switch` ya da değerle numaralanan bir metin dizisi kullanılır.

# pair ve using
> pair | using

İki değeri bir arada tutmak için her seferinde struct yazmak gerekmez. `std::pair` hazır ikilidir, üyeleri `first` ve `second`’dır:

```cpp
std::vector<std::pair<int, std::string>> v = {{70, "can"}, {95, "ece"}, {70, "ali"}};
std::sort(v.begin(), v.end());
for (auto& [puan, ad] : v) std::cout << puan << ad << " ";
```

```cikti
70ali 70can 95ece
```

`pair`’in en sevilen özelliği karşılaştırmasıdır: önce `first`’e bakar, eşitse `second`’a. Neye göre sıralayacaksan onu ilk sıraya koy. Büyükten küçüğe istiyorsan sayıyı eksi yaparak saklamak ya da tersten gezmek yeter.

`auto& [puan, ad]` yazımı ikiliyi iki ada böler, `p.first` ile uğraşmazsın.

## struct mı, pair mi?

`first`’in ne olduğunu hatırlamakta zorlanıyorsan struct yaz. Üç ve daha fazla alan varsa da. Kısa ömürlü ikililer (mesafe ve düğüm, değer ve sıra numarası) için `pair` idealdir.

## using

Uzun tür adlarına kısa bir ad verir, yeni tür yaratmaz:

```cpp
using ll = long long;
using Tablo = std::vector<std::vector<int>>;
ll x = 3000000000;
Tablo t(2, std::vector<int>(3, 7));
std::cout << x << " " << t[1][2];
```

```cikti
3000000000 7
```

Yarışma kodlarının başında `using ll = long long;` satırını sık görürsün. Eski kodlarda aynı iş `typedef long long ll;` diye yazılır.
