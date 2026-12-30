# Durum tutan sınıf
> Üye değişken | Üye fonksiyon | Durum tutan sınıf | Değer koruma | Hesaplanan üye | İç durum

Bir sınıf yazarken ilk soru şu: nesne iki çağrı arasında neyi hatırlamalı? Cevap üye değişkenlerin olur, gerisi onlardan hesaplanır.

Ortalama tutan bir sınıf düşün. Bütün sayıları saklamaya gerek yok, toplam ile adet yeter:

```cpp
#include <iostream>

class Ortalama {
    double toplam = 0;
    int adet = 0;

public:
    void ekle(double x) {
        toplam += x;
        ++adet;
    }
    double deger() const { return adet == 0 ? 0 : toplam / adet; }
};

int main() {
    Ortalama o;
    o.ekle(4);
    o.ekle(9);
    std::cout << o.deger();
}
```

```cikti
6.5
```

## Hesaplanabileni saklama

Ortalamayı üçüncü bir üye olarak tutsaydın her `ekle`’de onu da güncellemen gerekirdi, unuttuğun yerde iki üye birbirini tutmazdı. Hesabı ucuz olan şeyi sakla değil, sorulunca hesapla.

Tersi de olur: hesap pahalıysa (bir milyon sayının en büyüğü gibi) sonucu saklayıp her değişiklikte güncellersin.

## Boş nesne

`adet == 0` kontrolü olmasa sıfıra bölünürdü. Hiçbir şey eklenmemiş nesne, sınıfın deneyeceğin ilk durumu olsun.

Geçersiz değeri kabul etmeyen fonksiyonlar `bool` döndürebilir: `true` kabul edildi, `false` eski değer korundu.

# const üye, kopya ve zincirleme
> const üye | const | Kopya | this | Zincirleme

Nesneyi değiştirmeyen üye fonksiyonun sonuna `const` yazılır. Böylece `const` bir nesne üzerinde de çağrılabilir:

```cpp
#include <iostream>
#include <string>

class Not {
    std::string metin;

public:
    Not(std::string m) : metin(m) {}
    int uzunluk() const { return metin.size(); }
    Not& ekle(const std::string& s) {
        metin += s;
        return *this;
    }
    const std::string& oku() const { return metin; }
};

void yaz(const Not& n) { std::cout << n.uzunluk() << ":" << n.oku() << " "; }

int main() {
    Not a("ab");
    Not b = a;
    a.ekle("c").ekle("d");
    yaz(a);
    yaz(b);
}
```

```cikti
4:abcd 2:ab
```

`yaz` fonksiyonu nesneyi `const` aldı. `uzunluk` sonunda `const` olmasaydı o çağrı derlenmezdi. Hata mesajı "discards qualifiers" diye başlar, çaresi üye fonksiyona `const` eklemektir. Derleyici `const` fonksiyonun içinde üyeyi değiştirmene de izin vermez.

## Zincirleme

`ekle` nesnenin kendisini (`*this`) referansla döndürdüğü için çağrılar art arda yazılabildi. `Not&` yerine `Not` yazarsan her çağrı bir kopya döndürür ve ikinci `ekle` o kopyayı değiştirir, `a` "abc"de kalır.

## Kopya

`Not b = a;` ayrı bir nesne üretir. Sonra `a`’yı değiştirmek `b`’yi etkilemedi. Fonksiyona `&` olmadan nesne vermek de böyle bir kopyadır.

# static üye
> static üye | sizeof

Normal üye her nesnede ayrıdır. `static` üye ise sınıfa aittir, bütün nesneler aynı tek değişkeni paylaşır. Kaç nesne üretildiğini saymak klasik örnektir:

```cpp
#include <iostream>

class Bilet {
    static inline int sonNo = 0;
    int no;

public:
    Bilet() : no(++sonNo) {}
    int numara() const { return no; }
    static int kacTane() { return sonNo; }
};

int main() {
    Bilet a, b, c;
    std::cout << a.numara() << c.numara() << " " << Bilet::kacTane();
}
```

```cikti
13 3
```

`static inline` C++17 ile geldi. Eski kodlarda sınıfın içinde yalnızca bildirim olur, dışarıda ayrıca `int Bilet::sonNo = 0;` yazılır.

## static fonksiyon

Nesneye ihtiyacı yoktur, `Bilet::kacTane()` diye sınıf adıyla çağrılır. Hangi nesneden söz edildiği belli olmadığı için `no` gibi normal üyelere ulaşamaz ve içinde `this` yoktur.

