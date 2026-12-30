# Dört işlem ve karışık türler
> Aritmetik | Hesap | Matematik | Kareler | Mutlak fark | Tür karışımı | Bölme

`+ - * /` işlemlerinin sonucu, iki tarafın türüne bağlıdır. İki `int` arasında bölme kesri atar. Taraflardan biri `double` ise öteki de o işlem için double’a çevrilir.

```cpp
std::cout << 9 / 2 << " " << 9 / 2.0 << " " << 9 / 2 * 2.0;
```

```cikti
4 4.5 8
```

Üçüncüsü şaşırtır: soldan sağa gidilir, önce `9 / 2` int olarak 4 olur, sonra 2.0 ile çarpılır. Tür dönüşümü bütün satıra değil, tek tek işlemlere uygulanır.

## Kare ve kök

C++’ta `x^2` kare almaz, `^` bambaşka bir bit işlemidir. Kare için `x * x` yaz. Kök için `<cmath>` içindeki `std::sqrt(x)` vardır, sonucu double’dır.

## İki sayının farkı

Hangisinin büyük olduğunu bilmiyorsan fark eksi çıkabilir. Uzaklık soruluyorsa mutlak değer alınır:

```cpp
int a = 4, b = 11;
std::cout << a - b << " " << std::abs(a - b);
```

```cikti
-7 7
```

`std::abs` için `<cstdlib>` ya da `<cmath>` eklenir. Küçük ve büyüğü hazır veren `std::min(a, b)` ile `std::max(a, b)` ise `<algorithm>` içindedir. `max(a, b) - min(a, b)` de aynı farkı verir.

# Kalan ne işe yarar?
> Kalan | Modulo | Tam bölünme | Sıfırla bitiş | Zaman

`a % b`, `a`’yı `b`’ye böldüğünde artan kısımdır ve her zaman 0 ile `b - 1` arasındadır (`a` eksi değilse). Tek bir işaret olmasına rağmen soruların şaşırtıcı bir kısmı bununla çözülür.

- `n % 2 == 0` çift mi?
- `n % k == 0` `k`’ye tam bölünüyor mu?
- `n % 10` son rakam. 0 ise sayı sıfırla bitiyor.
- `n % 7` haftanın günü gibi başa dönen şeyler

## Başa dönmek

Saat 22’den 5 saat sonrası 27 değil 3’tür. `%` tam bunu yapar:

```cpp
int saat = 22;
std::cout << (saat + 5) % 24 << " " << (saat - 23 + 24) % 24;
```

```cikti
3 23
```

Geriye giderken bir incelik var: C++’ta `-1 % 24` sonucu 23 değil -1’dir, kalan bölünenin işaretini alır. O yüzden kalanı almadan önce `+ 24` eklenir.

## Sıraları 0’dan saymak

`n` kişi halka biçiminde dizilmişse ve 0’dan numaralanmışsa `i`’nin sağındaki `(i + 1) % n`’dir. Son kişiden sonra kendiliğinden 0’a döner. Numaralar 1’den başlıyorsa önce 1 çıkar, hesabı yap, sonra 1 ekle.

`%` yalnızca tam sayılarla çalışır ve bölen 0 olursa program çöker.

# Sayıyı rakamlarına ayırmak
> Rakamlar

İki işlem yeter: `% 10` son rakamı verir, `/ 10` son rakamı siler.

```cpp
int n = 472;
std::cout << n % 10 << " " << n / 10 % 10 << " " << n / 100;
```

```cikti
2 7 4
```

`n / 10` 47 eder, onun da son rakamı 7. Üç basamaklı bir sayı için bu üç ifade ezberlenir: birler, onlar, yüzler.

## Yeniden birleştirmek

Rakamları ters sırayla dizmek istersen basamak değerleriyle çarparsın:

```cpp
int n = 472;
int birler = n % 10, onlar = n / 10 % 10, yuzler = n / 100;
std::cout << birler * 100 + onlar * 10 + yuzler;
```

