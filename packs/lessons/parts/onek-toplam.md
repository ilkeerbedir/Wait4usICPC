# Önek toplamı
> Önek | Önek toplamı | Aralık toplamı | Birikmiş toplam | Fikir | Formül | Kurma | Sorular | Çok sorulu | Sınırlar | Metin | Aralık sayma | Sayma | LeetCode tarzı

`p[i]`, ilk i elemanın toplamı olsun. Bir kez hazırlayınca her aralığın toplamı tek çıkarmayla bulunur, çünkü l’den r’ye kadar olan kısım "r’ye kadar" eksi "l’den öncesi"dir.

```cpp
vector<int> v = {3, 1, 4, 1, 5};
vector<long long> p(v.size() + 1);
for (int i = 0; i < (int)v.size(); ++i) p[i + 1] = p[i] + v[i];
int l = 1, r = 3;
cout << p[r + 1] - p[l];
```

```cikti
6
```

`p` bir eleman uzun ve `p[0] = 0`. Bu küçük fazlalık, l = 0 için ayrı bir `if` yazmaktan kurtarır.

Sınırları karıştırıyorsan tek kurala tutun: `p[k]` k numaralı elemanı içermez. Soru 1’den numaralıyorsa cevap `p[r] - p[l - 1]` olur.

## Kazanç

10⁵ soru ve 10⁵ eleman için döngüyle 10¹⁰, önekle 2 × 10⁵ adım. Dizi sorular arasında değişiyorsa bu yöntem yetmez.

## Toplam yerine sayım

Her elemanı 0 ya da 1’e çevirirsen aralıkta kaç tane olduğunu sayarsın. "[l, r] arasında kaç sesli harf var?" ya da "kaç asal var?" aynı koddur, yalnızca eklenen değer değişir.

Toplamlar hızlı büyür, `long long` kullanmayı alışkanlık yap.

# Önek ve sözlük
> Önek ve sözlük | Önek ve map | Önek ve küme | Kalan | XOR öneki

"Toplamı tam k olan kaç parça var?" sorusunda sayılar eksi de olabiliyorsa pencere işe yaramaz. Önekle düşün: `p[r] - p[l] = k` ise `p[l] = p[r] - k`. Yani her r için, daha önce kaç kez `p[r] - k` gördüğümü bilmem yeter.

```cpp
vector<int> v = {1, 2, -2, 3, 0};
int k = 3;
unordered_map<long long, int> gordum = {{0, 1}};
long long p = 0, adet = 0;
for (int x : v) {
    p += x;
    if (auto it = gordum.find(p - k); it != gordum.end()) adet += it->second;
    ++gordum[p];
}
cout << adet;
```

```cikti
5
```

Başlangıçtaki `{0, 1}` boş önektir. Olmazsa dizinin en başından başlayan parçalar sayılmaz. Sıra da önemli: önce sor, sonra ekle, yoksa boş parçayı da sayarsın.

## Aynı fikrin yüzleri

- Toplamı 0 olan parça var mı: aynı önek iki kez görüldüyse var, `set` yeter
- En uzun parça: önekin ilk görüldüğü yeri sakla, sonrakilerde güncelleme
- Eşit sayıda 0 ve 1: 0’ları -1 yap, toplamı 0 olan parçayı ara
- Toplamı m’ye bölünen: önekin kendisini değil m’ye göre kalanını sakla

Eksi sayıların kalanı C++’ta eksi çıkar, `((p % m) + m) % m` ile düzelt.

XOR’da çıkarma yine XOR’dur: `p[r] ^ p[l]`. Kalıbın gerisi aynıdır.

# Önek ve sonek birlikte
> Önek sonek | Sonek | Bölme yeri | İki yönlü

Bir konumun cevabı hem soluna hem sağına bağlıysa iki yönden iki dizi hazırla. "Kendisi hariç hepsinin çarpımı" sorusunda sol çarpım ile sağ çarpımı çarparsın, bölme kullanmazsın:

```cpp
vector<int> v = {2, 3, 4, 5};
int n = v.size();
vector<int> sol(n, 1), sag(n, 1);
for (int i = 1; i < n; ++i) sol[i] = sol[i - 1] * v[i - 1];
for (int i = n - 2; i >= 0; --i) sag[i] = sag[i + 1] * v[i + 1];
for (int i = 0; i < n; ++i) cout << sol[i] * sag[i] << " ";
```

```cikti
60 40 30 24 
```

Toplamda sağı ayrıca tutmaya gerek yoktur, `toplam - p[i]` verir. Ama en büyük, en küçük, ebob gibi işlemlerin tersi olmadığı için onlarda iki dizi gerçekten gerekir.

## Bölme yeri

"Diziyi iki parçaya ayır, soldaki toplam sağdakine eşit olsun" sorusunda bölme yerini gezdir. Sol toplam her adımda bir eleman büyür, sağ toplam kalandır:

```cpp
vector<int> v = {1, 7, 3, 6, 5, 6};
int toplam = accumulate(v.begin(), v.end(), 0), sol = 0;
for (int i = 0; i < (int)v.size(); ++i) {
    if (sol == toplam - sol - v[i]) { cout << i; break; }
    sol += v[i];
}
```

```cikti
3
```

