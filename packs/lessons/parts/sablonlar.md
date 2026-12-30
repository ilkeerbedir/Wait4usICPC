# Fonksiyon şablonu
> Fonksiyon şablonu | Şablon | Yazım | Dizi ile | Karşılaştırma | Üretim | Hata mesajı

İki sayıdan büyüğünü veren fonksiyonu int için yazdın, sonra double için, sonra string için. Gövdeler harfi harfine aynı, yalnızca tür değişiyor. Şablon, türü boş bırakıp sonradan doldurmanı sağlar.

```cpp
#include <iostream>
#include <string>

template <typename T>
T buyuk(T a, T b) {
    return a < b ? b : a;
}

int main() {
    std::cout << buyuk(3, 7) << " " << buyuk(2.5, 1.5) << " " << buyuk(std::string("ali"), std::string("can"));
}
```

```cikti
7 2.5 can
```

`T` türün yerini tutan bir addır. Derleyici `buyuk(3, 7)` çağrısını görünce `T` yerine int koyup gerçek bir fonksiyon üretir. Üç çağrı üç ayrı fonksiyon demektir. Çalışma sırasında ek yük yoktur, iş derleme sırasında biter.

## Dizilerle

```cpp
#include <iostream>
#include <vector>

template <typename T>
int say(const std::vector<T>& v, const T& x) {
    int n = 0;
    for (const T& e : v)
        if (e == x) ++n;
    return n;
}

int main() {
    std::cout << say(std::vector<int>{1, 2, 1}, 1) << say(std::vector<char>{'a', 'b'}, 'b');
}
```

```cikti
21
```

## Şart gizlidir

`buyuk`, `<` işareti olan her türle çalışır. Kendi struct’ını verip `operator<` yazmadıysan hata mesajı uzun ve şablonun içini gösterir. "no match for ’operator<’" satırını ara, eksik olanı orada söyler.

# Tür çıkarımı ve özelleştirme
> Çıkarım | İki tür | Özelleştirme | Değişken sayıda

Derleyici `T`’yi verdiğin değerlerden bulur. İki değer farklı şey söylüyorsa karar veremez: `buyuk(3, 2.5)` derlenmez, çünkü ilki int ikincisi double diyor. Üç çıkış yolu var:

- Türü sen söyle: `buyuk<double>(3, 2.5)`
- Birini çevir: `buyuk(3.0, 2.5)`
- Şablona iki tür ver

```cpp
#include <iostream>

template <typename A, typename B>
auto topla(A a, B b) {
    return a + b;
}

int main() {
    std::cout << topla(3, 2.5) << " " << topla('a', 1);
}
```

```cikti
5.5 98
```

Dönüş türünü `auto` bırakınca derleyici ifadeden bulur. `'a' + 1` int’tir, o yüzden 98 çıktı.

`buyuk("ali", "can")` da tuzaktır. Tırnaklı metin `string` değil `const char*` sayılır ve adresler karşılaştırılır.

## Bir tür için farklı davranış

Genel gövde bir türe uymuyorsa özel hâlini yazarsın. Fonksiyonlarda en kolayı aynı adla normal bir fonksiyon eklemektir, tam uyan varsa derleyici onu seçer.

## Sayısı belli olmayan parametreler

```cpp
#include <iostream>

template <typename... T>
auto hepsi(T... x) {
    return (x + ...);
}

int main() {
    std::cout << hepsi(1, 2, 3, 4) << " " << hepsi(0.5, 2);
}
```

```cikti
10 2.5
```

`(x + ...)` bütün parametreleri aralarına `+` koyarak açar.

# Sınıf şablonu
> Sınıf şablonu | Tür olmayan parametre | Sayı parametresi | Varsayılan tür | Yarışma

`std::vector<int>` yazarken zaten sınıf şablonu kullanıyorsun. Kendininkini yazmak da aynıdır:

```cpp
#include <iostream>
#include <string>
#include <vector>

template <typename T>
class Yigin {
    std::vector<T> v;

public:
    void ekle(const T& x) { v.push_back(x); }
    T cikar() {
        T x = v.back();
        v.pop_back();
        return x;
    }
    bool bosMu() const { return v.empty(); }
};

int main() {
    Yigin<std::string> y;
    y.ekle("bir");
    y.ekle("iki");
    std::cout << y.cikar() << y.cikar() << y.bosMu();
}
```

```cikti
ikibir1
```

Türü açılı parantezle belirtirsin. `Yigin<int>` ile `Yigin<double>` birbirinden tamamen ayrı iki sınıftır, birini ötekine atayamazsın.

## Sayı da parametre olabilir

```cpp
#include <iostream>

template <typename T = int, int N = 3>
struct Halka {
    T d[N] = {};
    T& operator[](int i) { return d[i % N]; }
};

int main() {
    Halka<> h;
    h[4] = 7;
    std::cout << h[1] << " " << sizeof(Halka<char, 10>);
}
```

```cikti
7 10
```

`N` derleme sırasında bilinen bir sabit olmalı, kullanıcıdan okunan değer verilemez. `std::array<int, 5>` böyle bir şablondur. Varsayılan verilirse `Halka<>` gibi boş parantez yeter.

Yarışmada şablon yazmak nadirdir. Hazır olanları (`vector<pair<int, int>>`, `priority_queue<int, vector<int>, greater<int>>`) okuyabilmek ise her gün gerekir: dıştan içe, açılı parantezleri eşleştirerek oku.
