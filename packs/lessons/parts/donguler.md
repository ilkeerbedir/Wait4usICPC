# for ile saymak
> for döngüsü | Sayma | Sayaç | Döngü seçimi | Üçgensel sayılar | Döngü içinde koşul

`for`, kaç kez döneceğini bildiğin işler içindir. Parantezin içinde üç parça var: nereden başla, ne zamana kadar, nasıl ilerle.

```cpp
for (int i = 1; i <= 4; ++i) {
    std::cout << i * i << " ";
}
```

```cikti
1 4 9 16
```

Çalışma sırası: `i = 1` bir kez yapılır. Koşula bakılır, doğruysa gövde çalışır, sonra `++i`, sonra yine koşul. `i` 5 olunca koşul tutmaz ve döngü biter.

## Adımı değiştirmek

`i += 2` ikişer ikişer, `--i` geriye doğru gider. Geriye sayarken koşul da ters döner: `for (int i = 5; i >= 1; --i)`. `i <= 1` yazarsan döngü hiç başlamaz.

## İçine koşul koymak

Hepsini gezip yalnızca bazılarıyla ilgilenmek en yaygın kalıptır. Sayaç döngüden önce 0’lanır:

```cpp
int adet = 0;
for (int i = 1; i <= 20; ++i) {
    if (i % 3 == 0) ++adet;
}
std::cout << adet;
```

```cikti
6
```

`int adet = 0;` satırını döngünün içine koyarsan her turda sıfırlanır ve cevap hep 0 ya da 1 çıkar.

## for mu, while mı?

Tur sayısı belliyse `for`, bir şey olana kadar sürecekse `while`. Bazen döngü hiç gerekmez: 1’den n’e toplam `n * (n + 1) / 2` ile tek satırda bulunur.

# while ve do while
> while | while döngüsü | do while | Benzetim | Simülasyon | Kuyruk

`while`, koşul doğru oldukça döner. Kaç tur süreceğini bilmene gerek yoktur.

```cpp
int para = 100, gun = 0;
while (para >= 30) {
    para -= 30;
    ++gun;
}
std::cout << gun << " gun, kalan " << para;
```

```cikti
3 gun, kalan 10
```

Gövdede koşulu etkileyen bir şey mutlaka değişmeli. `para` hiç azalmasaydı döngü sonsuza kadar sürerdi. Programın takıldığında ilk bakacağın yer burasıdır.

## Benzetim

"Her gün şu olur, kaç gün sonra biter?" sorularında hikâyeyi olduğu gibi kodla. Değişkenler o günkü durumu tutar, döngünün her turu bir gündür. İki şeye dikkat et:

- Koşul turun başında mı sonunda mı sınanmalı? Kurbağa gündüz çıkıp gece kayıyorsa, kuyudan çıktığı gün artık kaymaz.
- Sayaç değişiklikten önce mi sonra mı artmalı?

Bunları kâğıtta küçük örnekle dene.

## do while

Gövde önce çalışır, koşula sonra bakılır. Yani en az bir tur garantidir:

```cpp
int n = 0, basamak = 0;
do {
    ++basamak;
    n /= 10;
} while (n > 0);
std::cout << basamak;
```

```cikti
1
```

0 sayısı 1 basamaklıdır. Düz `while (n > 0)` ile 0 cevabı çıkardı. Sondaki `;` unutulmaz.

# Döngüyle okumak
> Okuma ve döngü | Okuyarak döngü | Test sayısı | Çoklu test | Codeforces tarzı

Girdi çoğu zaman şöyle gelir: önce kaç sayı olduğu, sonra sayılar.

```cpp
int n;
std::cin >> n;
int toplam = 0;
for (int i = 0; i < n; ++i) {
    int x;
    std::cin >> x;
    toplam += x;
}
std::cout << toplam;
```

```girdi
4
5 8 1 6
```

```cikti
20
```

Sayıları saklamadık. Her turda birini okuyup işini gördük, sonraki turda unuttuk. Toplam, en büyük, adet gibi sorular için dizi gerekmez.

## Sayısı söylenmemişse

`std::cin >> x` hem okur hem de okuyup okuyamadığını söyler. Girdi bitince koşul yanlış olur:

```cpp
int x, adet = 0;
while (std::cin >> x) ++adet;
std::cout << adet;
```

```girdi
7 7 2
```

```cikti
3
```

"0 gelince dur" denmişse `while (std::cin >> x && x != 0)` yazılır.

## t tane test

Codeforces’ta tek dosyada `t` ayrı soru sorulur. Hepsini bir döngüye alıp her test için cevabı kendi satırına yaz:

```cpp
int t;
std::cin >> t;
while (t--) {
    int a, b;
    std::cin >> a >> b;
    std::cout << a + b << "\n";
}
```

```girdi
2
1 2
10 20
```

```cikti
3
30
```

`t--` turda `t`’yi bir azaltır, 0 olunca durur. Sayaçları döngünün içinde tanımla ki her testte sıfırdan başlasın. Burada en sık yapılan hata, bir önceki testten kalan toplamı kullanmaktır.