Karşılaştırma eklemeden önce yapılıyor, çünkü dengedeki elemanın kendisi iki tarafa da girmiyor.

Metinlerde de aynı: solda kaç farklı harf, sağda kaç farklı harf. Uçlardaki boş parçalara izin var mı, onu sorudan kontrol et.

# Fark dizisi
> Fark dizisi

Önek toplamının tersi. Çok sayıda "l’den r’ye kadar herkese x ekle" isteği geliyor ve sonuç yalnızca en sonda soruluyor. Her isteği tek tek uygulamak yerine yalnızca başlangıcı ve bitişi işaretle:

```cpp
int n = 6;
vector<int> d(n + 1);
auto ekle = [&](int l, int r, int x) {
    d[l] += x;
    d[r + 1] -= x;
};
ekle(1, 3, 5);
ekle(2, 5, 2);
int t = 0;
for (int i = 0; i < n; ++i) {
    t += d[i];
    cout << t << " ";
}
```

```cikti
0 5 7 7 2 2 
```

`d[l] += x` "buradan itibaren x fazla", `d[r + 1] -= x` "buradan sonra geri al" demektir. Sonunda soldan sağa toplayınca gerçek değerler çıkar. Her istek 2 işlem, sonuç n adım.

Dizinin bir eleman uzun olması `r = n - 1` iken taşmayı önler.

## Nerede çıkar?

- Uçuş rezervasyonları, otobüsteki yolcular: kişi biner +, iner -
- En kalabalık an: girişe +1, çıkışa -1, en büyük birikmiş toplam
- Harfleri aralıklarla kaydırma: kaydırma miktarlarını biriktir, sonda tek geçişte uygula
- Kaç aralık bu noktayı kapsıyor

Zamanlar çok büyükse (10⁹) dizi açılmaz, olayları `{zaman, +1 ya da -1}` olarak sıralayıp gez. Aynı andaki giriş ve çıkıştan hangisinin önce sayılacağını sorudan kontrol et.

# En büyük bitişik toplam
> Kadane

Bitişik bir parça seç, toplamı en büyük olsun. n² yerine tek geçişte çözen yönteme Kadane denir. Her elemanda tek soru var: önceki parçayı sürdüreyim mi, buradan yeni mi başlayayım?

```cpp
vector<int> v = {4, -1, 2, -7, 3, 5, -2};
long long simdi = v[0], en = v[0];
for (int i = 1; i < (int)v.size(); ++i) {
    simdi = max<long long>(v[i], simdi + v[i]);
    en = max(en, simdi);
}
cout << en;
```

```cikti
8
```

`simdi`, tam burada biten en iyi parçanın toplamıdır. Eksiye düştüyse taşımanın anlamı yoktur, yeni eleman tek başına daha iyidir. `en` ise şimdiye kadarkilerin en iyisi. Cevap son elemanda bitmek zorunda olmadığı için ikisi ayrı tutulur.

İkisi de `v[0]` ile başlıyor. 0 ile başlatırsan bütün sayılar eksiyken cevap yanlışlıkla 0 çıkar. Boş parçaya izin veriliyorsa 0 doğrudur, soruyu oku.

## Türevleri

- En küçük toplam: `max` yerine `min`
- Halka dizi: ya normal cevap ya da bütün toplam eksi en küçük parça. Hepsi eksiyse ikincisi boş kalır, onu alma.
- En büyük çarpım: iki eksi çarpınca büyüdüğü için hem en büyüğü hem en küçüğü taşı
- Al sat: günlük farklar dizisinde Kadane

Parçanın nerede başladığı isteniyorsa yeni başladığın anda numarayı sakla.

# İki boyutlu önek
> 2B önek | İki boyut

Tabloda dikdörtgen toplamları için `p[s][k]`, sol üst köşeden s satır ve k sütunluk bölgenin toplamı olur. Bir dikdörtgen istenince büyükten üst şeridi ve sol şeridi çıkar, iki kez çıkan köşeyi geri ekle:

```cpp
vector<vector<int>> t = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int n = 3;
vector<vector<int>> p(n + 1, vector<int>(n + 1));
for (int s = 0; s < n; ++s)
    for (int k = 0; k < n; ++k)
        p[s + 1][k + 1] = t[s][k] + p[s][k + 1] + p[s + 1][k] - p[s][k];
int s1 = 1, k1 = 1, s2 = 2, k2 = 2;
cout << p[s2 + 1][k2 + 1] - p[s1][k2 + 1] - p[s2 + 1][k1] + p[s1][k1];
```

```cikti
28
```

5 + 6 + 8 + 9 = 28. Kurarken çıkarılan ile sorarken eklenen köşe aynı sebepten gelir: iki şeridin kesişimi iki kez sayılır. Bir kare çizip taramak formülü ezberlemekten daha kalıcıdır.

Fazladan bir satır ve sütun 0’larla dolu, kenar için ayrı koşul gerekmez.

## Ne kazandırır?

Hazırlık n · m, her soru 4 okuma. k × k’lik en iyi kareyi ararken her konumu denemek toplam n · m adım olur, içini gezmek gerekmez.

Fark dizisinin de iki boyutlusu var: dört köşeyi işaretle, sonda iki yönde topla. Yalnızca satır toplamları gerekiyorsa her satır için ayrı tek boyutlu önek yeter, tabloya gerek yok.