## Boyut

Nesnenin bellekteki boyu üye değişkenlerinin toplamı kadardır, bazen araya hizalama boşluğu girer. Fonksiyonlar ve `static` üyeler nesnede yer kaplamaz: 1000 `Bilet` üretsen `kacTane`’nin kodu yine bir tanedir. `sizeof(Bilet)` burada 4’tür.

`static` üyeyi "global değişkenin sınıfın içine girmiş hâli" gibi düşün. Aynı dikkat gerekir: çok testli sorularda kendiliğinden sıfırlanmaz.

# Operatörleri tanımlamak
> Operatör | İşleç | friend

`+`, `==`, `<`, `<<` gibi işaretlerin kendi türünde ne anlama geleceğini sen yazabilirsin. Aslında adı `operator+` olan bir fonksiyondur.

```cpp
#include <iostream>

class Vektor {
    int x, y;

public:
    Vektor(int x, int y) : x(x), y(y) {}
    Vektor operator+(const Vektor& b) const { return {x + b.x, y + b.y}; }
    bool operator==(const Vektor& b) const { return x == b.x && y == b.y; }
    friend std::ostream& operator<<(std::ostream& o, const Vektor& v) {
        return o << "(" << v.x << ", " << v.y << ")";
    }
};

int main() {
    Vektor a(1, 2), b(3, 4);
    std::cout << a + b << " " << (a == b);
}
```

```cikti
(4, 6) 0
```

`a + b` yazınca derleyici `a.operator+(b)` çağırır. Soldaki nesne `this`, sağdaki parametredir. `a` değişmemeli, yeni bir nesne döner. `a += b` ise `a`’yı değiştirir ve `*this` döndürür.

## << neden dışarıda?

`std::cout << v` ifadesinde solda `cout` var, yani üye fonksiyon olsa `ostream` sınıfının içine yazılması gerekirdi. O yüzden dışarıda bir fonksiyondur. `friend` ona `private` üyeleri görme izni verir. Akışı geri döndürmesi, arkasına yeni `<<` eklenebilsin diyedir.

## operator<

`<` tanımlarsan `std::sort`, `std::set` ve `std::map` senin türünle çalışır. Birden çok alan varsa ilk farklı alanda karar ver ve eşit nesneler için `false` döndür.

Operatörü alışılmış anlamından çıkarma. `+`’nın çıkarma yaptığı bir sınıfı kimse kullanamaz.

# Sınıf tasarlamak
> Tasarım | Yığın | Nesne dizisi | Birlikte çalışan nesneler | Dosya düzeni

Tasarım sorularında istenen fonksiyonlar verilir, içeride ne tutacağın sana kalır. Şu sırayla ilerle:

- Her fonksiyonun ne kadar hızlı olması gerektiğine bak
- Hepsini o hızda yapacak veriyi seç
- Her fonksiyonda verinin tutarlı kaldığını kontrol et

Örnek: normal yığın işlerine ek olarak en küçük elemanı anında söyleyen bir yığın. En küçüğü her seferinde aramak yavaş, tek bir değişkende tutmak da yetmez: en küçük silinince yenisi ne olacak? Çare, her elemanın yanında "bu eleman eklendiğinde en küçük neydi" bilgisini saklamak.

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

class EnKucukYigin {
    std::vector<std::pair<int, int>> v;

public:
    void ekle(int x) { v.push_back({x, v.empty() ? x : std::min(x, v.back().second)}); }
    void cikar() { v.pop_back(); }
    int enKucuk() const { return v.back().second; }
};

int main() {
    EnKucukYigin y;
    for (int x : {5, 2, 7}) y.ekle(x);
    std::cout << y.enKucuk();
    y.cikar();
    y.cikar();
    std::cout << y.enKucuk();
}
```

```cikti
25
```

## Birlikte çalışan nesneler

Bir sınıf başka bir sınıfı üye olarak tutabilir. Kütüphane kitapları, sepet ürünleri tutar. Her sınıf kendi verisinden sorumlu olsun, sepet ürünün fiyatını kendisi hesaplamasın, ürüne sorsun.

## Dosyalar

Büyük projelerde sınıfın bildirimi `.h` dosyasına, fonksiyonların gövdeleri `.cpp` dosyasına yazılır. Gövde dışarıda `int Kutu::alan() const { ... }` biçimindedir, `Kutu::` hangi sınıfa ait olduğunu söyler. Yarışmada hepsi tek dosyada kalır.
