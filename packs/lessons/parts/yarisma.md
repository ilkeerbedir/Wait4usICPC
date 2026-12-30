# Soruyu okumak ve göndermek
> Çoklu test | Strateji | Kolay (800) | Orta (900) | Orta (1100) | Orta (1200) | Süreli | Süreli deneme | Kurallar | Hata avı | Sonuç kodları | Karar | Durumlar

Yarışma sorusu bir hikâyenin içine gizlenmiş kısa bir istektir. Okurken şunları kâğıda yaz: girdi ne, çıktı ne, en büyük n kaç, birden çok test var mı?

```cpp
int t;
cin >> t;
while (t--) {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    sort(v.begin(), v.end());
    cout << v[n - 1] - v[0] << "\n";
}
```

```girdi
2
3
4 9 1
2
5 5
```

```cikti
8
0
```

Bu iskelet Codeforces’ta neredeyse her soruda aynıdır. Cevabı erken bulsan bile testin bütün girdisini oku, yoksa sonraki test yarıdan başlar.

## Sıra

- Örneği elle çöz. Cevabın örnekle tutmuyorsa soruyu yanlış anladın.
- En basit çözümü düşün, kısıta sığıyor mu bak
- Kodla, örneği dene, sonra kendi uç durumlarını dene: n = 1, hepsi eşit, en büyük değer
- Gönder

## Sonuçlar ne der?

- Wrong Answer: mantık ya da biçim. Taşma ihtimaline ilk bak.
- Time Limit: karmaşıklık yetmiyor, küçük düzeltmeler kurtarmaz
- Runtime Error: sınır dışı, sıfıra bölme, boş kaba bakma
- Compilation Error: standart sürümü ya da başlık

Takıldığın soruda 15–20 dakika ilerleyemezsen bir sonrakine geç. Süreli çalışırken amaç hepsini çözmek değil, zamanı iyi dağıtmayı öğrenmektir.

# Gözlem ve formül
> Gözlem | Formül | Denklem | Tek çift | Paylaşma | Yukarı yuvarlama | Alt ve üst sınır | Olasılık | Matematik | Kalan

Kolay soruların çoğunda kod beş satırdır, zor olan o beş satırı görmektir. Küçük örneklerle başla, sonuçları alt alta yaz, bir düzen ara.

## Değişmeyeni bul

Hamleler yapılıyor ama bir şey hep aynı kalıyorsa cevap ondadır. `a` ve `b`’yi birlikte artırmak farklarını değiştirmez. İki sayı arasında 1 aktarmak toplamı değiştirmez. Çift bir sayı eklemek tekliği değiştirmez.

```cpp
int a = 2, b = 9;
cout << (a == b ? 0 : (a < b) == ((b - a) % 2 != 0) ? 1 : 2);
```

```cikti
1
```

`a`’ya tek ekleyip çift çıkarabildiğin soru: gereken fark uygun türdeyse 1 hamle, değilse 2. Döngü yok, yalnızca işaret ve teklik.

## İki sınır

"En az kaç?" sorusunda önce altına inilemeyecek bir sayı bul, sonra o sayıya ulaşan bir yol göster. İkisi buluşunca ispat bitmiştir.

## Denklem kur

"4 ve 6 tekerlekli otobüslerin toplam n tekeri" gibi sorularda en çok otobüs için olabildiğince küçük, en az için olabildiğince büyük parçayı kullan ve kalanı düzelt. `(n + k - 1) / k` yukarı yuvarlama burada sık çıkar.

## Döngüden önce düşün

n ≤ 10¹⁸ görüyorsan döngü yoktur, formül ya da logaritma vardır. Büyük bir kuvvetin son rakamı gibi sorularda sonuçlar birkaç adımda başa döner, döngünün boyunu bulup kalanını al.

# Kurma soruları
> Kurma | Rakamlar

"Şu koşulları sağlayan bir dizi yazdır." Birden çok cevap vardır ve senden herhangi biri istenir. Bu uygulamada tek cevap olsun diye kural da verilir, Codeforces’ta serbestsin.

Çoğu, basit bir kalıpla çözülür: önce en küçük parçaları yerleştir, artanı sona ekle.

```cpp
int n = 10, k = 3;
for (int bas : {1, 2}) {
    int son = n - bas * (k - 1);
    if (son > 0 && son % 2 == bas % 2) {
        for (int i = 0; i < k - 1; ++i) cout << bas << " ";
        cout << son;
        break;
    }
}
```

```cikti
2 2 6
```

10’u aynı türden üç sayıya ayırdık. Tekle denedi: 1, 1, 8 olmadı. Çiftle: 2, 2, 6 oldu.

