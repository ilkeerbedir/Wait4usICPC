# Kalıtım ne zaman kullanılır?
> Kalıtım | Fikir | Yazım | Yön | Genişletme | Modelleme | Tasarım | public kalıtım

Kalıtım, var olan bir sınıfın her şeyini alıp üstüne eklemektir. Alınan sınıfa temel (base), yenisine türetilmiş (derived) sınıf denir.

```cpp
#include <iostream>
#include <string>

class Hayvan {
    std::string ad;

public:
    Hayvan(const std::string& a) : ad(a) {}
    void tanit() const { std::cout << ad << " "; }
};

class Kopek : public Hayvan {
public:
    Kopek(const std::string& a) : Hayvan(a) {}
    void havla() const { std::cout << "hav "; }
};

int main() {
    Kopek k("Pamuk");
    k.tanit();
    k.havla();
}
```

```cikti
Pamuk hav 
```

`tanit` fonksiyonunu `Kopek` için yeniden yazmadık. `public Hayvan` yazımındaki `public`, temel sınıfın açık üyelerinin açık kalacağını söyler. `class`’ta yazmazsan her şey dışarıya kapanır.

## Yön

Her köpek bir hayvandır ama her hayvan köpek değildir. O yüzden `Hayvan&` bekleyen yere `Kopek` verebilirsin, tersini veremezsin.

## Kalıtım mı, üye mi?

Cümleyi kur. "Köpek bir hayvandır" doğru, kalıtım. "Araba bir motordur" yanlış, "arabanın motoru vardır" doğru, o zaman motor üye olur. Yalnızca kod tekrarından kurtulmak için kalıtım kullanmak ileride seni bağlar, kararsızsan üye yap.

# Kurucu zinciri
> Kurucu zinciri | Kurucu sırası | Temel kurucu | Üç kuşak

Türetilmiş nesnenin içinde bir temel nesne vardır ve önce o kurulur. Binanın üst katı temelden önce yapılamaz.

```cpp
#include <iostream>

struct A {
    A(int x) { std::cout << "A" << x << " "; }
    ~A() { std::cout << "~A "; }
};
struct B : A {
    B(int x) : A(x + 1) { std::cout << "B" << x << " "; }
    ~B() { std::cout << "~B "; }
};
struct C : B {
    C() : B(5) { std::cout << "C "; }
    ~C() { std::cout << "~C "; }
};

int main() {
    C c;
}
```

```cikti
A6 B5 C ~C ~B ~A 
```

`C` üretilirken başlatma listesinden `B`’ye, oradan `A`’ya çıkılır. Gövdeler ise tepeden aşağı çalışır. Yıkılırken sıra tam tersidir.

## Temel kurucuya değer vermek

Temel sınıfın parametresiz kurucusu yoksa başlatma listesinde onu çağırmak zorundasın. Çağırmazsan derleyici "no matching function for call to ’A::A()’" der.

Temelin üyelerine türetilmiş sınıfın listesinden doğrudan değer verilemez. `B(int x) : ad(x)` yazamazsın, `ad` `A`’nınsa onu `A`’nın kurucusu doldurmalı.

Kuşak sayısı artınca okumak zorlaşır. İki seviyeden derin bir ağaç kuruyorsan, bazı parçaların üye olması gerektiğini düşün.

# protected, örtme ve dilimleme
> protected | Erişim | Örtme | Gizleme | Dilimleme | final

Üç erişim düzeyi vardır: `public` herkese açık, `private` yalnızca sınıfın kendisine, `protected` sınıfa ve ondan türeyenlere.

```cpp
#include <iostream>

class Karakter {
protected:
    int can = 100;

public:
    void bilgi() const { std::cout << "can " << can << " "; }
};

class Savasci : public Karakter {
public:
    void hasar(int x) { can -= x / 2; }
    void bilgi() const {
        std::cout << "savasci ";
        Karakter::bilgi();
    }
};

int main() {
    Savasci s;
    s.hasar(30);
    s.bilgi();
}
```

```cikti
savasci can 85 
```

`can` `private` olsaydı `hasar` ona ulaşamazdı. Türetilmiş sınıf aynı adda bir fonksiyon yazınca temeldeki gizlenir. Eskisine `Karakter::bilgi()` diye ulaşılır. Başındaki ad unutulursa fonksiyon kendini çağırır ve sonsuza girer.

## Dilimleme

`Karakter k = s;` yazarsan yalnızca temel kısım kopyalanır, savaşçıya özgü her şey kesilip atılır. Buna dilimleme (slicing) denir. Fonksiyona nesneyi değerle verince de olur: `void f(Karakter k)`. Çaresi referans ya da işaretçi: `void f(const Karakter& k)`.

## final

`class X final` bu sınıftan türetilmesini yasaklar. Kalıtımın orada biteceğini açıkça söylemek istediğinde kullanılır.

Buradaki `bilgi` gizlemesi derleme sırasında karar verir. `Karakter&` üzerinden çağırsan temeldeki çalışır. Nesnenin gerçek türüne göre seçilmesini istiyorsan `virtual` gerekir, o da bir sonraki konu.