# Biriktirici: toplam, çarpım, en iyi
> Biriktirici | Biriktirici ve taşma | Kuvvetler | Üs | En küçük | İkinci en iyi

Biriktirici, döngü boyunca sonucu taşıyan değişkendir. Üç adımı vardır: döngüden önce başlat, içinde güncelle, sonra kullan.

Neyle başlatacağın yaptığın işe bağlı. Toplam 0’la başlar. Çarpım 1’le başlar, 0’la başlarsa sonuç hep 0 kalır.

```cpp
long long us = 1;
for (int i = 0; i < 10; ++i) us *= 3;
std::cout << us;
```

```cikti
59049
```

`3` on kez çarpıldı, yani 3¹⁰. Çarpım çok hızlı büyür: 13! int’e, 21! long long’a sığmaz.

## En büyük ve en küçük

Başlangıç değeri olarak 0 kullanma. Bütün sayılar eksiyse en büyük yanlış çıkar. Ya ilk elemanla başlat ya da çok büyük, çok küçük bir değerle:

```cpp
int enKucuk = 1000000000, x;
while (std::cin >> x) {
    if (x < enKucuk) enKucuk = x;
}
std::cout << enKucuk;
```

```girdi
14 9 23 11
```

```cikti
9
```

## İkinci en büyük

İki değişken tut. Yeni sayı birinciyi geçerse eski birinci ikinciliğe düşer:

```cpp
int bir = -1, iki = -1, x;
while (std::cin >> x) {
    if (x > bir) { iki = bir; bir = x; }
    else if (x > iki) iki = x;
}
std::cout << bir << " " << iki;
```

```girdi
4 9 7
```

```cikti
9 7
```

`iki = bir` satırı önce gelmeli, yoksa eski birinci kaybolur.

# Bir öncekini hatırlamak
> Önceki değer | Durum tutma | Koşu | İki değişken | Dizi kuralı | Kural bulma | Dizi örüntüsü

Döngü her turda yalnızca eldeki değeri görür. Öncekine de ihtiyacın varsa onu bir değişkende sakla ve turun sonunda güncelle.

```cpp
int onceki, x, artis = 0;
std::cin >> onceki;
while (std::cin >> x) {
    if (x > onceki) ++artis;
    onceki = x;
}
std::cout << artis;
```

```girdi
3 5 4 6 9
```

```cikti
3
```

`onceki = x` satırını turun başına koyarsan sayı kendisiyle karşılaştırılır ve cevap 0 çıkar.

## En uzun koşu

Art arda süren bir şeyin uzunluğu soruluyorsa iki sayaç gerekir: şu anki seri ve şimdiye kadarki en uzunu. Seri bozulunca şu anki yeniden başlar, en uzun olduğu gibi kalır.

## Kuralla ilerleyen diziler

Fibonacci’de her terim önceki ikisinin toplamıdır. İki değişkeni kaydırmak yeter:

```cpp
long long a = 0, b = 1;
for (int i = 0; i < 10; ++i) {
    std::cout << a << " ";
    long long yeni = a + b;
    a = b;
    b = yeni;
}
```

```cikti
0 1 1 2 3 5 8 13 21 34
```

"Sıradaki terim nedir?" sorularında önce ardışık farkları yaz. Farklar sabitse çarpma formülü, farklar da artıyorsa toplamlı bir kural vardır.

# Rakamlar üzerinde döngü
> Rakamlar

Kaç basamaklı olduğunu bilmediğin bir sayının rakamlarını gezmek için `% 10` ve `/ 10` döngüye girer:

```cpp
int n = 5072, toplam = 0;
while (n > 0) {
    int r = n % 10;
    toplam += r;
    n /= 10;
}
std::cout << toplam;
```

```cikti
14
```

`n`’nin değerleri: 5072, 507, 50, 5, 0. Rakamlar sağdan sola gelir: 2, 7, 0, 5.

Döngü bitince `n` 0 olmuştur. Asıl sayı sonra da gerekiyorsa baştan bir kopyasını al.

## Sayıyı ters çevirmek

Her adımda sonucu 10 ile çarpıp yeni rakamı eklersin, bir basamak açıp dolduruyormuş gibi:

```cpp
int n = 5072, asil = n, ters = 0;
while (n > 0) {
    ters = ters * 10 + n % 10;
    n /= 10;
}
std::cout << ters << " " << (ters == asil ? "ayni" : "farkli");
```

```cikti
2705 farkli
```

Tersi kendisine eşit olan sayıya palindrom denir.

`n = 0` ise döngü hiç dönmez. Basamak sayısı soruluyorsa cevabın 1 olması gerekir, bu durumu ayrıca düşün.

10 yerine 2 yazarsan ikilik tabandaki rakamları alırsın. `% b` ve `/ b` her tabanda çalışır.

# Döngü içinde döngü
> İç içe döngü | Şekil | Döngü maliyeti