## Nereden başlanır?

- Bütün elemanlar eşit olsa olur mu? 1, 2, 3, ..., n olsa?
- Küçük n için elle birkaç tane kur, ortak desen var mı?
- Koşulu bozan tek şey ne? Onu düzeltmek için en az ne değişmeli?
- Uçları karıştır: en büyük, en küçük, ikinci büyük, ikinci küçük... sırası komşu farkları büyütür

## Rakamlardan sayı kurmak

En küçük sayı için büyük rakamları sona, en büyük için başa koy. Baştaki rakam 0 olamaz, bu yüzden en az 1 bırakılır. Rakamları toplamı s olan en kısa sayı 9’lardan oluşur, başına kalan gelir.

Kurduğun cevabı doğrulayan küçük bir fonksiyon yazmak iyi alışkanlıktır. Yanlış cevabı göndermeden önce kendin yakalarsın.

# Benzetim, tahta ve oyun
> Benzetim | Simülasyon | Döngü bulma | Döngüsel | Halka | Izgara | Yön | Oyun | Geometri

Adım sayısı azsa anlatılanı aynen kodla. En zor kısmı doğru sırayı tutturmaktır: önce mi azalır, önce mi kontrol edilir?

## Yönler

Dört yönü sırayla dizersen dönmek numarayı bir artırmaktır:

```cpp
int ds[] = {-1, 0, 1, 0}, dk[] = {0, 1, 0, -1};
int s = 0, k = 0, yon = 0;
for (char c : string("GGSGSG")) {
    if (c == 'S') yon = (yon + 1) % 4;
    else { s += ds[yon]; k += dk[yon]; }
}
cout << s << " " << k << " " << yon;
```

```cikti
-1 1 2
```

`G` ileri, `S` sağa dön. Sola dönmek `(yon + 3) % 4`.

## Halka

Halka biçiminde dizilmişlerde `(i + 1) % n`. Metin ya da diziyi iki kez uç uca eklemek, "sondan başa saran" parçaları düz parçaya çevirir.

## Çok adım varsa

Adım sayısı 10⁹ ise durum er geç tekrar eder. Durumları sakla, tekrar ettiği an döngünün boyunu bul, kalan adımı boyuna göre kalana indir.

## Oyunlar

İki kişilik oyunda küçük durumları elle doldur: hamle yapamayan kaybeder, kaybeden duruma götürebilen kazanır. Birkaç satır sonra "çiftse ikinci kazanır" gibi bir desen görünür. Toplam hamle sayısı baştan belliyse strateji yoktur, yalnızca tek mi çift mi olduğuna bakarsın.

## Izgara

Komşuya bakmadan önce sınırı kontrol et. Tahta sorularında satır farkı ile sütun farkının ilişkisi (eşit, çarpımı 2, biri 0) taşın kuralını verir.

# Saymakla çözülenler
> Say | Sayma | Harf sayma | map | set | Sözlük | Bitler | Kalan ve sözlük

Elemanların yeri önemsizse diziyi unut, her değerden kaç tane olduğunu tut.

```cpp
vector<int> v = {4, 2, 4, 1, 4, 3, 4};
map<int, int> adet;
for (int x : v) ++adet[x];
int farkli = adet.size(), enCok = 0;
for (auto [x, n] : adet) enCok = max(enCok, n);
cout << max(min(farkli - 1, enCok), min(farkli, enCok - 1));
```

```cikti
3
```

Bir takımda herkes farklı, ötekinde herkes aynı olacak, boyları eşit. Cevap yalnızca iki sayıya bağlı: kaç farklı değer var ve en çok geçen kaç kez geçiyor.

## Çiftleri saymak

Aynı değerden n tane varsa n(n - 1)/2 çift oluşur. `long long` gerekir, 10⁵ eş değer 5 milyar çift eder. Ya da gezerken "bundan daha önce kaç tane gördüm" diye ekle, sonra kaydet.

## Neyi sayacağını seç

Bazen değerin kendisi değil ondan türeyen bir şey sayılır:

- Toplamı k’ye bölünen çiftler: `x % k`’leri say, r ile k - r eşleşir
- `a[j] - a[i] = j - i`: `a[i] - i`’yi say
- En yüksek biti aynı olanlar: bitin numarasını say

Eşitliği i’li terimler bir yana, j’li terimler öteki yana gelecek biçimde yeniden yazmak bu dönüşümü verir.

`set` "farklı kaç tane" ve "daha önce geldi mi" sorularına yeter. Harflerde 26’lık dizi `map`’ten hızlı ve kısadır.

