# Dinamik programlamaya giriş
> Fikir | Hatırlama | Sıra | Geçiş | Yönü seçmek | Karmaşıklık | Tek boyut | Hız turu | Codeforces tarzı

Dinamik programlama (DP), büyük sorunun cevabını küçük hâllerinin cevaplarından kurup her birini yalnızca bir kez hesaplamaktır. Adı korkutucu, fikri basit: tabloyu doldur.

Dört soruya cevap verince kod kendiliğinden çıkar:

- Durum: `dp[i]` neyin cevabı? Bunu tam bir cümleyle yaz.
- Geçiş: `dp[i]` öncekilerden nasıl bulunur?
- Başlangıç: hangi değerler baştan belli?
- Sıra: `dp[i]` hesaplanırken ihtiyaç duyulanlar hazır mı?

Örnek: her adımda n’yi 1 azaltabilir, çiftse 2’ye, üçe bölünüyorsa 3’e bölebilirsin. 1’e en az kaç adımda inersin? Durum cümlesi: `dp[i]`, i’den 1’e en az adım.

```cpp
int n = 10;
vector<int> dp(n + 1);
for (int i = 2; i <= n; ++i) {
    dp[i] = dp[i - 1] + 1;
    if (i % 2 == 0) dp[i] = min(dp[i], dp[i / 2] + 1);
    if (i % 3 == 0) dp[i] = min(dp[i], dp[i / 3] + 1);
}
cout << dp[n];
```

```cikti
3
```

10, 9, 3, 1. Hemen ikiye bölmek (10, 5, 4, 2, 1) 4 adım sürerdi. Açgözlü seçim burada yanılıyor, DP ise bütün seçenekleri deniyor.

## İki yazım

Yukarıdaki tablo küçükten büyüğe doluyor. Aynısı özyinelemeyle de yazılır: fonksiyonu yaz, sonucu sakla, ikinci kez sorulursa saklananı ver. İlk DP’lerinde özyinelemeyle başlamak daha kolaydır, sırayı düşünmezsin.

Süre: durum sayısı çarpı durum başına iş. 10⁵ durum ve her birinde 3 seçenek 3 × 10⁵ adımdır.

# Doğrusal DP
> Doğrusal | Al ya da alma | Yol sayma | Sayma | En az maliyet | Kod çözme | Pencere ile

Dizide soldan sağa gidip her elemanda küçük bir karar verdiğin sorular. Yan yana iki evden birden alınamıyorsa her evde iki seçenek var: almıyorsam öncekinin sonucu, alıyorsam iki öncekinin sonucu artı bu ev.

```cpp
vector<int> v = {5, 1, 2, 10, 6, 2};
vector<int> dp(v.size() + 1);
dp[1] = v[0];
for (int i = 2; i <= (int)v.size(); ++i) dp[i] = max(dp[i - 1], dp[i - 2] + v[i - 1]);
cout << dp.back();
```

```cikti
17
```

`dp[i]` ilk i evden alınabilecek en çok para. `dp` bir uzun, `dp[0] = 0` hiç ev yok demek. Numara kayması yüzünden elemana `v[i - 1]` diye bakılıyor.

Yalnızca son iki değer kullanıldığı için tablo yerine iki değişken de yeter.

## Sayma

"Kaç farklı biçimde?" sorusunda `max` yerine toplama gelir ve başlangıç 1 olur: boş hâl tek bir biçimdir. Sonuç hızla büyüdüğü için çoğu zaman 10⁹ + 7’ye göre kalan istenir, her toplamadan sonra `% MOD` al.

## Birden çok önceki

Geçişte son k durumun en iyisi gerekiyorsa her birine bakmak n · k eder. k büyükse son k değerin en büyüğünü `deque` ile taşı.

## Durum cümlesi iki türlü olabilir

"İlk i elemanın en iyisi" ile "tam i’de biten en iyi" farklı şeylerdir. İkincisinde cevap `dp.back()` değil bütün `dp`’nin en iyisidir.

# Sırt çantası
> Sırt çantası | Para üstü | Bölme

Kapasitesi W olan çantaya, ağırlığı ve değeri belli eşyalardan en değerli seçimi koymak. "Değer bölü ağırlık" oranına göre almak yanlış sonuç verebilir, çünkü eşyalar bölünmez.

`dp[w]`: w kiloluk yerle elde edilen en büyük değer. Eşyalar tek tek gelir:

```cpp
vector<pair<int, int>> esya = {{3, 4}, {4, 5}, {2, 3}};
int W = 6;
vector<int> dp(W + 1);
for (auto [a, d] : esya)
    for (int w = W; w >= a; --w) dp[w] = max(dp[w], dp[w - a] + d);
cout << dp[W];
```

