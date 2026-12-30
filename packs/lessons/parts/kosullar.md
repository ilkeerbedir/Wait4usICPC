# if ve else
> if | if else | Karşılaştırma | Karar | Seçim | Kapsam | Koşul ve hesap | Hesap ve koşul | İşaret

Şimdiye kadar her satır çalışıyordu. `if`, bir bölümün yalnızca koşul doğruysa çalışmasını sağlar. `else` ise tam tersi durumda çalışır, ikisinden yalnızca biri işler.

```cpp
int puan;
std::cin >> puan;
if (puan >= 50) {
    std::cout << "gecti";
} else {
    std::cout << "kaldi, eksik: " << 50 - puan;
}
```

```girdi
42
```

```cikti
kaldi, eksik: 8
```

`else` zorunlu değildir. `else`’in yanına koşul yazılmaz, "yukarıdaki tutmadıysa" demek zaten yeter.

## Önce hesapla, sonra karar ver

Koşulun içine uzun ifade yazmak yerine sonucu bir değişkene koy. `if (toplam > 100)` okunur, `if (a * 3 + b * 5 - 10 > 100)` okunmaz.

## Üç tuzak

- `if (x = 5)` karşılaştırma değil atamadır ve hep doğru sayılır. Karşılaştırma `==`.
- `if (x > 5);` satırındaki noktalı virgül koşulu orada bitirir, alttaki blok her zaman çalışır.
- Süslü parantezsiz `if` yalnızca bir sonraki satırı kapsar. İkinci satırı eklediğinde o satır koşulsuz çalışır.

Blok içinde tanımlanan değişken blok bitince yok olur. Sonra da lazım olacaksa `if`’ten önce tanımla, içeride değerini ver.

# else if zinciri
> else if | Çok dal | Koşul sırası | Aralıklar | Durumlar

İkiden çok durum varsa koşullar zincir gibi dizilir. Yukarıdan aşağı bakılır, ilk doğru olan çalışır, gerisi atlanır.

```cpp
int puan = 78;
if (puan >= 85) {
    std::cout << "A";
} else if (puan >= 70) {
    std::cout << "B";
} else if (puan >= 50) {
    std::cout << "C";
} else {
    std::cout << "F";
}
```

```cikti
B
```

İkinci koşulda `puan < 85` yazmadık. Oraya gelindiyse ilk koşul zaten tutmamıştır, yani puanın 85’ten küçük olduğu bellidir.

## Sıra değişirse

Zinciri `puan >= 50` ile başlatsaydın 78 de 95 de `C` alırdı, çünkü ilk doğru koşulda durulur. Kural: en dar koşul en üste. Büyükten küçüğe `>=`, küçükten büyüğe `<` ile gitmek bunu kendiliğinden sağlar.

## Zincir mi, ayrı ayrı if mi?

Yalnızca biri çalışsın istiyorsan `else if`. Her biri birbirinden bağımsızsa ayrı `if`’ler yaz: "3’e bölünüyorsa Fiz yaz, 5’e bölünüyorsa Buz yaz" sorusunda 15 için ikisi de çalışmalı.

Bitirince sınır değerleri dene: 85, 84, 70, 69. Hatalar ortada değil hep sınırdadır.

# Koşulları birleştirmek
> Mantık | Mantık operatörleri | && | Aralık | Uç durumlar | Hata bulma | Kombinasyon

`&&` "ve", `||` "veya", `!` "değil" demektir. En çok aralık kontrolünde kullanılır:

```cpp
int x = 7;
if (x >= 1 && x <= 10) std::cout << "aralikta ";
if (x < 1 || x > 10) std::cout << "disarida ";
if (!(x == 7)) std::cout << "yedi degil";
```

```cikti
aralikta 
```

Aralığın dışında olmanın tersi "ve" değil "veya" ile yazılır. Bir sayı aynı anda hem 1’den küçük hem 10’dan büyük olamaz, `x < 1 && x > 10` hiçbir zaman doğru olmaz.

## Türkçeden koda çeviri

- "a ya da b, 5’e eşitse" şöyle yazılır: `a == 5 || b == 5`. `a || b == 5` derlenir ama başka şey sorar: "a sıfırdan farklı mı ya da b 5 mi".
- "İkisi de çiftse": `a % 2 == 0 && b % 2 == 0`
- "En az biri": `||`. "Yalnızca biri": iki bool’un farklı olması, `p != q`.

