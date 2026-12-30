# İlk fonksiyon
> İlk fonksiyonlar | Fonksiyon tanımlama | Çağırma | Çağrı sırası | main ve fonksiyon | Matematik

Fonksiyon, ad verilmiş bir kod parçasıdır. Bir kez yazarsın, adını kullanarak istediğin kadar çalıştırırsın.

```cpp
#include <iostream>

int kare(int x) {
    return x * x;
}

int main() {
    std::cout << kare(5) << " " << kare(3) + 1;
}
```

```cikti
25 10
```

`int kare(int x)` satırı üç şey söyler: sonucu int, adı `kare`, bir int ister. `return` sonucu çağrının yapıldığı yere gönderir. `kare(3) + 1` yazılan yerde önce fonksiyon çalışır, yerine 9 gelir, sonra 1 eklenir.

## Ne zaman çalışır?

Fonksiyonu yazmak onu çalıştırmaz. Program her zaman `main`’den başlar, fonksiyon ancak çağrıldığında işler ve bitince kaldığı yere dönülür. Tanım `main`’den önce gelmeli, çünkü derleyici yukarıdan aşağı okur.

## Bu uygulamadaki fonksiyon soruları

Fonksiyon türündeki sorularda `main` hazırdır, sana gösterilmez. Sen yalnızca fonksiyonu yazarsın. `cin` ile okuma, `cout` ile yazdırma: değer parametre olarak gelir, sonuç `return` ile gider. LeetCode da böyle çalışır.

Fonksiyonun adını, parametrelerin türünü ve sırasını değiştirme, hazır `main` onları bekliyor.

# Parametreler
> Parametre | Parametreler | Üç parametre | Varsayılan değer | Yan etki

Parametre, fonksiyonun dışarıdan aldığı değerdir. Çağırırken yazdığın değerler sırayla yerleşir: ilki birinciye, ikincisi ikinciye.

```cpp
#include <iostream>

int fark(int a, int b) {
    return a - b;
}

int main() {
    std::cout << fark(10, 3) << " " << fark(3, 10);
}
```

```cikti
7 -7
```

Her parametrenin türü ayrı yazılır. `int fark(int a, b)` derlenmez.

## Kopya gelir

Fonksiyon değişkenin kendisini değil değerini alır. İçeride parametreyi değiştirmek dışarıdakini etkilemez:

```cpp
#include <iostream>

void artir(int x) {
    x = x + 1;
}

int main() {
    int n = 5;
    artir(n);
    std::cout << n;
}
```

```cikti
5
```

Sonucu dışarı çıkarmanın yolu `return`’dür: `n = artir(n);`. Dışarıdaki değişkeni gerçekten değiştirmek istediğinde referans kullanılır, o ayrı bir konu.

## Varsayılan değer

`int fiyat(int adet, int birim = 10)` yazarsan ikinci değeri vermeden de çağırabilirsin: `fiyat(3)` 10’u kendisi koyar. Varsayılanlar yalnızca sondan başlayarak verilir.

Parametreyi fonksiyonun içinde yeniden tanımlama. `int x;` satırı gelen değeri saklar ve yerine çöp koyar.

# return ve void
> return | Dönüş değeri | Dönüş türü | void | Hata bulma

`return` iki iş yapar: sonucu gönderir ve fonksiyonu o anda bitirir. Altındaki satırlar çalışmaz.

```cpp
#include <iostream>

int mutlak(int x) {
    if (x < 0) return -x;
    return x;
}

int main() {
    std::cout << mutlak(-4) << mutlak(4);
}
```

```cikti
44
```

`else` gerekmedi. `x` eksiyse ilk `return`’de çıkıldı, ikinciye gelindiyse eksi değildir.

## Her yolda return

Bir koşulda `return` edip ötekinde unutursan fonksiyon çöp değer döndürür. Derleyici "control reaches end of non-void function" diye uyarır, bu uyarıyı ciddiye al.

## void

Bir şey hesaplamayan, yalnızca iş yapan fonksiyonun türü `void`’dir:

```cpp
#include <iostream>

void cizgi(int n) {
    for (int i = 0; i < n; ++i) std::cout << '-';
    std::cout << "\n";
}

int main() {
    cizgi(5);
    cizgi(2);
}
```

```cikti
-----
--
```

`void` fonksiyonun sonucu yoktur, `std::cout << cizgi(5)` derlenmez. Erken çıkmak için değersiz `return;` yazılır.

## Yazdırmak ile döndürmek

En sık karışan nokta. Yazdırmak ekrana bir şey koyar, programın geri kalanı onu göremez. Döndürmek değeri programa geri verir, çağıran onu toplar, karşılaştırır, isterse yazdırır. "Döndür" denen soruda `cout` kullanırsan cevap yanlış sayılır.

Dönüş türü de sonucu keser: `int` döndüren fonksiyon 2.5’i 2 yapar.

# Evet hayır döndüren fonksiyonlar
> bool döndürmek | char döndürmek | Dönüştürme | Karşılaştırma | İki koşul | Mantık | Koşullu fonksiyon | En yakın

Cevabı evet ya da hayır olan her soru `bool` döndüren bir fonksiyondur. Adını soru gibi koymak okumayı kolaylaştırır: `asalMi`, `ciftMi`.

```cpp
#include <iostream>

bool aralikta(int x, int alt, int ust) {
    return alt <= x && x <= ust;
}

int main() {
    if (aralikta(7, 1, 10)) std::cout << "evet";
}
```

```cikti
evet
```

