# cin ile okumak
> cin | Girdi okuma | double | long long | string | Hesap | Büyük sayılar

`std::cin >>` klavyeden bir değer okuyup değişkene koyar. Oklar ters döner, çünkü veri bu kez programa doğru akar.

```cpp
int en, boy;
std::cin >> en >> boy;
std::cout << en * boy;
```

```girdi
6 4
```

```cikti
24
```

Değişkeni önce tanımlarsın, sonra okursun. Okumadan önce hesap yaparsan elinde henüz değer yoktur: `int alan = en * boy;` satırı `cin`’den sonra gelmeli.

## Boşluk ve satır fark etmez

`>>` önündeki bütün boşlukları ve satır sonlarını atlar. Girdi `6 4` de olsa alt alta da yazılsa aynı kod okur. Bu yüzden sorudaki sayıların kaçının aynı satırda olduğuna takılmana gerek yok.

## Doğru türe oku

Okuma, değişkenin türüne göre yapılır. 3.75 değerini int’e okursan 3 alınır ve `.75` girdide kalır, sonraki okuma da bozulur. Sayı 2 milyarı geçebiliyorsa `long long` tanımla.

`std::string`’e okurken tek kelime alınır, boşlukta durur:

```cpp
std::string ad;
int yas;
std::cin >> ad >> yas;
std::cout << ad << ", " << yas + 1;
```

```girdi
Ayse 18
```

```cikti
Ayse, 19
```

"Sayı girin:" gibi mesajlar yazdırma. Soruyu değerlendiren program onları cevabının parçası sanır.

# getline ile satır okumak
> getline

`cin >> s` boşlukta durur. "Ada Lovelace" gibi içinde boşluk olan bir satırın tamamını almak için `std::getline` kullanılır:

```cpp
std::string satir;
std::getline(std::cin, satir);
std::cout << "[" << satir << "]";
```

```girdi
Ada Lovelace
```

```cikti
[Ada Lovelace]
```

## cin’den sonra gelen getline

En çok zaman kaybettiren hata budur. `cin >> n` sayıyı alır ama arkasındaki satır sonunu girdide bırakır. Hemen ardından gelen `getline` o satır sonunu görür ve boş metin okuyup geri döner.

Çaresi, araya `std::ws` koymak. Bekleyen boşlukları ve satır sonlarını yutar:

```cpp
int n;
std::string s;
std::cin >> n;
std::getline(std::cin >> std::ws, s);
std::cout << n << ": " << s;
```

```girdi
3
uc kelime var
```

```cikti
3: uc kelime var
```

`std::cin.ignore()` da kullanılır, o tek bir karakter atlar. Satır sonunda görünmeyen bir boşluk varsa `ignore` yetmez, `ws` yeter.

Birkaç kelime okuyacaksan ve sayısı belliyse getline’a hiç gerek yok, `cin >> a >> b` daha kolaydır.

# Karakter okumak
> char

`char`’a okurken `cin` tek karakter alır, yine öndeki boşlukları atlar:

```cpp
char a, b, c;
std::cin >> a >> b >> c;
std::cout << c << b << a;
```

```girdi
x  yz
```

```cikti
zyx
```

Aradaki iki boşluk hiç okunmadı. Girdi `xyz` de olsa sonuç aynıdır.

## Araya sıkışmış işaretler

`14:35` gibi bir saatte sayıların arasında `:` var. İşareti bir `char`’a okuyup kullanmadan geçersin:

```cpp
int saat, dakika;
char isaret;
std::cin >> saat >> isaret >> dakika;
std::cout << saat * 60 + dakika;
```

```girdi
14:35
```

```cikti
875
```

`cin >> saat` rakam olmayan karakteri görünce durur, `:` sırada bekler ve `isaret`’e gider. `12/05/2026`, `3x4`, `5+7` hep bu kalıpla okunur.

## Boşluğu da okumak istersen

`cin >> c` boşluğu atladığı için boşluk karakteri hiç gelmez. Gerekiyorsa `std::cin.get(c)` bir sonraki karakteri ne olursa olsun alır, satır sonu dahil. Çoğu soruda satırı `getline` ile okuyup harflerine bakmak daha rahattır.

# Çıktıyı biçimlendirmek
> Biçim | setprecision | Çıktı formatı | setw | setfill | cout

Soru "virgülden sonra 2 basamak" diyorsa `<iomanip>` başlığındaki iki araç gerekir:

```cpp
double x = 3.14159;
std::cout << x << "\n";
std::cout << std::fixed << std::setprecision(2) << x << " " << 5.0;
```

```cikti
3.14159
3.14 5.00
```

`std::fixed` "virgülden sonraki basamakları say" der, `setprecision(2)` kaç tane olduğunu söyler. `fixed` olmadan `setprecision(2)` toplam 2 anlamlı basamak yazar ve 3.1 çıkar. İkisi bir kez yazılınca programın sonuna kadar geçerli kalır.

Yazdırırken son basamak yuvarlanır, değişkenin içindeki değer değişmez.

## Hizalamak

`std::setw(5)` yalnızca kendinden sonraki değeri en az 5 karakter genişliğinde yazar, boş kalan yeri soldan doldurur. `std::setfill('0')` doldurma karakterini değiştirir:

```cpp
int s = 9, d = 5;
std::cout << std::setw(4) << s << "|\n";
std::cout << std::setfill('0') << std::setw(2) << s << ":" << std::setw(2) << d;
```

```cikti
   9|
09:05
```

`setw` her değer için yeniden yazılır, `setfill` kalıcıdır. Saat ve sıra numarası sorularının hepsi bu iki satırla çözülür.

# Hızlı okuma ve girdi hataları
> Hız | Hata bulma

Yüz binlerce sayı okurken `cin` yavaş kalabilir. main’in başına iki satır eklenir:

```cpp
#include <iostream>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    long long toplam = 0, x;
    int n;
    std::cin >> n;
    for (int i = 0; i < n; ++i) {
        std::cin >> x;
        toplam += x;
    }
    std::cout << toplam << "\n";
}
```

```girdi
4
10 20 30 40
```

```cikti
100
```

İlki C ile C++ giriş çıkışını eşlemeyi kapatır, ikincisi her okumadan önce ekranın boşaltılmasını önler. Bunları kullanınca `scanf` ve `printf` ile karıştırma. Çok satır yazarken de `std::endl` yerine `"\n"` kullan.

## Okuma sessizce bozulur

Sayı beklenen yerde harf gelirse `cin` hata durumuna geçer. Program durmaz, ama ondan sonraki hiçbir okuma çalışmaz ve değişkenler 0 kalır. Çıktın anlamsız biçimde hep 0 ise şunlara bak:

- Değişkenleri sorudaki sırayla mı okuyorsun?
- Türler girdiye uyuyor mu? Kesirli sayı int’e okunuyor olabilir.
- Okların yönü doğru mu? `cin` ile `>>`, `cout` ile `<<` kullanılır.
- Okumadan önce hesap yapıyor olabilir misin?

En hızlı kontrol, okuduğun değerleri hemen ekrana yazdırmaktır. Doğru okuduğunu görünce o satırı silersin.