Dış döngü satırları, iç döngü o satırdaki her şeyi gezer. İçteki baştan sona bitmeden dıştaki bir adım ilerlemez.

```cpp
for (int s = 1; s <= 3; ++s) {
    for (int k = 1; k <= 4; ++k) {
        std::cout << s * k << "\t";
    }
    std::cout << "\n";
}
```

```cikti
1	2	3	4
2	4	6	8
3	6	9	12
```

Satır sonu iç döngüden sonra, dış döngünün içindedir. İçeri kayarsa her sayı ayrı satıra düşer.

## Şekil çizerken

Her satır için kendine iki soru sor: kaç boşluk, kaç yıldız? Sonra bunları satır numarasına bağla.

```cpp
int n = 4;
for (int s = 1; s <= n; ++s) {
    for (int i = 0; i < n - s; ++i) std::cout << " ";
    for (int i = 0; i < 2 * s - 1; ++i) std::cout << "*";
    std::cout << "\n";
}
```

```cikti
   *
  ***
 *****
*******
```

## İkililer

Her çifte bir kez bakmak için içteki döngü dıştakinin bir fazlasından başlar: `for (int k = i + 1; k < n; ++k)`. Böylece (2, 5) ile (5, 2) iki kez sayılmaz.

Maliyeti çarparak bul. İki döngü de 1000 kez dönüyorsa 1 milyon adımdır, sorun olmaz. İkisi de 100 000 ise 10 milyar adım eder ve süre yetmez.

# Bölenler ve asal sayılar
> Bölünebilme | Asallar | Asal | Ortak bölen | Verimli döngü | Deneme

Bir sayının bölenlerini bulmanın düz yolu 1’den n’e kadar hepsini denemektir. Çalışır ama n büyüyünce yavaştır.

Şunu fark et: 36’nın bölenleri çift çift gelir. 2 ile 18, 3 ile 12, 4 ile 9. Çiftin küçüğü hiçbir zaman karekökü geçmez. O hâlde kareköke kadar bakmak yeter:

```cpp
int n = 36, adet = 0;
for (int i = 1; i * i <= n; ++i) {
    if (n % i == 0) {
        ++adet;
        if (i != n / i) ++adet;
    }
}
std::cout << adet;
```

```cikti
9
```

`i != n / i` kontrolü 6 × 6 gibi kareleri iki kez saymamak içindir. n = 10⁹ için bir milyar yerine 31 bin tur döner.

## Asal mı?

1 ve kendisinden başka böleni olmayan sayı asaldır. Bir bölen bulunduğu an karar verilir:

```cpp
int n = 91;
bool asal = n > 1;
for (int i = 2; i * i <= n; ++i) {
    if (n % i == 0) { asal = false; break; }
}
std::cout << (asal ? "asal" : "asal degil");
```

```cikti
asal degil
```

91 = 7 × 13. "Asal" kararını döngü içinde verme: tek bir bölenin olmaması asal yapmaz, hiçbirinin olmaması yapar. 1 asal değildir, `n > 1` bu yüzden var.

## En büyük ortak bölen

İki sayıyı da bölen en büyük sayı için `<numeric>` içindeki `std::gcd(a, b)` hazırdır. Arkasındaki fikir: `gcd(a, b)` ile `gcd(b, a % b)` aynıdır, kalan 0 olana kadar tekrarlanır.

# break, continue ve döngü hataları
> break | continue | Hata bulma

`break` içinde bulunduğu döngüyü o anda bitirir. `continue` yalnızca o turu bitirip sıradakine geçer.

```cpp
for (int i = 1; i <= 10; ++i) {
    if (i % 2 == 0) continue;
    if (i > 7) break;
    std::cout << i << " ";
}
```

```cikti
1 3 5 7
```

Çift sayılarda `continue` yazdırmayı atladı. 9’da `break` döngüyü bitirdi.

`break` yalnızca en içteki döngüden çıkar. İki döngüden birden çıkmak için dıştakinin koşuluna bir `bool` ekle ya da işi bir fonksiyona koyup `return` et.

## while içinde continue

`while`’da artırma satırı gövdenin sonundaysa `continue` onu da atlar ve döngü sonsuza girer. `for`’da böyle bir sorun yoktur, `++i` her durumda çalışır.

## Döngün yanlış çalışıyorsa

Hata çoğunlukla şunlardan biridir:

- Bir fazla ya da bir eksik tur: `<` ile `<=` karışmış
- `for (...);` satırının sonundaki noktalı virgül, gövdeyi döngünün dışında bırakmış
- Sayaç ya da toplam döngünün içinde tanımlanmış, her turda sıfırlanıyor
- Koşuldaki değişken hiç değişmiyor
- Döngünün içinde `i` ayrıca değiştirilmiş

En iyi araç yine yazdırmaktır. Gövdenin ilk satırına `std::cout << i << " " << toplam << "\n";` koy ve ilk üç turu kâğıttakiyle karşılaştır.