## Karıştırınca parantez

`a && b || c` yazınca `&&` önce yapılır. Kastettiğin buysa bile parantez koy, okuyan düşünmek zorunda kalmaz.

Koşul yanlış çalışıyorsa parçalarını tek tek yazdır: `std::cout << (x >= 1) << (x <= 10);`. Hangi parçanın beklediğin gibi olmadığını hemen görürsün. 0, eksi sayılar ve eşitlik durumu denenecek ilk değerlerdir.

# Kalana göre karar
> Kalan ile koşul | Kalan | Bölünebilme | Tek çift | Tarih | Saat

`n % k == 0` cümlesi "`n`, `k`’ye tam bölünüyor mu?" diye sorar. Koşullarda en çok gördüğün kalıp budur.

```cpp
int n = 15;
if (n % 3 == 0 && n % 5 == 0) std::cout << "ikisine de";
else if (n % 3 == 0) std::cout << "yalnizca 3";
else if (n % 5 == 0) std::cout << "yalnizca 5";
else std::cout << "hicbirine";
```

```cikti
ikisine de
```

İkisine birden bölünme durumu en üstte. Alta yazsaydın ilk koşul onu yutardı.

## Tek çift

Tek sayı kontrolünü `n % 2 == 1` diye yazma. Eksi tek sayılarda kalan -1 çıkar. `n % 2 != 0` her zaman doğru çalışır. Bir de şunu bil: iki sayının toplamı, ikisi de tek ya da ikisi de çiftse çifttir.

## Artık yıl

4’e bölünenler artık yıldır, 100’e bölünenler değildir, 400’e bölünenler yine artıktır. Cümle uzun ama koda birebir çevrilir:

```cpp
int yil = 1900;
bool artik = (yil % 4 == 0 && yil % 100 != 0) || yil % 400 == 0;
std::cout << (artik ? "artik" : "degil");
```

```cikti
degil
```

Saat ve tarih sorularında hesaplamadan önce her şeyi tek birime çevir: saati dakikaya, ayı güne. Karşılaştırma tek sayıya iner.

# Üç sayı ve sıralama
> Üç sayı | Min | Sıralama

Üç sayının en büyüğünü bulurken bütün ihtimalleri yazmaya kalkışma. Bir aday tut, daha iyisini görünce değiştir:

```cpp
int a = 4, b = 9, c = 6;
int enBuyuk = a;
if (b > enBuyuk) enBuyuk = b;
if (c > enBuyuk) enBuyuk = c;
std::cout << enBuyuk;
```

```cikti
9
```

Bu yöntem 3 sayı için de 3 milyon sayı için de aynıdır. Hazır hâli `std::max({a, b, c})`, süslü paranteze dikkat, `<algorithm>` ister.

## Ortadaki

En büyüğü ve en küçüğü biliyorsan ortadakini aramana gerek yok: `a + b + c - enBuyuk - enKucuk`.

## Üç takasla sıralama

Komşuları karşılaştırıp yanlış sıradaysa takas et:

```cpp
int a = 8, b = 3, c = 5;
if (a > b) std::swap(a, b);
if (b > c) std::swap(b, c);
if (a > b) std::swap(a, b);
std::cout << a << " " << b << " " << c;
```

```cikti
3 5 8
```

İlk iki satır en büyüğü sona taşır, üçüncüsü kalan ikisini düzeltir. Üçgen ve dik üçgen sorularında önce sıralamak koşulları üçte bire indirir: kenarlar sıralıysa `a + b > c` tek başına yeter.

Eşitlik durumlarını unutma. İki sayı aynıysa cevabın ne olması gerektiğini sorudan kontrol et.

# switch ve ?:
> switch | Üçlü operatör | Üçlü işleç | Koşul operatörü

Tek bir değişkeni sabit değerlerle karşılaştırıyorsan `switch` uzun bir `else if` zincirinden daha okunaklıdır:

```cpp
int gun = 6;
switch (gun) {
    case 1: std::cout << "pazartesi"; break;
    case 6:
    case 7: std::cout << "hafta sonu"; break;
    default: std::cout << "hafta ici";
}
```

```cikti
hafta sonu
```

`break` olmazsa program bir sonraki `case`’e düşer ve onu da çalıştırır. Bazen bu istenir: 6 ile 7 aynı satırı paylaşıyor. Çoğu zaman ise unutulmuş `break` hatadır. `default` hiçbiri tutmazsa çalışır.