```cikti
8
```

## Neden büyükten küçüğe?

`dp[w - a]` bu eşya eklenmeden önceki değer olmalı. Küçükten büyüğe gidersen `dp[w - a]` çoktan bu eşyayla güncellenmiştir ve aynı eşya ikinci kez alınmış olur.

Her eşyadan sınırsız varsa istediğin tam da budur: döngüyü küçükten büyüğe çevir, gerisi aynı kalır.

## Aynı kalıp

- Para üstü en az kaç para: `dp[0] = 0`, ötekiler "imkânsız" (çok büyük bir sayı), `min`
- Para üstü kaç yoldan: `dp[0] = 1`, toplama. Paralar dış döngüde olursa sıra önemsiz, içte olursa 1 + 2 ile 2 + 1 ayrı sayılır.
- Diziyi eşit ikiye böl: toplam tekse olmaz, çiftse "toplam / 2 elde edilir mi" diye `bool` ile

Süre eşya sayısı × kapasite. Kapasite 10⁹ ise bu yöntem olmaz, değerler küçükse tabloyu değere göre kur.

# Izgara üzerinde DP
> Izgara | İki boyut | Tablo

Yalnızca sağa ve aşağı gidiliyorsa bir hücreye iki yerden gelinir: üstten ya da soldan. En ucuz yol için ikisinin küçüğünü al, hücrenin kendisini ekle.

```cpp
vector<vector<int>> t = {{1, 3, 1}, {1, 5, 1}, {4, 2, 1}};
int n = 3, m = 3;
vector<vector<int>> dp(n, vector<int>(m));
for (int s = 0; s < n; ++s)
    for (int k = 0; k < m; ++k) {
        int en = 1e9;
        if (s == 0 && k == 0) en = 0;
        if (s > 0) en = min(en, dp[s - 1][k]);
        if (k > 0) en = min(en, dp[s][k - 1]);
        dp[s][k] = en + t[s][k];
    }
cout << dp[n - 1][m - 1];
```

```cikti
7
```

Satır satır doldurunca üst ve sol komşu hep hazırdır. Yol sayısı soruluyorsa `min` yerine iki komşuyu topla, başlangıca 1 koy, engelli hücreye 0.

Dört yöne de gidilebiliyorsa DP işlemez, çünkü hangi hücrenin önce hesaplanacağı belli değildir. Orada BFS ya da Dijkstra gerekir.

## En büyük kare

Yalnızca 1’lerden oluşan en büyük kareyi ararken `dp[s][k]`, sağ alt köşesi burada olan en büyük karenin kenarı olsun. Üst, sol ve sol üst komşunun en küçüğünün bir fazlasıdır. Üçü de 2 ise burada 3 kurulur, biri 1 ise kare orada kesilir.

## Bellek

Yalnızca üst satır gerekiyorsa tek satır tut. `dp[k]` güncellenmeden önce üst komşu, `dp[k - 1]` ise güncellenmiş sol komşudur.

# İki metin üzerinde DP
> Metin | İki metin | Altdizi | Geri dönüş

`dp[i][k]`, a’nın ilk i harfi ile b’nin ilk k harfi için cevap. Bu durum tanımı iki metinli soruların neredeyse hepsinde aynıdır.

En uzun ortak altdizi: son harfler aynıysa ikisini eşle ve ikisinden de çık, değilse birinden vazgeç.

```cpp
string a = "kalem", b = "alim";
vector<vector<int>> dp(a.size() + 1, vector<int>(b.size() + 1));
for (size_t i = 1; i <= a.size(); ++i)
    for (size_t k = 1; k <= b.size(); ++k)
        dp[i][k] = a[i - 1] == b[k - 1] ? dp[i - 1][k - 1] + 1 : max(dp[i - 1][k], dp[i][k - 1]);
cout << dp[a.size()][b.size()];
```

```cikti
3
```

"alm" ortak. 0. satır ve sütun boş metindir, hepsi 0.

## Yakın akrabalar

- Düzenleme uzaklığı: harfler aynıysa bedava, değilse 1 + üç komşunun en küçüğü (sil, ekle, değiştir). Başlangıç satırı 0, 1, 2, ... olur, çünkü boş metinden k harfe k ekleme gerekir.
- Ortak bitişik parça: farklıysa 0’a düşer, cevap tablonun en büyüğüdür.
- Kaç kez altdizi olarak geçiyor: `max` yerine toplama.

## Çözümün kendisi