`if (koşul) return true; else return false;` yazmana gerek yok. Koşulun kendisi zaten true ya da false’tur, doğrudan onu döndür. Çağırırken de `== true` eklenmez.

## Birkaç koşul varken

Önce olmayacak durumları ele, sonra asıl hesabı yap:

```cpp
#include <iostream>

char not_(int puan) {
    if (puan < 0 || puan > 100) return '?';
    if (puan >= 85) return 'A';
    if (puan >= 60) return 'B';
    return 'C';
}

int main() {
    std::cout << not_(90) << not_(60) << not_(12) << not_(140);
}
```

```cikti
ABC?
```

Her `return` kapıyı kapattığı için `else` zinciri kurmaya gerek kalmadı.

`char` döndürürken tek tırnak kullan. `'0' + 5` ifadesi int’tir ama `char` döndüren bir fonksiyonda `'5'` olarak gider.

# Fonksiyon içinde döngü
> Döngülü fonksiyon | Sayaç döndürmek | EKOK | Rakamlar | Bölme | Asal | Sayı sistemi | Tarih | Özyineleme öncesi | Metinle fonksiyon | Simülasyon

Fonksiyonun içi küçük bir programdır: döngü, koşul, kendi değişkenleri olabilir. Biriktirici içeride açılır, döngü biter, sonuç döndürülür.

```cpp
#include <iostream>

int rakamToplami(int n) {
    int t = 0;
    while (n > 0) {
        t += n % 10;
        n /= 10;
    }
    return t;
}

int main() {
    std::cout << rakamToplami(472) << " " << rakamToplami(9);
}
```

```cikti
13 9
```

`n` kopya olduğu için onu bozmak çağıranı etkilemez, ayrıca yedek almana gerek yok.

## return’ün yeri

`return t;` döngünün dışında olmalı. Bir satır içeri kayarsa fonksiyon ilk turda biter ve yalnızca son rakamı döndürür. Arama yapan fonksiyonlarda ise tersi doğrudur: bulduğun an döngünün içinden döndür, bulamadığında döngüden sonra:

```cpp
#include <iostream>

bool asalMi(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; ++i)
        if (n % i == 0) return false;
    return true;
}

int main() {
    for (int i = 1; i <= 20; ++i)
        if (asalMi(i)) std::cout << i << " ";
}
```

```cikti
2 3 5 7 11 13 17 19
```

Metin alan fonksiyonlarda da kalıp aynıdır, döngü harfleri gezer.

# Soruyu fonksiyonlara bölmek
> Fonksiyon üstüne fonksiyon | Yardımcı fonksiyon | Tasarım | Codeforces tarzı

Bir fonksiyon başka bir fonksiyonu çağırabilir. Büyük soruyu adlandırabildiğin küçük parçalara ayırmak, onu çözmenin yarısıdır.

"n’den büyük ilk palindrom sayı nedir?" sorusunu düşün. İki parça görünüyor: palindrom mu, ve sıradakini ara.

```cpp
#include <iostream>

int tersi(int n) {
    int t = 0;
    while (n > 0) {
        t = t * 10 + n % 10;
        n /= 10;
    }
    return t;
}

bool palindromMu(int n) { return n == tersi(n); }

int main() {
    int n = 1000;
    do ++n; while (!palindromMu(n));
    std::cout << n;
}
```

```cikti
1001
```

`main` iki satıra indi ve ne yaptığı okunuyor. Hata çıktığında parçaları tek tek denersin: `tersi(120)` doğru mu? Doğruysa sorun başka yerdedir.

## Nereden bölünür?

- Aynı kodu ikinci kez yazmak üzereysen
- Bir bloğun üstüne "burada şunu buluyoruz" diye yorum yazacaksan, o yorum fonksiyonun adıdır
- İç içe üçüncü döngüye giriyorsan

Bir fonksiyon tek iş yapsın. Hem hesaplayıp hem yazdıran fonksiyonu başka yerde kullanamazsın.

Fonksiyonların hepsi `main`’in dışında, yan yana durur. C++’ta fonksiyonun içine fonksiyon yazılmaz.

# Bildirim ve aynı adlı fonksiyonlar
> Bildirim | Aşırı yükleme

Derleyici dosyayı yukarıdan okur ve adını henüz görmediği bir fonksiyonu çağırmana izin vermez. Fonksiyonu `main`’in altına yazmak istiyorsan yukarıya bildirimini koyarsın: gövdesiz ilk satır ve noktalı virgül.

```cpp
#include <iostream>

int iki(int x);

int main() {
    std::cout << iki(21);
}

int iki(int x) {
    return x * 2;
}
```

```cikti
42
```

Bildirim "böyle bir fonksiyon var, sonra göreceksin" sözüdür. Sözü verip tanımı yazmazsan derleme geçer ama birleştirme aşamasında "undefined reference" hatası çıkar.

## Aşırı yükleme

Parametreleri farklı olmak şartıyla iki fonksiyon aynı adı taşıyabilir. Hangisinin çalışacağını verdiğin değerlerin türü belirler:

```cpp
#include <iostream>
#include <string>

int topla(int a, int b) { return a + b; }
std::string topla(std::string a, std::string b) { return a + "-" + b; }

int main() {
    std::cout << topla(2, 3) << " " << topla("ali", "veli");
}
```

```cikti
5 ali-veli
```

Yalnızca dönüş türünün farklı olması yetmez, derleyici çağrıya bakarak karar veremez. `std::max` gibi hazır fonksiyonların int ile de double ile de çalışması buna benzer. `max(3, 2.5)` ise derlenmez, çünkü iki tür birbirini tutmuyor.
