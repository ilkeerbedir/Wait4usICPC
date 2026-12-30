# Yığın, öbek, new ve delete
> Yığın ve öbek | new | delete | Ömür | Fonksiyondan bellek

Yerel değişkenler yığında (stack) durur. Yerleri hazırdır, blok bitince kendiliğinden silinirler. Öbek (heap) ise büyük bir alandır, oradan yeri sen istersin ve işin bitince sen geri verirsin.

```cpp
int* p = new int(5);
*p += 1;
std::cout << *p;
delete p;
```

```cikti
6
```

`new int(5)` öbekte bir int’lik yer ayırır, içine 5 koyar ve adresini verir. Bu kutunun adı yoktur, ona yalnızca `p` üzerinden ulaşırsın. `delete p` yeri geri verir.

## Neden gerekli?

Öbekteki nesne bloğa bağlı değildir, sen silene kadar yaşar. Fonksiyondan adres döndürmek burada güvenlidir:

```cpp
#include <iostream>

int* uret(int x) {
    return new int(x * 10);
}

int main() {
    int* p = uret(4);
    std::cout << *p;
    delete p;
}
```

```cikti
40
```

Bir de yığın küçüktür, genelde birkaç megabayt. Milyonlarca elemanlık yerel bir C dizisi programı çökertir, öbekte ise sorun olmaz.

## Bugünkü alışkanlık

Her `new` için tam bir `delete` gerekir. Bunu elle takip etmek zor olduğu için modern C++’ta `vector`, `string` ve akıllı işaretçiler kullanılır, onlar kendi belleğini kendi siler. Yine de altta ne olduğunu bilmek hataları anlamanı sağlar.

# Dinamik diziler
> new[] | delete[] | Dizi | Büyüyen dizi | vector | 2B bellek | Tablo | Bellek hesabı | Hesap

Birden çok kutu istemek için köşeli parantez kullanılır, silerken de:

```cpp
int n = 4;
int* d = new int[n]();
for (int i = 0; i < n; ++i) d[i] += i * i;
std::cout << d[3];
delete[] d;
```

```cikti
9
```

Sondaki `()` bütün elemanları 0’lar. Onsuz içlerinde çöp olur. `new[]` ile alınan `delete[]` ile silinir, düz `delete` tanımsız davranıştır.

## Dizi nasıl büyür?

`new[]` ile alınan dizinin boyu değişmez. Daha büyüğü gerekince yeni yer alınır, eskiler kopyalanır, eski yer silinir. `vector`’ün içi aynen böyle çalışır ve her taşmada kapasitesini iki katına yakın büyütür. Bu sayede n eleman eklemek toplamda yaklaşık 2n kopya eder, n² değil.

```cpp
std::vector<int> v;
v.reserve(100);
for (int i = 0; i < 5; ++i) v.push_back(i);
std::cout << v.size() << " " << (v.capacity() >= 100);
```

```cikti
5 1
```

`size` kaç eleman olduğu, `capacity` kaç elemanlık yer ayrıldığıdır.

## Bellek hesabı

int 4, long long ve double 8, char 1 bayt. 10⁶ int yaklaşık 4 MB, 10⁴ × 10⁴ int tablosu 400 MB eder. Yarışmalarda sınır çoğu zaman 256 MB’tır, tabloyu açmadan önce çarp.

İki boyutlu dizi elle kurulursa her satır ayrı `new[]` ister, silerken de önce satırlar sonra dış dizi. `vector<vector<int>>` bu işi hatasız yapar.

# Bellek hataları
> Sızıntı | Sarkan işaretçi | nullptr | Hata bulma | İki işaretçi | Derin kopya

Elle yönetilen bellekte dört hata sürekli tekrar eder.

## Sızıntı

`delete` unutulursa ya da tek adres kaybedilirse yer program bitene kadar geri gelmez:

- `p = new int(1); p = new int(2);` satırında ilk kutunun adresi kayboldu
- Fonksiyon erken `return` ederse alttaki `delete` çalışmaz

Küçük programda fark edilmez, saatlerce çalışan bir programda bellek dolar.

## Sarkan işaretçi

Silinen yere bakmaya devam etmek. `delete p;` işaretçiyi boşaltmaz, `p` hâlâ eski adresi gösterir. Silince `p = nullptr;` yazmak en azından hatayı görünür yapar.

## Çift silme

İki işaretçi aynı kutuyu gösteriyorsa yalnızca biri silmelidir. İkinci `delete` programı çökertir. `delete nullptr;` ise zararsızdır.

```cpp
int* a = new int(3);
int* b = a;
*b = 4;
std::cout << *a;
delete a;
a = b = nullptr;
```

```cikti
4
```

`b = a` kutuyu değil adresi kopyaladı. Buna sığ kopya denir. Ayrı bir kutu istiyorsan içindekini kopyalarsın: `int* c = new int(*a);`. Buna derin kopya denir ve artık iki ayrı `delete` gerekir.

## Kim silecek?

Her kutunun tek bir sahibi olsun. "Bunu kim siler?" sorusuna cevap veremiyorsan tasarım yanlıştır. Akıllı işaretçiler bu sahipliği türün içine yazar.

# Bağlı listeyi öbekte kurmak
> Bağlı liste

Kaç düğüm olacağı girdiye bağlıysa düğümler `new` ile açılır. Sona eklemek için kuyruğu aklında tut:

```cpp
#include <iostream>

struct Dugum {
    int deger;
    Dugum* sonraki = nullptr;
};

int main() {
    Dugum* bas = nullptr;
    Dugum* son = nullptr;
    int x;
    while (std::cin >> x) {
        Dugum* yeni = new Dugum{x};
        if (bas == nullptr) bas = yeni;
        else son->sonraki = yeni;
        son = yeni;
    }
    for (Dugum* p = bas; p; p = p->sonraki) std::cout << p->deger << " ";
    while (bas) {
        Dugum* silinecek = bas;
        bas = bas->sonraki;
        delete silinecek;
    }
}
```

```girdi
4 7 1
```

```cikti
4 7 1
```

Silme döngüsüne dikkat et: önce adresi sakla, sonra ilerle, en son sil. `delete bas; bas = bas->sonraki;` yazarsan silinmiş düğümün içine bakmış olursun.

## Sahte baş düğüm

Baştaki düğümün silinmesi ya da başa ekleme hep ayrı bir `if` ister. Listenin önüne değeri önemsiz bir düğüm koyarsan her gerçek düğümün bir öncesi olur ve özel durum kalkar. Sonunda `sahte.sonraki` döndürülür. LeetCode’un liste sorularında en çok işe yarayan numara budur.

## Liste mi, vector mü?

Liste, elindeki düğümün yanına anında ekler ya da siler. Ama i’nci elemana gitmek için baştan yürümek gerekir ve düğümler bellekte dağınıktır. Günlük kullanımda `vector` neredeyse her zaman daha hızlıdır, listeyi mantığını öğrenmek için çalış.
