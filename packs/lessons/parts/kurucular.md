# Kurucu nesneyi hazırlar
> Kurucu | Varsayılan kurucu | Varsayılan | vector ve nesne | Doğrulama | explicit

Kurucu (constructor), nesne üretilirken kendiliğinden çalışan fonksiyondur. Adı sınıfla aynıdır, dönüş türü yazılmaz. Görevi nesneyi kullanılabilir hâlde teslim etmektir.

```cpp
#include <iostream>

class Zar {
    int yuz;

public:
    Zar() : yuz(6) {}
    Zar(int y) : yuz(y < 2 ? 2 : y) {}
    int kac() const { return yuz; }
};

int main() {
    Zar a, b(20), c(-3);
    std::cout << a.kac() << " " << b.kac() << " " << c.kac();
}
```

```cikti
6 20 2
```

Aynı sınıfın birden çok kurucusu olabilir, hangisinin çalışacağını parametreler belirler. Geçersiz değer burada düzeltilirse sınıfın geri kalanı "yüz sayısı hep en az 2" diye güvenebilir.

## Varsayılan kurucu

Parametresiz olana varsayılan kurucu denir. Hiç kurucu yazmazsan derleyici boş bir tane üretir. Ama bir tane bile yazarsan artık üretmez: yalnızca `Zar(int)` olsaydı `Zar a;` derlenmezdi. `std::vector<Zar> v(5);` de varsayılan kurucu ister, çünkü beş nesneyi değersiz üretir.

`Zar a();` nesne üretmez, derleyici bunu fonksiyon bildirimi sanır. Parantezsiz `Zar a;` ya da `Zar a{};` yaz.

## explicit

Tek parametreli kurucu gizli dönüşüme izin verir: `Zar` bekleyen fonksiyona 20 yazabilirsin. İstemiyorsan `explicit Zar(int y)` yaz.

# Başlatma listesi ve sıra
> Başlatma listesi | Sıra | Kurucu devri

Parantezden sonra iki noktayla başlayan bölüm başlatma listesidir. Üyeler daha doğarken bu değerleri alır:

```cpp
#include <iostream>
#include <string>

class Kisi {
    const int no;
    std::string ad;

public:
    Kisi(int n, const std::string& a) : no(n), ad(a) {}
    Kisi(int n) : Kisi(n, "adsiz") {}
    void yaz() const { std::cout << no << ad << " "; }
};

int main() {
    Kisi(1, "ece").yaz();
    Kisi(2).yaz();
}
```

```cikti
1ece 2adsiz
```

Gövdenin içinde `no = n;` yazmak neden olmaz? Gövde çalıştığında üyeler zaten doğmuştur, bu bir atamadır. `const` üyeye ve referansa sonradan atama yapılamaz, onlar için liste zorunludur. `string` gibi türlerde de önce boş üretip sonra atamaktan kurtarır.

İkinci kurucu işi birincisine devretti. Aynı kontrolleri iki yere yazmamak için kullanılır.

## Hangi sırayla?

Üyeler listedeki sırayla değil, sınıfta yazıldıkları sırayla başlatılır. Bir üyeyi başka bir üyeyle başlatıyorsan bu önem kazanır:

```cpp
#include <iostream>

struct A {
    int x;
    int y;
    A(int n) : x(n), y(x * 2) {}
};

int main() {
    A a(5);
    std::cout << a.y;
}
```

```cikti
10
```

Sınıfta `y`, `x`’ten önce yazılmış olsaydı `y` henüz değersiz olan `x`’i kullanırdı. Derleyici `-Wall` ile uyarır. En kolayı, listeyi her zaman sınıftaki sırayla yazmak.

# Yıkıcı ve RAII
> Yıkıcı | RAII | Kaynak

Yıkıcı (destructor) nesne yok olurken kendiliğinden çalışır. Adı `~Sinif`, parametresi yoktur.

```cpp
#include <iostream>

struct Iz {
    char ad;
    Iz(char a) : ad(a) { std::cout << "+" << ad; }
    ~Iz() { std::cout << "-" << ad; }
};

int main() {
    Iz a('a');
    {
        Iz b('b');
        Iz c('c');
    }
    std::cout << "|";
}
```

```cikti
+a+b+c-c-b|-a
```

İki kural görülüyor. Nesne, bloğu bitince ölür. Ölüm sırası doğum sırasının tersidir: son gelen ilk gider.

`new` ile üretilen nesne bloğa bağlı değildir, yıkıcısı ancak `delete` edince çalışır.

## RAII

Açılan dosya kapatılmalı, alınan bellek geri verilmeli, kilitlenen kapı açılmalı. Bunu elle yapınca erken bir `return` ya da hata yüzünden atlanabilir. Çare, kaynağı bir nesneye bağlamak: kurucu alır, yıkıcı bırakır.

```cpp
#include <iostream>

class Dizi {
    int* d;

public:
    Dizi(int n) : d(new int[n]()) {}
    ~Dizi() { delete[] d; std::cout << "silindi"; }
    int& operator[](int i) { return d[i]; }
};

int main() {
    Dizi v(3);
    v[1] = 5;
    std::cout << v[1] << " ";
}
```

```cikti
5 silindi
```

Fonksiyondan hangi yolla çıkarsan çık yıkıcı çalışır. Bu fikre RAII denir. `vector`, `string`, `ifstream` ve akıllı işaretçiler hep böyle yazılmıştır, o yüzden onları kapatmayı düşünmezsin.

# Kopyalama: sığ ve derin
> Kopya kurucu | Sığ kopya | Derin kopya | Kural

`Dizi b = a;` yazınca kopya kurucu çalışır. Sen yazmazsan derleyici bütün üyeleri tek tek kopyalayan bir tane üretir. Üyeler int, string, vector ise bu tam istediğin şeydir.

Üye bir işaretçiyse sorun çıkar. Kopyalanan adrestir, iki nesne aynı belleği gösterir. Biri değiştirince öteki de değişir, ikisi de silmeye kalkınca program çöker. Buna sığ kopya denir.

Derin kopya, yeni bir yer ayırıp içeriği taşır:

```cpp
#include <iostream>

class Kutu {
    int* p;

public:
    Kutu(int x) : p(new int(x)) {}
    Kutu(const Kutu& o) : p(new int(*o.p)) {}
    Kutu& operator=(const Kutu& o) {
        *p = *o.p;
        return *this;
    }
    ~Kutu() { delete p; }
    void yaz(int x) { *p = x; }
    int oku() const { return *p; }
};

int main() {
    Kutu a(1);
    Kutu b = a;
    b.yaz(9);
    std::cout << a.oku() << b.oku();
}
```

```cikti
19
```

Kopya kurucunun parametresi referans olmak zorunda. Değer olsaydı parametreyi kopyalamak için yine kopya kurucu gerekirdi.

## Üç kuralı

Yıkıcı, kopya kurucu ya da kopya atamasından birini yazman gerekiyorsa büyük ihtimalle üçü de gerekir. Çünkü üçü de aynı şeyden doğar: elle yönetilen bir kaynak.

Daha iyi kural: hiçbirine gerek bırakma. Çıplak işaretçi yerine `vector` ya da akıllı işaretçi üye kullan, derleyicinin ürettikleri doğru çalışır. Kopyalanması anlamsız bir sınıfta (açık dosya gibi) kopyayı yasakla: `Kutu(const Kutu&) = delete;`.