# Sırala ve açgözlü seç
> Açgözlü | Sırala | Sıralama | Uçlar | Üç sayı | Toplam | Aralıklar

Kolay ve orta sorularda en çok işe yarayan ilk satır `sort(v.begin(), v.end());`. Sıra önemsizse hiçbir şey kaybetmezsin.

```cpp
vector<int> a = {1, 2, 5}, b = {9, 4, 3};
int k = 2;
sort(a.begin(), a.end());
sort(b.rbegin(), b.rend());
for (int i = 0; i < k && a[i] < b[i]; ++i) swap(a[i], b[i]);
cout << accumulate(a.begin(), a.end(), 0);
```

```cikti
18
```

En fazla k takasla ilk dizinin toplamını büyütmek: kendi en küçüğünü ötekinin en büyüğüyle değiştir, kâr olduğu sürece.

`sort(b.rbegin(), b.rend())` büyükten küçüğe sıralamanın kısa yoludur.

## Uçlara bak

En büyük fark, en büyük ile en küçüğün farkıdır. En büyük çarpım ya en büyük ikisi ya da en küçük (eksi) ikisidir. Üç günü üç etkinliğe dağıtırken her etkinliğin yalnızca en iyi üç günü önemlidir, geri kalanı at.

## Toplam yeter mi?

"Hepsini eşitle" sorularında çoğu zaman kimin ne kadar olduğunu bilmene gerek yok. Toplam n’ye bölünüyor mu, en büyükten ne kadar eksik, bunlar yeter.

## Emin ol

Kural aklına yatınca üç elemanlı rastgele örneklerde elle dene. Codeforces’ın 1000 civarı sorularında doğru açgözlü ile yanlışını ayıran genellikle eşitlik durumu ya da tek eleman kalmasıdır.

# Metin soruları
> Metin | Çift metinler | Koşu | Parça | Tek geçiş

Metin sorularında önce şunu sor: sıra önemli mi? Değilse harfleri say. Önemliyse çoğu zaman yan yana duran harflerin oluşturduğu koşulara bakmak yeter.

```cpp
string s = "aabbbca";
int kosu = 1, en = 1, simdi = 1;
for (int i = 1; i < (int)s.size(); ++i) {
    if (s[i] == s[i - 1]) ++simdi;
    else { ++kosu; simdi = 1; }
    en = max(en, simdi);
}
cout << kosu << " " << en;
```

```cikti
4 3
```

Aynı harflerden 4 koşu var, en uzunu 3. "Bir göreve başlayınca bitirmeden başkasına geçme" sorusu tam olarak şunu sorar: koşu sayısı farklı harf sayısına eşit mi?

## Tekrar eden metin

Bir metin, bir parçanın iki kez yazılmasıysa uzunluğu çifttir ve ilk yarısı ikincisine eşittir. Üç ve daha çok tekrar için n’nin bölenlerini dene.

## Ortak parça

İki uçtan silerek eşitlemek, en uzun ortak bitişik parçayı bulmaktır. n ≤ 20 ise bütün parçaları `substr` ile dene, süreyi düşünme.

## Dilimleri okumak

Kısa kurallı bir dil çözülüyorsa (`.` 0, `-.` 1) soldan sağa git, okuduğun kadar ilerle. `for` yerine `while` ve elle artırılan `i` daha rahattır.

Çıktıda büyük küçük harf serbestse soru bunu yazar ("in any case"). Yazmıyorsa örnekteki gibi yaz.

# Pencere, önek ve sorgular
> İki işaretçi | İki uç | İki uçtan | İki uçtan silme | Pencere | Önek | Önek ve arama | Önek ve küme | Önek sonek | Sonek | Kadane | Ön hesap | Sorgular

Bitişik parça soruluyor ve n 10⁵’e çıkıyorsa üç araçtan biridir. Hangisi olduğunu şöyle ayır:

- Parçanın boyu belli: sabit pencere
- Sayılar pozitif ve toplam bir sınırla karşılaştırılıyor: esnek pencere
- Eksi sayılar var ya da toplam tam bir değer: önek ve `map`

Sorgular geliyorsa bir kez hazırla. Pozitif sayılarda önekler artar, o yüzden üzerinde ikili arama yapılır:

```cpp
vector<int> boy = {2, 7, 3, 4, 9};
vector<int> p;
partial_sum(boy.begin(), boy.end(), back_inserter(p));
for (int solucan : {1, 25, 11}) cout << lower_bound(p.begin(), p.end(), solucan) - p.begin() + 1 << " ";
```

```cikti
1 5 3 
```

