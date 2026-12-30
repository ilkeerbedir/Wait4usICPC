# İkili aramanın mantığı
> İkili arama | Fikir | Adımlar | Ön koşul | Hata bulma | Taşma | Sonsuz döngü | Hız turu | Sınırlar

Sözlükte kelime ararken ortadan açar, aradığın önceyse sol yarıya, sonraysa sağ yarıya bakarsın. Her adımda kalanların yarısı elenir: 1 milyar elemanda 30 adım.

Şart: veri sıralı olmalı. Sıralı değilse ortadaki elemana bakmak öteki yarı hakkında hiçbir şey söylemez.

```cpp
vector<int> v = {2, 5, 8, 12, 16, 23};
int x = 12, l = 0, r = (int)v.size() - 1, yer = -1;
while (l <= r) {
    int m = l + (r - l) / 2;
    if (v[m] == x) { yer = m; break; }
    if (v[m] < x) l = m + 1;
    else r = m - 1;
}
cout << yer;
```

```cikti
3
```

`l` ile `r` aranan yerin hâlâ olabileceği aralığı tutar, ikisi de dahil. `v[m]` küçükse m ve solundakiler elenir, o yüzden `m + 1`.

## Üç klasik hata

- `l = m` ya da `r = m` yazmak. İki eleman kalınca aralık küçülmez, döngü sonsuza girer.
- `l < r` ile `l <= r`’yi karıştırmak. Bu yazımda tek eleman kaldığında da bakılması gerekir.
- `(l + r) / 2`. İkisi de milyarlarca olunca toplam int’i aşar. `l + (r - l) / 2` taşmaz.

Emin olmak için kâğıtta tek elemanlı ve iki elemanlı diziyi dene, aranan değer en başta, en sonda ve hiç yokken.

# İlk uygun yeri bulmak
> lower_bound | İlk konum | Sınır bul | Sayma | Sorular | Çok sorulu | Hazır arama | İki dizi | Codeforces tarzı

Çoğu soruda "x nerede?" değil "x’ten küçük olmayan ilk yer nerede?" gerekir. Bunu düşünmenin iyi yolu: dizi önce "hayır"lar sonra "evet"lerden oluşur, sınırı arıyorsun.

```cpp
vector<int> v = {1, 3, 3, 3, 8};
int x = 3, l = 0, r = v.size();
while (l < r) {
    int m = (l + r) / 2;
    if (v[m] >= x) r = m;
    else l = m + 1;
}
cout << l << " " << lower_bound(v.begin(), v.end(), x) - v.begin();
```

```cikti
1 1
```

Burada `r` "evet olduğu bilinen en küçük yer" ve başlangıçta dizinin bir ötesi, yani hiçbiri uymuyorsa cevap n olur. `m` evet ise cevap m olabilir, o yüzden `r = m`, atmayız.

## Hazırlar

- `lower_bound(x)`: x’e eşit ya da büyük ilk yer
- `upper_bound(x)`: x’ten büyük ilk yer
- farkları: kaç tane x var
- `lower_bound(x) - begin`: x’ten küçük kaç eleman var

Son geçen yeri istiyorsan `upper_bound - 1`, ama önce başta olup olmadığını kontrol et.

## Çok soru gelince

Bir kez sırala, sonra her soruya log n ile cevap ver. n ve q 10⁵ ise toplam birkaç milyon adım. "Bu fiyata kaç dükkândan alabilirim?" sorusu `upper_bound(fiyat) - begin` kadar kısadır.

İki dizide de aynı kalıp var: birini sırala, ötekinin her elemanı için diğerinde kaç uygun eş olduğunu say.

# Cevabın üzerinde arama
> Cevabı ara | Cevapta arama | Cevapta ikili arama | Koşul | Kesirli arama | Kesirli

Dizi olmadan da ikili arama yapılır. "En az kaç günde biter?" sorusunda cevabı doğrudan hesaplamak zor, ama "g günde biter mi?" diye sınamak kolaydır. Üstelik g günde bitiyorsa g + 1 günde de biter. Yani cevaplar hayır, hayır, evet, evet diye dizilir ve ilk evet aranır.

Örnek: makineler bir ürünü 3, 2 ve 6 saatte yapıyor. 10 ürün en az kaç saatte çıkar?

```cpp
vector<int> sure = {3, 2, 6};
auto yeter = [&](long long t) {
    long long urun = 0;
    for (int s : sure) urun += t / s;
    return urun >= 10;
};
long long l = 0, r = 100;
while (l < r) {
    long long m = (l + r) / 2;
    if (yeter(m)) r = m;
    else l = m + 1;
}
cout << l;
```

```cikti
12
```

11 saatte 3 + 5 + 1 = 9 ürün çıkıyor, 12 saatte 4 + 6 + 2 = 12.

## Adımlar

- Sorulan sayı neyse onu tahmin değişkeni yap
- `yeter(m)` fonksiyonunu yaz, çoğu zaman tek geçişlik bir sayım
- Hep aynı yönde değiştiğinden emin ol
- `r`’nin kesin yettiği, `l`’nin denenmemiş en küçük değer olduğu bir aralıkla başla

"En küçüğün en büyüğü", "en çoğun en azı" gibi cümleler bu yöntemin işaretidir. En büyük evet aranıyorsa ortayı yukarı yuvarla: `m = (l + r + 1) / 2`, evet ise `l = m`, hayırsa `r = m - 1`.

Cevap kesirliyse `l < r` yerine 100 tur dön, her turda aralık yarıya iner ve duyarlık fazlasıyla yeter.

# Eğik ve döndürülmüş diziler
> Dağ dizisi | Döndürülmüş dizi | Dönmüş dizi | Sıralı tablo | Tablo

İkili arama için dizinin baştan sona sıralı olması şart değil. Gereken tek şey, ortaya bakınca hangi yarıyı atabileceğini bilmek.

## Tepe

Önce artan sonra azalan dizide tepeyi ararken `v[m] < v[m + 1]` ise yokuş yukarı gidiyorsundur, tepe sağdadır:

```cpp
vector<int> v = {1, 4, 7, 9, 6, 2};
int l = 0, r = v.size() - 1;
while (l < r) {
    int m = (l + r) / 2;
    if (v[m] < v[m + 1]) l = m + 1;
    else r = m;
}
cout << l << " " << v[l];
```

```cikti
3 9
```

`m + 1` taşmaz, çünkü `l < r` iken m her zaman r’den küçüktür.

## Döndürülmüş dizi

`4 5 6 7 0 1 2` sıralı bir dizinin döndürülmüş hâlidir. En küçüğünü ararken `v[m] > v[r]` ise kırılma sağdadır, değilse m ya da solundadır. Bir değer ararken de iki yarıdan en az biri düzgün sıralıdır: `v[l] <= v[m]` ise sol yarı sıralı demektir, aranan o aralıktaysa oraya, değilse öteki yarıya git.

## Tablo

Satırları uç uca eklenince sıralı olan n × m tabloda numara `i / m` satır, `i % m` sütundur, tek boyutlu gibi aranır.

Yalnızca satırları ve sütunları kendi içinde sıralıysa sağ üst köşeden başla. Değer büyükse sola, küçükse aşağı git. Her adımda bir satır ya da sütun elenir, toplam n + m adım.
