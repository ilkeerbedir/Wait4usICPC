# Referans ikinci bir addır
> Referans | İkinci ad | Takma ad | Karışık

`int& r = x;` yazınca yeni bir kutu açılmaz. `r`, `x`’in ikinci adı olur. Hangisini değiştirirsen değiştir, değişen aynı kutudur.

```cpp
int x = 5;
int& r = x;
r = 9;
int y = r;
y = 1;
std::cout << x << " " << r << " " << y;
```

```cikti
9 9 1
```

`int y = r;` satırında `&` yok, o yüzden `y` ayrı bir kutudur ve 9’un kopyasını aldı. Sonradan 1 olması kimseyi etkilemedi.

## Üç kural

- Referans tanımlanırken bir şeye bağlanmak zorundadır. `int& r;` derlenmez.
- Bağlandığı değişken sonradan değiştirilemez. `r = z;` yazmak `r`’yi `z`’ye bağlamaz, `z`’nin değerini `x`’e yazar.
- `int& r = 5;` derlenmez, 5’in değiştirilebilecek bir kutusu yoktur.

## İzleme

Kâğıtta kopya için yeni kutu çiz, referans için var olan kutuya ikinci bir etiket yapıştır. Çıktı tahmini sorularında kafanı karıştıran şey kaç kutu olduğudur, `&` işaretlerini sayınca netleşir.

`&` işaretinin iki anlamı var: türün yanında (`int& r`) referans, değişkenin başında (`&x`) adres demektir.

# Referans parametre
> Referans parametre | Parametre | Fonksiyonla | Birden çok sonuç | Yerinde | Yapı kurma

Fonksiyon normalde değerin kopyasını alır. Parametrenin türüne `&` eklersen dışarıdaki değişkenin kendisiyle çalışır.

```cpp
#include <iostream>

void takas(int& a, int& b) {
    int t = a;
    a = b;
    b = t;
}

int main() {
    int x = 3, y = 8;
    takas(x, y);
    std::cout << x << " " << y;
}
```

```cikti
8 3
```

`&` işaretlerini silersen program yine derlenir, ama fonksiyon kopyaları takas eder ve ekranda `3 8` görürsün.

Çağırırken bir şey eklemezsin, `takas(x, y)` yeterli. `takas(3, 8)` ise derlenmez, sabitlerin değiştirilecek kutusu yok.

## Birden çok sonuç

`return` tek değer döndürür. İki sonuç gerekiyorsa sonuçları referans parametreye yazabilirsin:

```cpp
#include <iostream>

void bol(int a, int b, int& bolum, int& kalan) {
    bolum = a / b;
    kalan = a % b;
}

int main() {
    int q, r;
    bol(17, 5, q, r);
    std::cout << q << " " << r;
}
```

```cikti
3 2
```

Yerinde değiştirme isteyen LeetCode soruları da böyledir: `void f(vector<int>& v)`. Bir şey döndürmezsin, gelen dizinin içini değiştirirsin.

# const referans
> const referans | Seçim

Uzun bir metni ya da bir milyon elemanlık diziyi fonksiyona verirken kopyalamak pahalıdır. Referans verirsen kopya olmaz, ama bu kez fonksiyon yanlışlıkla içeriği değiştirebilir. `const` ikisini birden çözer: kopya yok, değiştirmek yasak.

```cpp
#include <iostream>
#include <string>
#include <vector>

int toplamUzunluk(const std::vector<std::string>& v) {
    int t = 0;
    for (const std::string& s : v) t += s.size();
    return t;
}

int main() {
    std::cout << toplamUzunluk({"ali", "veli"});
}
```

```cikti
7
```

İçeride `v[0] = "x";` yazarsan derleyici izin vermez. Bu bir engel değil, güvencedir: imzaya bakan herkes verinin değişmeyeceğini bilir.

Normal referans geçici bir değere bağlanamazken const referans bağlanır. Yukarıda süslü parantezle yazılan liste bu yüzden verilebildi.

## Hangisini seçmeli?

- `int`, `char`, `double`, `bool`: doğrudan değer olarak al. Kopyası zaten bedava.
- `string`, `vector`, kendi struct’ların: yalnızca okuyacaksan `const T&`.
- Dışarıdakini değiştireceksen: `T&`.
- İçeride değiştireceğin bir kopya gerekiyorsa: `T`, bırak kopyalansın.

Aynı kural döngülerde de geçerli. `for (std::string s : v)` her turda kelimeyi kopyalar.

# Döngüde referans
> Döngü | for (int& x : v) | auto& | Dizi ve referans

`for (int x : v)` satırında `x` her elemanın kopyasıdır. Diziyi değiştirmek istiyorsan `&` gerekir:

```cpp
std::vector<int> v = {1, 2, 3};
for (int x : v) x = 0;
for (int x : v) std::cout << x;
std::cout << " ";
for (int& x : v) x *= 2;
for (int x : v) std::cout << x;
```

```cikti
123 246
```

İlk döngü hiçbir şeyi değiştirmedi. Derleyici de uyarmaz, çünkü kopyayı değiştirmek suç değildir.

## auto ile

`for (auto& x : v)` türü derleyiciye bırakır. Üç yazımı ayır:

- `auto x` kopya
- `auto& x` elemanın kendisi, değiştirilebilir
- `const auto& x` elemanın kendisi, yalnızca okunur

## Uzun ifadeye kısa ad

İki boyutlu tabloda aynı hücreye defalarca ulaşıyorsan ona bir ad ver:

```cpp
std::vector<std::vector<int>> t = {{1, 2}, {3, 4}};
int& h = t[1][0];
h += 10;
h *= 2;
std::cout << t[1][0];
```

```cikti
26
```

## Büyüyen dizi

`int& r = v[0];` aldıktan sonra `v.push_back(...)` yaparsan dizi başka bir yere taşınabilir ve `r` boşluğu göstermeye başlar. Elemana referans tutarken diziye ekleme yapma, gerekirse numarayı sakla.

# Referans döndüren fonksiyon
> Dönen referans | Referans döndürmek | Hata bulma

Fonksiyonun dönüş türü `int&` olursa çağrı bir değer değil, bir kutu verir. O kutuya atama yapılabilir.

```cpp
#include <iostream>
#include <vector>

int& enBuyuk(std::vector<int>& v) {
    int en = 0;
    for (int i = 1; i < (int)v.size(); ++i)
        if (v[i] > v[en]) en = i;
    return v[en];
}

int main() {
    std::vector<int> v = {4, 9, 2};
    enBuyuk(v) = 0;
    for (int x : v) std::cout << x << " ";
}
```

```cikti
4 0 2
```

`v[i]` yazdığında da aslında olan budur: `vector`’ün `[]` işlemi elemana referans döndürür, o yüzden `v[1] = 7` çalışır.

## Ölü kutuya referans

```cpp
int& kotu() {
    int x = 5;
    return x;
}
```

`x` fonksiyon bitince yok olur, dönen referans artık var olmayan bir kutuyu gösterir. Program bazen 5 yazar, bazen çöker. Derleyici "reference to local variable" diye uyarır.

Güvenli olanlar: referansla gelen parametre, dizinin bir elemanı, sınıfın üyesi. Yani fonksiyon bittikten sonra da yaşayacak şeyler.

Hesaplanmış yeni bir değer döndürüyorsan dönüş türünden `&`’i kaldır. Kopyadan korkma, `vector` döndürürken bile derleyici çoğu zaman kopyalamadan taşır.

Referans hatası ararken iki soru sor: burada `&` olması gerekiyor muydu, ve gösterdiği şey hâlâ yaşıyor mu?
