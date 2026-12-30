# Değişken tanımlamak ve değer vermek
> Tanımlama | Değişken | Atama | Adlandırma | İsim verme

Değişken, bellekte adı olan bir kutudur. Kutunun türü baştan bellidir ve içine yalnızca o türden değer girer.

```cpp
int puan = 10;
puan = puan + 5;
std::cout << puan;
```

```cikti
15
```

İlk satır tanımlamadır: tür, ad, başlangıç değeri. İkinci satır atamadır: kutu zaten var, içi değişiyor. Türü ikinci kez yazmazsın.

## = matematikteki eşit değildir

`puan = puan + 5` matematikte saçma, C++’ta normaldir. Önce sağ taraf hesaplanır, sonuç sol taraftaki kutuya yazılır. Eski değer silinir, geri gelmez.

```cpp
int a = 3;
int b = a;
a = 8;
std::cout << a << " " << b;
```

```cikti
8 3
```

`b = a` iki kutuyu birbirine bağlamaz, o andaki değeri kopyalar. Sonradan `a` değişince `b` aynı kalır.

## Değer vermeden kullanma

`int x;` yazıp içine bir şey koymadan yazdırırsan bellekte ne kaldıysa o çıkar. Bazen 0, bazen anlamsız bir sayı. Tanımlarken değer vermek bu hatayı bitirir.

## Adlar

Harf, rakam ve alt çizgi kullanılır, rakamla başlanmaz, boşluk olmaz. Büyük küçük harf ayrıdır: `Puan` ile `puan` iki farklı değişkendir. `int`, `return` gibi dilin kendi kelimeleri ad olamaz. `x1` yerine `ogrenciSayisi` yazmak birkaç saniye alır, okurken dakikalar kazandırır.

# Hangi türü seçmeliyim?
> Türler | Tür seçimi | Veri tipleri | int | Tam sayılar | bool | string

Tür, kutuya ne konacağını ve onunla ne yapılabileceğini belirler. Başlangıçta bilmen gerekenler bunlar:

- `int` tam sayı, yaklaşık -2 milyar ile 2 milyar arası
- `long long` çok büyük tam sayı, yaklaşık 9 × 10¹⁸’e kadar
- `double` kesirli sayı
- `char` tek karakter, tek tırnakla: `'A'`
- `bool` yalnızca `true` ya da `false`
- `std::string` metin, çift tırnakla: `"Ali"`

```cpp
int yas = 19;
double boy = 1.82;
char sube = 'B';
bool ogrenci = true;
std::string ad = "Ece";
std::cout << ad << " " << yas << " " << boy << " " << sube << " " << ogrenci;
```

```cikti
Ece 19 1.82 B 1
```

Son değere dikkat: `bool` ekranda `true` diye değil 1 diye yazılır, `false` da 0.

## Nasıl seçilir?

Sayılabilen şeyler (kişi, adet, gün) `int`, ölçülen şeyler (boy, ortalama, sıcaklık) `double`. Soruda sayı 2 milyarı geçebiliyorsa `long long`. Telefon numarası rakamlardan oluşur ama onunla toplama yapmazsın, o yüzden metindir.

`double`’ı "her ihtimale karşı" her yerde kullanma. Kesirli sayılar bellekte yaklaşık tutulur, tam sayı ise hep kesindir.

# const ve auto
> const | auto

`const` bir değişkenin başlangıçtan sonra değişmeyeceğini söyler. Değiştirmeye kalkarsan derleyici izin vermez.

```cpp
const int GUN = 7;
int hafta = 3;
std::cout << hafta * GUN;
```

```cikti
21
```

İki faydası var. Kodda çıplak bir 7 görmek yerine adını görürsün. Bir de yanlışlıkla `GUN = 8` yazarsan hata daha program çalışmadan yakalanır. `const` değişkene değeri tanımlarken vermek zorundasın, sonradan veremezsin.

## auto

`auto` türü derleyiciye buldurur. Sağ taraftaki değere bakar ve türü ondan çıkarır:

```cpp
auto adet = 5;
auto oran = 2.5;
std::cout << adet / 2 << " " << oran / 2;
```

```cikti
2 1.25
```

`adet` int, `oran` double oldu. Yani `auto` türsüz değişken değildir, tür bir kez belirlenir ve değişmez. Sağ taraf boş olamaz: `auto x;` derlenmez.

Yeni başlarken türü kendin yaz, hangi türle çalıştığını bilmek öğretir. `auto`’yu ileride adı çok uzun türlerde kullanacaksın. Bir tuzak: `auto toplam = 0;` int olur, büyük toplamda taşar. `long long` istiyorsan açıkça yaz.

# Tam sayılarla hesap
> Hesap | Hesaplama | Tam sayı bölmesi | Tam sayı aritmetiği | Bölüm ve kalan

`+`, `-`, `*` bildiğin gibi çalışır. Bölme farklıdır: iki tam sayı bölünürse sonuç da tam sayıdır, kesir kısmı atılır.

```cpp
std::cout << 17 / 5 << " " << 17 % 5 << " " << 4 / 5;
```

```cikti
3 2 0
```

`/` kaç tam kez sığdığını, `%` geriye ne kaldığını verir. 17 kalemi 5’erli kutulara koyarsan 3 kutu dolar, 2 kalem artar. İkisini birlikte kullanmak çok işe yarar:

```cpp
int dakika = 135;
std::cout << dakika / 60 << " saat " << dakika % 60 << " dakika";
```

```cikti
2 saat 15 dakika
```

## Yuvarlama yok

`4 / 5` 0’dır, 0.8 ya da 1 değil. Kesir atılır, en yakına yuvarlanmaz. Bu yüzden sıra önemlidir:

```cpp
int fiyat = 50;
std::cout << fiyat * 20 / 100 << " " << 20 / 100 * fiyat;
```

```cikti
10 0
```

İkincisinde önce `20 / 100` hesaplandı ve 0 oldu. Tam sayılarla yüzde hesaplarken önce çarp, sonra böl.

## Formülü önce elle dene

Kodu yazmadan soruyu küçük bir sayıyla kâğıtta çöz. Kâğıtta ne yaptıysan adım adım onu yazarsın. Sıfıra bölme programı çökertir, bölenin 0 olup olamayacağına kısıtlardan bak.

# Taşma ve long long
> Taşma | long long | Büyük sayılar

`int` 32 bitlik bir kutudur, en çok 2 147 483 647 alır. Daha büyüğü sığmaz ve sonuç anlamsız bir sayıya, çoğu zaman eksi bir sayıya döner. Buna taşma (overflow) denir. Program hata vermez, sessizce yanlış cevap yazar.

```cpp
long long a = 100000;
std::cout << a * a;
```

```cikti
10000000000
```

Buradaki `a` int olsaydı 10¹⁰ sığmaz ve yanlış sonuç çıkardı.

## Sonucun türü değil, işlemin türü

En sinsi hata şudur: `long long c = x * y;` satırında `x` ile `y` int ise çarpma int olarak yapılır, taşar ve bozuk değer büyük kutuya konur. Çare, çarpanlardan birini büyütmek:

```cpp
int x = 100000, y = 100000;
long long c = 1LL * x * y;
std::cout << c;
```

```cikti
10000000000
```

`1LL`, long long türünde 1 demektir. İşleme o türle başlanınca devamı da öyle sürer.

## Ne zaman gerekir?

Soruyu okuyunca en büyük sonucu tahmin et. n = 10⁵ tane, her biri 10⁹’a kadar sayının toplamı 10¹⁴ eder, int’e sığmaz. Çarpım görünce iki kez düşün. Kararsızsan `long long` kullan, küçük sorularda yavaşlatmaz. `long long` da 9 × 10¹⁸’de biter.

# double ve tür dönüşümü
> double | Kesirli sayılar | Tür dönüşümü | Dönüşüm

Kesirli sonuç istiyorsan işlemin en az bir tarafı `double` olmalı:

```cpp
int toplam = 7, adet = 2;
std::cout << toplam / adet << " " << (double)toplam / adet << " " << toplam / 2.0;
```

```cikti
3 3.5 3.5
```

`(double)toplam` değeri o işlem için double’a çevirir, `toplam` int olarak kalır. `static_cast<double>(toplam)` aynı işin daha uzun yazımıdır. `(double)(toplam / adet)` ise geç kalır: bölme int olarak yapılmış, kesir çoktan gitmiştir, sonuç 3 olur.

## Tersine çevirmek

double’dan int’e geçerken kesir atılır, yuvarlanmaz:

```cpp
double d = 3.99;
int k = d;
std::cout << k << " " << (int)(d + 0.5);
```

```cikti
3 4
```

Pozitif bir sayıyı yuvarlamak için 0.5 ekleyip kesmek bilinen bir yoldur. `<cmath>` içindeki `std::round` da aynı işi görür.

## double yaklaşıktır

0.1 bellekte tam olarak tutulamaz, ona çok yakın bir sayı tutulur. O yüzden `0.1 + 0.2 == 0.3` yanlış çıkar. Kesirli sayıları `==` ile karşılaştırma, farkın çok küçük olup olmadığına bak. Parayla çalışırken lirayı değil kuruşu tam sayı olarak tutmak da aynı dertten kurtarır.

# char bir sayıdır
> char

`char` tek karakter tutar ve tek tırnakla yazılır. Bellekte aslında bir sayı durur, buna karakterin ASCII kodu denir: `'A'` 65, `'a'` 97, `'0'` 48. Harfler ve rakamlar sırayla dizilidir, işe yarayan kısmı da budur.

```cpp
char c = 'A';
std::cout << c << " " << (int)c << " " << (char)(c + 2);
```

```cikti
A 65 C
```

`c + 2` hesabı 67 verir ve int’tir. Harf görmek istiyorsan yeniden `char`’a çevirirsin.

## Rakam karakterini sayıya çevirmek

`'7'` karakteri 7 sayısı değildir, kodu 55’tir. Farkını al:

```cpp
char r = '7';
int sayi = r - '0';
std::cout << sayi + 1;
```

```cikti
8
```

55 - 48 = 7. Aynı fikirle `c - 'a'` harfin alfabedeki sırasını verir, `'a'` için 0, `'c'` için 2. Kodları ezberlemene gerek yok, `'0'` ve `'a'` yazman yeter.

## Karıştırılanlar

`'A'` char, `"A"` ise metindir. `'AB'` diye bir şey yoktur, tek tırnakta tek karakter olur. Türkçe harfler (ş, ğ, ı) tek `char`’a sığmaz, sorularda bu yüzden İngilizce harfler kullanılır.

# İki değişkeni takas etmek
> Takas

`a` ile `b`’nin değerlerini değiştirmek istiyorsun. İlk akla gelen çalışmaz:

```cpp
int a = 3, b = 8;
a = b;
b = a;
std::cout << a << " " << b;
```

```cikti
8 8
```

`a = b` satırında 3 silindi. İkinci satırın `b`’ye verebileceği eski değer artık yok. İki bardağın içindekileri değiştirmek gibi: üçüncü bir bardak gerekir.

```cpp
int a = 3, b = 8;
int gecici = a;
a = b;
b = gecici;
std::cout << a << " " << b;
```

```cikti
8 3
```

Her satırdan sonra üç kutunun değerini yaz:

- `gecici = a` sonrası: a 3, b 8, gecici 3
- `a = b` sonrası: a 8, b 8, gecici 3
- `b = gecici` sonrası: a 8, b 3, gecici 3

Bu izleme yöntemi her programda işe yarar. Takıldığında kâğıda değişken adlarını yazıp her satırdan sonra değerlerini güncelle.

Hazır hâli `std::swap(a, b);`. Sıralama ve dizi ters çevirme sorularında sürekli karşına çıkacak, ama elle nasıl yapıldığını bilmek gerekir. Üç değişkeni kaydırırken de aynı kural geçerli: üzerine yazacağın değeri önce sakla.
