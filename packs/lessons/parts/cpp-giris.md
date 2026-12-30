# Bir programın iskeleti
> Programın yapısı | Programın iskeleti | İlk program | Program akışı | Sözdizimi

C++ programı bir metin dosyasıdır. Bilgisayar onu olduğu gibi anlamaz, önce derleyici denen program onu makine diline çevirir. Her program aşağı yukarı şöyle başlar:

```cpp
#include <iostream>

int main() {
    std::cout << "Merhaba";
    return 0;
}
```

```cikti
Merhaba
```

Satır satır bakalım:

- `#include <iostream>` ekrana yazma ve klavyeden okuma araçlarını programa ekler. Bu satır olmazsa derleyici `std::cout`’un ne olduğunu bilmez.
- `int main()` programın başladığı yerdir. Dosyada kaç satır olursa olsun çalışma hep buradan başlar.
- `{` ve `}` main’in nerede başlayıp nerede bittiğini gösterir. Her açılan parantez kapanmalı.
- `return 0;` "sorunsuz bitti" demektir. main’de yazmasan da olur, derleyici senin yerine ekler.

Komutlar yukarıdan aşağı, birer birer çalışır. Üstteki satır bitmeden alttakine geçilmez.

## Noktalı virgül

Her komut `;` ile biter. Satır sonuna değil, komutun sonuna konur. Bu yüzden `int main()` ve `#include` satırlarında yoktur: onlar komut değildir. Unutunca derleyici hatayı çoğu zaman bir sonraki satırda gösterir, çünkü komutun bitmediğini ancak oraya gelince anlar.

Boşluklar ve satır atlamalar derleyici için önemsizdir. Bütün programı tek satıra yazabilirsin ama okuyamazsın. Parantezin içini dört boşluk içeriden başlatmak bu yüzden alışkanlık olmalı.

# cout ile yazdırmak
> cout | Yazdırma | Ekrana yazdırma | Sayı yazdırma | Çıktı biçimi

`std::cout` ekranı temsil eder, `<<` ise sağındakini oraya gönderir. Oku bir kanal gibi düşün: veri okun gösterdiği yöne akar.

```cpp
std::cout << "Yas: " << 19;
std::cout << " Boy: " << 1.82;
```

```cikti
Yas: 19 Boy: 1.82
```

Burada iki şey görülüyor. Birincisi, tek satırda istediğin kadar `<<` kullanabilirsin. İkincisi, `cout` kendiliğinden ne boşluk koyar ne satır atlar. Boşluk istiyorsan tırnağın içine sen yazarsın.

## Tırnaklı ve tırnaksız

Tırnak içindeki metin aynen yazılır, tırnaksız olan ise hesaplanır:

```cpp
std::cout << "3 + 4" << " = " << 3 + 4;
```

```cikti
3 + 4 = 7
```

Tırnağı unutursan derleyici kelimeyi bir değişken adı sanır ve "tanımlı değil" der.

## Çıktı birebir karşılaştırılır

Yarışma sitelerinde ve bu uygulamada cevabın harf harf karşılaştırılır. `Toplam: 7` istenmişse `toplam 7` yanlış sayılır. Satır sonundaki fazladan boşluk çoğu sitede sorun olmaz, ama büyük küçük harf ve noktalama hep önemlidir. Soruda istenmeyen hiçbir şeyi ("Sonuç:" gibi) ekleme.

# Satırlar ve kaçış işaretleri
> Kaçış işaretleri | Kaçış karakterleri | Kaçış dizileri | Çok satırlı çıktı | Satır sonu | Çizim

Tırnağın içinde ters bölü `\` gelince, ondan sonraki harfle birlikte özel bir anlam taşır. İkisine birlikte kaçış dizisi denir ve ekranda tek karakter olur.

- `\n` alt satıra geçer
- `\t` sekme boşluğu bırakır
- `\"` tırnağın kendisini yazar
- `\\` ters bölünün kendisini yazar

```cpp
std::cout << "Ali\tVeli\n";
std::cout << "\"kod\" yaz\n";
std::cout << "C:\\kod";
```

```cikti
Ali	Veli
"kod" yaz
C:\kod
```

`\"` neden gerekli? Derleyici metnin bittiğini tırnaktan anlar. İçeride düz tırnak yazarsan metin orada biter ve kalan harfler anlamsız kalır.

## \n mi, endl mi?

`std::endl` de satır atlar ama bir iş daha yapar: bekleyen çıktıyı o an ekrana boşaltır. Binlerce satır yazdırırken bu bekletme programı gözle görülür biçimde yavaşlatır. Alışkanlığın `"\n"` olsun.