Yığınlardaki solucanlar baştan numaralanmış. 11 numara, birikmiş sayısı 11’e ulaşan ilk yığındadır.

## İki uçtan silmek

"Baştan ve sondan bazı elemanları sil, kalan toplam s olsun, en az kaç silme?" sorusunu tersinden sor: toplamı s olan en uzun bitişik parça hangisi? Silineni değil kalanı düşünmek çoğu zaman bilinen bir soruya çevirir.

## Soldan ve sağdan

Metni ikiye böl, iki taraftaki farklı harflerin toplamı en çok olsun: soldan sağa ve sağdan sola birer dizi hazırla, bölme yerini gezdir.

## Sondan başa

`l`’den sona kadar kaç farklı değer var? Sondan başa giderken görülenleri `set`’e at, her konumda boyunu sakla. Sonra her soru tek okuma.

# Bölenler ve asallar
> Bölenler | Ebob | Ekok | Asallar | Harmonik döngü | Harmonik DP

Sayı sorularında üç hazır bilgi işin çoğunu görür: bölenler √n’e kadar aranır, ebob log n’de bulunur, `a · b = ebob · ekok`.

```cpp
int n = 36;
vector<int> b;
for (int i = 1; (long long)i * i <= n; ++i)
    if (n % i == 0) {
        b.push_back(i);
        if (i != n / i) b.push_back(n / i);
    }
sort(b.begin(), b.end());
for (int x : b) cout << x << " ";
cout << "| " << gcd(24, 36) << " " << lcm(4, 6);
```

```cikti
1 2 3 4 6 9 12 18 36 | 12 12
```

Ekok hesaplarken önce böl, sonra çarp: `a / gcd(a, b) * b`. Tersi taşar.

## Sık gelen gözlemler

- Bir sayının tek (çift olmayan) böleni yoksa 2’nin kuvvetidir
- Toplamı n olan ikilinin en küçük ekoku, n’nin kendisinden küçük en büyük böleninden çıkar
- Bölen sayısı tek olanlar tam karelerdir
- Üç farklı böleni olan sayı bir asalın karesidir

## Hepsini birden

1’den n’e her sayı için bölen gerekiyorsa tersine çevir: her i için katlarını gez. Toplam n log n adım. Asal eleği de böyledir, en küçük asal böleni saklarsan her sayıyı log n’de çarpanlarına ayırırsın.

Aynı döngü DP’ye de uyar: "numarası öncekinin katı olan en uzun zincir" sorusunda i’nin cevabını katlarına taşı.

Çok büyük sayılarda (10¹²) √n bir milyon eder, tek sayı için olur, yüz bin sayı için olmaz.

# Denemek, aramak, sondan hesaplamak
> Deneme | Cevapta arama | İkili arama | Sondan başa | Sondan DP | Durum

Kısıt küçükse kaba kuvvet en iyi çözümdür. Kısa yazılır, yanılma payı azdır.

```cpp
int en = 0, a = 2, b = 3, c = 4;
for (int x = 0; x <= 5; ++x)
    for (int y = 0; x + y <= 5; ++y) en = max(en, (a + x) * (b + y) * (c + 5 - x - y));
cout << en;
```

```cikti
100
```

En fazla 5 artırmayı üç sayıya dağıtmak: 21 ihtimal var, hepsini dene. "En küçüğü artırmak daha iyidir" diye ispatlamakla uğraşmana gerek yok.

## Neyi deneyeceğini küçült

Bütün dizileri denemek imkânsız olabilir ama sonuç tek bir sayıya bağlıysa onu denersin. "Hepsinin toplamı aynı s olsun" sorusunda s’nin alabileceği değerler azdır. "İlk elemanı ne olsun" iki üç ihtimalse her biri için kalanını hesapla.

## Cevabı ikili ara

"h yüksekliğinde cam koyarsam su yeter mi?" sorusu h büyüdükçe evetten hayıra bir kez döner. En büyük evet aranır, sınama tek geçiştir.

```cpp
vector<int> v = {3, 1, 2, 4, 6, 2, 5};
long long su = 9, l = 1, r = 2e9;
while (l < r) {
    long long h = (l + r + 1) / 2, t = 0;
    for (int x : v) t += max(0LL, h - x);
    if (t <= su) l = h;
    else r = h - 1;
}
cout << l;
```

```cikti
4
```

`+ 1` olmazsa `l = h` satırı ilerlemeden takılabilir.

## Sondan

Her konumdan tek bir yere atlanıyorsa puanları sondan başa hesapla: `p[i] = a[i] + p[i + a[i]]`. Baştan her konum için ayrı yürümek n² olur, sondan tek geçiş yeter.