```cikti
274
```

Sayı 470 olsaydı sonuç 74 çıkardı, `074` değil. Sayıların başındaki sıfır yoktur. Soru sıfırı da istiyorsa rakamları sayı yapmadan ayrı ayrı yazdırman gerekir.

Kaç basamak olduğu belli değilse aynı iki işlem döngüyle tekrarlanır. Onu döngüler konusunda göreceksin. Eksi sayılarda `% 10` eksi rakam verir, önce `std::abs` al.

# Yukarı yuvarlayarak bölmek
> Yukarı yuvarlama

23 kişi 5’er kişilik arabalara binecek, kaç araba gerekir? `23 / 5` 4 eder ama 3 kişi dışarıda kalır. Cevap 5. Bu soru tipinde bölümü yukarı yuvarlamak gerekir.

```cpp
int kisi = 23, k = 5;
std::cout << kisi / k << " " << (kisi + k - 1) / k << " " << (20 + k - 1) / k;
```

```cikti
4 5 4
```

`(a + b - 1) / b` neden çalışır? Artan varsa `b - 1` eklemek bölümü bir sonraki tam sayıya taşır. Artan yoksa (20 kişi) eklenen miktar bir araba daha doldurmaya yetmez ve sonuç aynı kalır.

Koşul bilen biri şunu da yazabilir: `a / b + (a % b != 0)`. Karşılaştırma doğruysa 1, yanlışsa 0 sayılır.

## Soruda nasıl tanırsın?

"En az kaç kutu / sefer / gün gerekir?" cümlesi neredeyse her zaman yukarı yuvarlamadır. "En çok kaç tam kutu dolar?" ise düz bölmedir. `std::ceil(a / b)` yazmak işe yaramaz, çünkü `a / b` int ise kesir zaten gitmiştir. Büyük sayılarda double da hata yapabildiği için tam sayı formülü daha güvenlidir.

# İşlem önceliği
> Öncelik | İşlem önceliği

Birden çok işlem yan yana gelince sıra şöyledir, üstteki önce yapılır:

- parantez
- `!`, eksi işareti, `++`, `--`
- `*`, `/`, `%`
- `+`, `-`
- `<`, `<=`, `>`, `>=`
- `==`, `!=`
- `&&`
- `||`
- `=`, `+=` ve benzerleri

Aynı sıradakiler soldan sağa yapılır.

```cpp
std::cout << 2 + 3 * 4 << " " << (2 + 3) * 4 << " " << 20 / 2 * 5 << " " << 20 / (2 * 5);
```

```cikti
14 20 50 2
```

`20 / 2 * 5` ifadesini kâğıtta kesir çizgisiyle 20 / 10 sanmak kolaydır. Bilgisayar soldan başlar: 10, sonra 50.

## Üç klasik hata

- Ortalama: `a + b / 2` yalnızca `b`’yi böler. Doğrusu `(a + b) / 2`.
- Yazdırma: `std::cout << a > b;` derlenmez, çünkü `<<` karşılaştırmadan önce gelir. `(a > b)` diye paranteze al.
- Mantık: `a || b && c` ifadesinde `&&` önce yapılır.

Tabloyu ezberlemek zorunda değilsin. Emin olmadığın yere parantez koy, kimse fazladan parantezden zarar görmedi.

# Kısa yazımlar ve ++
> Atama işlemleri | Bileşik atama | Kısa yazım | Artırma | ++

Bir değişkeni kendi değerinden yola çıkarak değiştirmek o kadar sık yapılır ki kısaltması vardır:

- `x += 5` şu demek: `x = x + 5`
- `x -= 2`, `x *= 3`, `x /= 4`, `x %= 10` aynı mantık
- `++x` şu demek: `x = x + 1`
- `--x` bir azaltır

```cpp
int x = 10;
x += 5;
x *= 2;
x %= 7;
++x;
std::cout << x;
```

```cikti
3
```

Adımlar: 15, 30, 2, 3.