`switch` yalnızca tam sayı, `char` ve `enum` ile kullanılır. Aralık (`puan > 50`) ve metin yazılamaz.

## Üçlü işleç

`koşul ? doğruysa : yanlışsa` küçük bir if else’tir ama bir değer üretir. Bu yüzden atama ya da yazdırma içinde kullanılabilir:

```cpp
int n = 1;
int buyuk = n > 5 ? n : 5;
std::cout << buyuk << " " << n << (n == 1 ? " item" : " items");
```

```cikti
5 1 item
```

`cout` içinde parantezsiz yazma, `<<` daha önce işlenir ve derleme hatası çıkar. İç içe iki üçlü işleç yazacaksan dur ve if kullan.

# İç içe if ve harf kontrolü
> İç içe if | Oyun | Metin karşılaştırma | Harfler | Harf

Bir sorunun cevabı ancak başka bir sorunun cevabına bağlıysa `if` içine `if` yazılır:

```cpp
int yas = 20;
bool ehliyet = false;
if (yas >= 18) {
    if (ehliyet) std::cout << "surebilir";
    else std::cout << "once ehliyet al";
} else {
    std::cout << "yasi tutmuyor";
}
```

```cikti
once ehliyet al
```

Parantezsiz yazarsan `else` kendine en yakın `if`’e bağlanır, girintinin nasıl göründüğü önemsizdir. Bu yüzden iç içe yazarken süslü parantezi hiç atlama. İki seviyeden derine iniyorsan koşulları `&&` ile birleştirmeyi dene.

## Harfler

`char` aslında sayı olduğu için karşılaştırılabilir. Harfler sırayla dizildiğinden aralık kontrolü yeter:

```cpp
char c = 'g';
if (c >= 'a' && c <= 'z') std::cout << "kucuk harf";
else if (c >= 'A' && c <= 'Z') std::cout << "buyuk harf";
else if (c >= '0' && c <= '9') std::cout << "rakam";
else std::cout << "baska";
```

```cikti
kucuk harf
```

Metinler de `==` ile karşılaştırılır: `if (s == "evet")`. Büyük küçük harf farklıdır, `"Evet"` buna eşit değildir.

Taş kâğıt makas gibi oyunlarda dokuz ihtimali tek tek yazmak yerine önce eşitliği, sonra kazandığın üç durumu yaz. Kalan her şey kaybetmektir.

# Koordinat ve tahta soruları
> Koordinat | Dikdörtgen | Köşeler | Satranç | Codeforces tarzı

Bu sorular uzun görünür ama kâğıda çizince birkaç karşılaştırmaya iner.

## Dikdörtgenin içinde mi?

Bir nokta, `x` iki kenarın arasındaysa ve `y` iki kenarın arasındaysa içeridedir. Dört karşılaştırma, hepsi `&&` ile:

```cpp
int x = 3, y = 5;
int x1 = 1, y1 = 2, x2 = 6, y2 = 5;
bool icinde = x1 <= x && x <= x2 && y1 <= y && y <= y2;
bool kenarda = icinde && (x == x1 || x == x2 || y == y1 || y == y2);
std::cout << icinde << kenarda;
```

```cikti
11
```

Kenar dahil mi değil mi, `<=` ile `<` arasındaki farkı bu belirler. Soruda "kesin içinde" geçiyorsa `<`.

## Satranç tahtası

Karelerin rengi satır ile sütunun toplamına bağlıdır: `(s + k) % 2` aynı olan kareler aynı renktedir. Taşların gidebilmesi de farklarla yazılır:

- kale: `s1 == s2 || k1 == k2`
- fil: `abs(s1 - s2) == abs(k1 - k2)`
- at: farklardan biri 1, öteki 2, yani çarpımları 2

## Codeforces’ta kolay sorular

Uzun bir hikâyenin arkasında çoğu zaman tek bir `if` vardır. Hikâyeyi bırak, girdi olarak hangi sayıların geldiğine ve çıktının neye bağlı olduğuna bak. Örneklerden biri beklediğin gibi değilse cümleyi yanlış anlamışsındır. Karpuz sorusunda `n` çift olduğu hâlde 2 için cevabın "NO" olması bunun ünlü örneğidir: parçalar sıfır olamaz.