Uzunluk değil dizinin kendisi isteniyorsa tabloyu doldurduktan sonra sağ alttan geri yürü. Harfler aynıysa cevaba ekle ve çapraz git, değilse büyük komşuya. Harfler tersten toplanır, sonda çevir.

Tek metinli palindrom sorularında durum `[l, r]` aralığıdır: uçlar aynıysa içine, değilse bir ucu atarak bak.

# En uzun artan altdizi
> Artan altdizi | LIS | Bölünebilir küme

Sırayı bozmadan, bazı elemanları atlayarak kesin artan en uzun diziyi seçmek. `dp[i]`: tam i’de biten en uzun artan altdizi. Öncekilerden küçük olanların arkasına eklenebilir.

```cpp
vector<int> v = {5, 2, 8, 6, 3, 6, 9};
vector<int> dp(v.size(), 1);
for (int i = 0; i < (int)v.size(); ++i)
    for (int k = 0; k < i; ++k)
        if (v[k] < v[i]) dp[i] = max(dp[i], dp[k] + 1);
cout << *max_element(dp.begin(), dp.end());
```

```cikti
4
```

2, 3, 6, 9. Her eleman tek başına 1 uzunluğunda, bu yüzden tablo 1 ile başlar. Cevap son elemanda bitmek zorunda değil, en büyüğünü al.

## n log n

`son[u]`, uzunluğu u + 1 olan artan dizilerin en küçük son elemanı olsun. Yeni eleman kendinden küçük olmayan ilk sonu değiştirir, hepsinden büyükse sona eklenir:

```cpp
vector<int> v = {5, 2, 8, 6, 3, 6, 9}, son;
for (int x : v) {
    auto it = lower_bound(son.begin(), son.end(), x);
    if (it == son.end()) son.push_back(x);
    else *it = x;
}
cout << son.size();
```

```cikti
4
```

Dizinin boyu cevaptır, içindekiler gerçek altdizi olmayabilir. Azalmayan isteniyorsa `upper_bound` kullan.

## Kılık değiştirmiş hâlleri

Koşul "küçüktür" olmak zorunda değil. Biri ötekini bölen en büyük kümede önce sırala, sonra koşulu `v[i] % v[k] == 0` yap. İç içe zarflarda ene göre artan, en eşitse boya göre azalan sırala ve boylarda LIS ara.

# Durum makinesi, aralık ve maske
> Durum makinesi | Hisse | Aralık | Bit maskesi

## Elinde ne var?

Aynı günde farklı durumlarda olabiliyorsan her durum için ayrı değer tut. Hisse sorusunda iki durum var: elimde hisse yok, elimde hisse var.

```cpp
vector<int> f = {1, 3, 2, 8, 4, 9};
int komisyon = 2;
int bos = 0, dolu = -f[0];
for (int i = 1; i < (int)f.size(); ++i) {
    int yeniBos = max(bos, dolu + f[i] - komisyon);
    dolu = max(dolu, bos - f[i]);
    bos = yeniBos;
}
cout << bos;
```

```cikti
8
```

Durumları kutu, geçişleri ok olarak çiz: al, sat, bekle. Okların her biri koddaki bir satırdır. Satıştan sonra bir gün beklemek gerekiyorsa üçüncü bir kutu eklersin.

## Aralık DP

`dp[l][r]` bir parçanın cevabı ve son hamle parçayı ikiye bölüyorsa bütün bölme yerlerini dene. Kısa aralıklar uzunlardan önce hesaplanmalı, dış döngü uzunluk olur. n³ adım, n ≤ 500 için uygun. Çubuk kesme ve sırayla uçtan alma oyunları böyledir.

## Bit maskesi

n ≤ 20 iken "kimler kullanıldı" bilgisini bir sayının bitlerinde tut. İşleri kişilere dağıtırken `dp[maske]`, maskedeki işler ilk kişilere verildiğindeki en az bedel:

```cpp
vector<vector<int>> t = {{9, 2, 7}, {6, 4, 3}, {5, 8, 1}};
int n = 3;
vector<int> dp(1 << n, 1e9);
dp[0] = 0;
for (int m = 0; m < (1 << n); ++m) {
    int kisi = __builtin_popcount(m);
    for (int i = 0; i < n; ++i)
        if (!(m >> i & 1)) dp[m | 1 << i] = min(dp[m | 1 << i], dp[m] + t[kisi][i]);
}
cout << dp[(1 << n) - 1];
```

```cikti
9
```

2ⁿ · n adım. Kaçıncı kişide olduğumuzu ayrıca tutmaya gerek yok, 1 bitlerinin sayısı söylüyor.