`x *= 2 + 3` yazarsan sağ taraf önce bütün olarak hesaplanır, yani `x = x * 5` olur.

## ++x ile x++ farkı

Tek başına satırda ikisi aynıdır. Fark, sonucu aynı satırda kullanınca çıkar: `++x` önce artırır sonra değeri verir, `x++` önce eski değeri verir sonra artırır.

```cpp
int a = 5, b = 5;
std::cout << ++a << " " << b++ << " " << a << " " << b;
```

```cikti
6 5 6 6
```

Bir değişkeni aynı ifade içinde hem artırıp hem başka yerde kullanma, örneğin `x = x++ + 1`. Okuması zordur ve kolayca yanlış anlaşılır. `++`’yı kendi satırına yaz.

# Karşılaştırma ve mantık
> Karşılaştırma | Mantık | Mantık operatörleri | Kısa devre

Karşılaştırma bir soru sorar, cevabı `bool`’dur: `true` (1) ya da `false` (0).

- `==` eşit mi, `!=` farklı mı
- `<`, `<=`, `>`, `>=`

Cevapları birleştirmek için üç işaret var: `&&` ikisi de doğru mu, `||` en az biri doğru mu, `!` tersi.

```cpp
int yas = 16;
bool ogrenci = true;
std::cout << (yas >= 18) << (yas >= 12 && yas < 18) << (yas < 7 || ogrenci) << !ogrenci;
```

```cikti
0110
```

## Zincir yazılmaz

Matematikteki `0 < x < 10` C++’ta derlenir ama yanlış çalışır. Önce `0 < x` hesaplanır, sonucu 0 ya da 1 olur, bu da her zaman 10’dan küçüktür. Doğrusu `0 < x && x < 10`.

## Kısa devre

`&&`’ın solu yanlışsa sağına hiç bakılmaz, sonuç zaten yanlıştır. `||`’da sol taraf doğruysa sağ atlanır. Bu, koruma amacıyla kullanılır:

```cpp
int a = 10, b = 0;
std::cout << (b != 0 && a / b > 2);
```

```cikti
0
```

`a / b` hesaplanmadı, yoksa program sıfıra bölmekten çökerdi. Sıra önemli: önce güvenlik kontrolü, sonra tehlikeli işlem.

`!(a && b)` ile `!a || !b` aynı şeydir. Karmaşık bir "değil" ifadesini açarken bu kural işine yarar.

# Bit işlemleri
> Bit işlemleri

Bilgisayar sayıları ikilik tabanda, yani 0 ve 1’lerle tutar. 13 sayısı `1101`’dir: 8 + 4 + 1. Bit işlemleri bu 0 ve 1’lere tek tek uygulanır.

- `a & b` ikisinde de 1 olan yerler 1 kalır
- `a | b` en az birinde 1 olan yerler 1 olur
- `a ^ b` farklı olan yerler 1 olur (özel veya, XOR)
- `a << k` bitleri `k` yer sola kaydırır, 2ᵏ ile çarpmak gibidir
- `a >> k` sağa kaydırır, 2ᵏ’ye bölmek gibidir

```cpp
int a = 13, b = 6;
std::cout << (a & b) << " " << (a | b) << " " << (a ^ b) << " " << (1 << 5) << " " << (a >> 1);
```

```cikti
4 15 11 32 6
```

`1101 & 0110 = 0100`, yani 4. Kâğıtta alt alta yazınca hemen görünür.

## Ne işe yarar?

- `n & 1` tek sayılarda 1’dir.
- `n >> k & 1` sayının `k`. bitini verir.
- `x ^ x` her zaman 0’dır. Bu yüzden herkesin çift, tek kişinin yalnız olduğu bir listede bütün sayıları `^` ile birleştirirsen geriye yalnız olan kalır.

`&` ile `&&`’ı karıştırma. İlki sayıların bitlerine bakar, ikincisi iki koşulu birleştirir. Bit işaretlerinin önceliği düşüktür, `(a & 1) == 0` yazarken paranteze ihtiyacın var.
