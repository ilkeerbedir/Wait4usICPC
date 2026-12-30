# Blok ve kapsam
> Blok | Kapsam | for kapsamı | if kapsamı | Döngü kapsamı | Alışkanlık

Süslü parantezlerin arasına blok denir. Bir değişken, tanımlandığı bloğun sonuna kadar yaşar ve yalnızca orada görünür. Buna kapsam (scope) denir.

```cpp
int x = 1;
{
    int y = 2;
    x += y;
}
std::cout << x;
```

```cikti
3
```

İçerideki blok dışarıdaki `x`’i görür. Ama `y`, kapanan parantezle birlikte yok olur, dışarıda `std::cout << y;` yazarsan "was not declared in this scope" hatası alırsın.

## if ve for

`if` içinde tanımlanan değişken `if` bitince gider. Sonucu sonra kullanacaksan dışarıda tanımla, içeride değer ver:

```cpp
int puan = 80;
std::string sonuc = "kaldi";
if (puan >= 50) {
    sonuc = "gecti";
}
std::cout << sonuc;
```

```cikti
gecti
```

`for (int i = 0; ...)` satırındaki `i` yalnızca o döngüye aittir. Alt alta iki döngüde aynı adı kullanmak bu yüzden sorun olmaz.

## Alışkanlık

Değişkeni ihtiyaç duyduğun yerde ve en dar kapsamda tanımla. Programın başına yirmi değişken dizmek eski bir alışkanlıktır. Dar kapsam iki şeyi önler: yanlış değişkeni kullanmayı ve önceki turdan kalan değerin üzerine çalışmayı.

# Gölgeleme
> Gölgeleme

İç blokta dıştakiyle aynı adda yeni bir değişken tanımlarsan içeride yenisi geçerli olur. Dıştaki silinmez, yalnızca görünmez hâle gelir. Buna gölgeleme (shadowing) denir.

```cpp
int x = 5;
{
    int x = 9;
    std::cout << x << " ";
}
std::cout << x;
```

```cikti
9 5
```

Bu kurallara uygundur, derleyici hata vermez. Ama çoğu zaman yanlışlıkla olur:

```cpp
int toplam = 0;
for (int i = 1; i <= 3; ++i) {
    int toplam = 0;
    toplam += i;
}
std::cout << toplam;
```

```cikti
0
```

Döngünün içindeki `int` kelimesi her turda yeni bir `toplam` yarattı. Dıştaki hiç değişmedi. Atama yapmak istiyorsan türü tekrar yazma: `toplam += i;`.

## Nasıl fark edilir?

"Değişkeni değiştiriyorum ama değişmiyor" dediğin anda ilk bakacağın şey budur. Satırın başında fazladan bir `int` var mı? Fonksiyon parametresiyle aynı adda yeni bir değişken açmış olabilir misin?

Derleyici `-Wshadow` seçeneğiyle bunu uyarır. İç içe iki `for`’da aynı `i`’yi kullanmak da aynı tuzaktır, içteki için `k` ya da `j` seç.

# Değişkenin ömrü ve static
> Ömür | static | Parametre | Yerel dizi

Kapsam değişkenin nerede göründüğüdür, ömür ise ne kadar yaşadığı. Normal bir yerel değişken blok başında doğar, blok sonunda ölür. Fonksiyon her çağrıldığında değişkenleri yeniden yaratılır, bir önceki çağrıyı hatırlamaz.

`static` bunu değiştirir. Değişken bir kez yaratılır ve program bitene kadar yaşar:

```cpp
#include <iostream>

int normal() { int n = 0; return ++n; }
int kalici() { static int n = 0; return ++n; }

int main() {
    for (int i = 0; i < 3; ++i) std::cout << normal() << kalici() << " ";
}
```

```cikti
11 12 13
```

`static int n = 0;` satırındaki 0 yalnızca ilk çağrıda verilir, sonraki çağrılar bu satırı atlar. Kapsamı hâlâ dardır, `n`’yi fonksiyonun dışından kimse göremez.

## Parametreler

Parametre de yerel değişkendir. Çağrıda doğar, fonksiyon bitince ölür. İçinde yaptığın değişiklik dışarıya yansımaz.

## Ölen değişkeni döndürmek

Yerel bir değişkenin değerini döndürmek güvenlidir, kopyası gider. Adresini ya da referansını döndürmek ise hatadır: fonksiyon bittiğinde o değişken artık yoktur. İşaretçiler ve referanslar konusunda bu tuzakla yeniden karşılaşacaksın.

Yerel bir dizi de fonksiyon bitince gider. Bir fonksiyondan liste döndürmek istiyorsan `std::vector` kullan.

# Başlangıç değeri ve global değişkenler
> Başlangıç değeri | İlk değer | Sıfırlama | Global | Küresel

Yerel bir `int x;` tanımlandığında içi boş değildir, bellekte daha önce ne varsa odur. Bazen 0 çıkar ve programın doğru çalıştığını sanırsın, sonra başka bilgisayarda bozulur. Yerel değişkene her zaman değer ver.

```cpp
int a = 0;
int b{};
std::cout << a << b;
```

```cikti
00
```

Boş süslü parantez de sıfırlar.

## Global değişken

Bütün fonksiyonların dışında tanımlanan değişken her yerden görünür, program boyunca yaşar ve kendiliğinden 0’la başlar.

```cpp
#include <iostream>

int sayac;

void say() { ++sayac; }

int main() {
    say();
    say();
    std::cout << sayac;
}
```

```cikti
2
```

Kolay görünür ama büyük programda sorun çıkarır: değerini kimin değiştirdiğini bulmak için bütün kodu okumak zorunda kalırsın. Değeri parametreyle vermek daha temizdir. Yarışma kodlarında global dizi sık kullanılır, çünkü program kısadır ve yaklaşık 10⁶’dan büyük diziler yerel olunca yığına sığmayabilir.

## Çok testli sorularda

Global sayaç ve diziler testler arasında kendiliğinden sıfırlanmaz. Birinci test doğru, ikincisi yanlış çıkıyorsa sebep büyük ihtimalle budur. Ya testin başında sıfırla ya da değişkeni testin döngüsü içinde tanımla.

Yerel ve global aynı addaysa yerel olan geçerlidir. Globale `::x` yazarak ulaşılır.