## Şekil çizmek

Yıldızlarla çizim yaparken her satırı ayrı bir `cout` satırına yaz. Kodun şekli çıktının şekline benzeyince hatayı gözle bulursun:

```cpp
std::cout << "  *\n";
std::cout << " ***\n";
std::cout << "*****\n";
```

```cikti
  *
 ***
*****
```

# Derleme ne yapar?
> Derleme | Uyarılar

Yazdığın `.cpp` dosyasına kaynak kod denir. Derleyici onu okur, kurallara uyuyorsa çalıştırılabilir bir program üretir. Bu uygulamada Çalıştır düğmesi iki işi arka arkaya yapar: önce derler, sonra üretilen programı başlatır.

İki aşamayı ayırmak işine yarar, çünkü hatalar da ikiye ayrılır:

- Derleme sırasında çıkan hatada program hiç oluşmaz. Ekranda programının çıktısını göremezsin.
- Çalışma sırasında çıkan hatada program başlar ama yanlış sonuç verir ya da yarıda çöker.

Kodu değiştirdiğinde eski program kendiliğinden değişmez, yeniden derlemek gerekir.

## Uyarı hata değildir ama oku

Derleyici bazen "bu kurallara uygun ama garip" der. Buna uyarı (warning) denir, program yine de oluşur.

```cpp
int x = 5;
if (x = 3) {
    std::cout << "uc";
}
```

```cikti
uc
```

`x` 5 idi ama ekranda `uc` çıktı. Çünkü tek `=` karşılaştırmaz, `x`’e 3 yazar. Derleyici burada "karşılaştırma mı demek istedin?" diye uyarır. Başlangıçta bütün uyarıları hata gibi düzeltmek seni saatlerce aramaktan kurtarır.

# Derleme hatasını okumak
> Derleme hatası | Hata bulma | Hata türleri

Hata mesajı İngilizce ve uzun olunca korkutucu görünür ama yapısı hep aynıdır:

- hangi satır ve sütun
- `error` ya da `warning`
- neyi beklemiyordu

`main.cpp:5:20: error: expected ';' before 'std'` şunu der: 5. satırın 20. karakterinde `;` bekliyordum, `std` geldi. Yani eksik olan noktalı virgül `std`’den önce, çoğu zaman bir üst satırın sonunda.

## Sıra

- Hep ilk hatadan başla. Tek bir eksik parantez on hata mesajı doğurabilir.
- Gösterilen satırı düzgün buluyorsan bir üst satıra bak.
- Düzelt, yeniden derle, listeye tekrar bak.

## En sık görülenler

- `expected ';'` noktalı virgül unutulmuş
- `was not declared in this scope` ad yanlış yazılmış ya da hiç tanımlanmamış. `cout`’un başında `std::` yoksa da bu çıkar.
- `expected '}' at end of input` açılan bir parantez kapanmamış

## Hatanın üç türü

Derleme hatasında program oluşmaz. Çalışma hatasında program çöker, mesela sıfıra bölünce. Mantık hatasında ise her şey çalışır ama cevap yanlıştır. En zoru sonuncusudur, çünkü derleyici sana hiçbir şey söylemez. Küçük bir örneği kâğıtta elle yapıp programın verdiğiyle karşılaştırarak bulunur.

# Yorumlar
> Yorumlar | Yorum satırı

Derleyicinin görmezden geldiği, yalnızca insanlar için yazılan metne yorum denir.

```cpp
// bu satırın tamamı yorum
int fiyat = 40; // buradan sonrası yorum
/* birden çok
   satıra yayılan yorum */
std::cout << fiyat;
```

```cikti
40
```

`//` satırın sonuna kadar, `/*` ise `*/` görülene kadar sürer. `/* */` iç içe yazılamaz: ilk `*/` yorumu bitirir.

## Ne yazılır?

Kodun zaten söylediğini tekrar etme. `x = x + 1; // x'i 1 artır` hiçbir şey anlatmaz. Neden öyle yaptığını yaz: `// ilk eleman 1 numara`. Bir hafta sonra kendi koduna döndüğünde aradığın şey budur.

## Satırı kapatmak

Yorumun ikinci kullanımı hata aramaktır. Şüphelendiğin satırın başına `//` koyup programı yeniden çalıştırırsın. Sorun kaybolduysa suçlu o satırdır.

Tırnağın içindeki `//` yorum değildir, metnin parçasıdır. `"http://..."` yazınca sorun çıkmamasının sebebi bu.
