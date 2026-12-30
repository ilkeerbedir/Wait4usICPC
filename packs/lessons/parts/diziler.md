# vector kurmak ve doldurmak
> vector | Okuma | Boyut | C dizisi | Kopya | Karşılaştırma

Yüz sayıyı yüz değişkende tutamazsın. `std::vector` aynı türden değerleri yan yana, tek bir ad altında tutar.

```cpp
std::vector<int> v = {4, 8, 15};
v.push_back(16);
std::cout << v.size() << " " << v[0] << " " << v[3];
```

```cikti
4 4 16
```

`<int>` içindekilerin türüdür. `push_back` sona ekler ve dizi kendiliğinden büyür. Numaralar 0’dan başlar, yani 4 elemanlı dizinin son elemanı `v[3]`’tür.

## Girdiden okumak

Sayı adedi belliyse dizi o boyda açılır, sonra tek tek doldurulur:

```cpp
int n;
std::cin >> n;
std::vector<int> v(n);
for (int i = 0; i < n; ++i) std::cin >> v[i];
std::cout << v[n - 1];
```

```girdi
3
10 20 30
```

```cikti
30
```

Parantez ile süslü parantez aynı şey değildir: `v(3)` üç tane 0, `v(3, 7)` üç tane 7, `v{3}` ise içinde yalnızca 3 olan tek elemanlı dizidir.

`std::vector<int> v(n);` satırını `cin >> n`’den önce yazarsan dizinin boyu belirsiz olur.

## Kopya ve karşılaştırma

`b = a` bütün elemanları kopyalar, sonra `b`’yi değiştirmek `a`’yı etkilemez. `a == b` boyları ve bütün elemanları karşılaştırır.

Eski C dizisi `int d[5];` diye yazılır. Boyu sabittir, `size()`’ı yoktur ve kopyalanmaz. Kodlarda göreceksin ama sen `vector` kullan.

# Elemana ulaşmak ve sınırlar
> Erişim | Sınırlar | Sınır | at | Numara | Sıra numarası | İç içe erişim | Hata bulma

`v[i]`, `i` numaralı elemandır. `n` elemanlı dizide geçerli numaralar 0, 1, ..., n - 1’dir. `v[n]` yoktur.

```cpp
std::vector<int> v = {5, 9, 2};
v[1] = 7;
std::cout << v.front() << " " << v[1] << " " << v.back() << " " << v[v.size() - 1];
```

```cikti
5 7 2 2
```

## Sınırın dışına çıkmak

`v[10]` yazarsan C++ seni durdurmaz. O bellekte ne varsa onu okur ya da üzerine yazar. Program bazen çöker, bazen tuhaf bir sayı verir, bazen de doğru görünür. En kötüsü sonuncusudur.

`v.at(10)` aynı işi kontrollü yapar ve program anlaşılır bir hatayla durur. Çöken bir programda `[]` yerine geçici olarak `at` yazmak suçlu satırı buldurur.

En sık sebep `i <= n` yazmaktır. Bir de komşuya bakarken `v[i + 1]`: döngü n - 1’e kadar giderse son turda dışarı taşar, `i + 1 < n` diye sınırla.

## Sıra ile numara

Soruda "3. eleman" denince kodda `v[2]` yazılır. "Kaçıncı?" diye soruyorsa cevaba 1 eklemeyi unutma. Kafan karışıyorsa n + 1 boyunda dizi açıp 0. kutuyu boş bırakmak kabul gören bir yoldur.

## Numaranın kendisi diziden gelirse

`v[p[i]]` önce `p[i]`’yi bulur, sonra o numaraya gider. Kâğıtta iki okla izle.

`v.size()` işaretsiz bir sayıdır. Dizi boşken `v.size() - 1` eksi olmaz, devasa bir sayı olur. Karşılaştırırken `(int)v.size()` yazmak bu tuzağı kapatır.

# Diziyi gezmek
> Gezme | for (auto x : v) | Toplam | Toplama | Sayma | Kontrol | Grup | LeetCode tarzı

Dizi sorularının çoğu "hepsine bir kez bak" ile çözülür. İki yazım vardır.

```cpp
std::vector<int> v = {3, 8, 5};
int toplam = 0;
for (int x : v) toplam += x;
for (int i = 0; i < (int)v.size(); ++i) std::cout << i << ":" << v[i] << " ";
std::cout << toplam;
```

```cikti
0:3 1:8 2:5 16
```

`for (int x : v)` "v’nin içindeki her x için" diye okunur. Kısadır, sınır hatası yapamazsın. Ama elemanın numarasını bilmezsin ve `x` bir kopyadır, değiştirsen dizi değişmez. Numara gerekiyorsa ya da komşuya bakacaksan `i`’li yazım.

## Saymak

```cpp
std::vector<int> v = {3, 8, 5, 10};
int cift = 0;
for (int x : v)
    if (x % 2 == 0) ++cift;
std::cout << cift;
```

```cikti
2
```

## "Hepsi mi, biri mi?"

"Hepsi pozitif mi?" sorusunda kararı ilk elemana bakıp veremezsin. Tersini ara: pozitif olmayan bir tane bulursan cevap hayır, sonuna kadar bulamazsan evet.

```cpp
std::vector<int> v = {3, 8, -5};
bool hepsi = true;
for (int x : v)
    if (x <= 0) hepsi = false;
std::cout << (hepsi ? "evet" : "hayir");
```

```cikti
hayir
```

`else hepsi = true;` eklersen sonraki pozitif sayı bulduğun kötü haberi siler. Bu hatayı herkes en az bir kez yapar.

# Aramak ve karşılaştırmak
> Arama | Tek geçiş | İki geçiş | Komşular | Mesafe | Sıralama ilişkisi

En büyüğün nerede olduğunu bulurken değeri değil numarasını tutmak daha kullanışlıdır. Değere `v[en]` ile zaten ulaşırsın.

```cpp
std::vector<int> v = {4, 9, 2, 9};
int en = 0;
for (int i = 1; i < (int)v.size(); ++i)
    if (v[i] > v[en]) en = i;
std::cout << en << " " << v[en];
```

```cikti
1 9
```

`>` ilk 9’u, `>=` son 9’u verir. Soruda "birden çoksa ilkini" ya da "sonuncusunu" cümlesini ara.

## Komşulara bakmak

`v[i]` ile `v[i - 1]`’i karşılaştırırken döngü 1’den başlar. 0’dan başlarsa `v[-1]`’e bakmış olursun. Dizi sıralı mı sorusu tam olarak budur: hiçbir eleman kendinden öncekinden küçük olmamalı.

## İki geçiş

Bazen gerekli bilgi dizinin sonunda belli olur. O zaman iki kez gezmekten çekinme:

```cpp
std::vector<int> v = {10, 20, 60};
int toplam = 0, adet = 0;
for (int x : v) toplam += x;
double ort = (double)toplam / v.size();
for (int x : v)
    if (x > ort) ++adet;
std::cout << adet;
```

```cikti
1
```

Ortalamadan büyükleri saymak için önce ortalama gerekir. Art arda iki döngü 2n adımdır, iç içe iki döngü n². Aralarındaki fark büyük n’de çok büyür.

# Diziyi yerinde değiştirmek
> Yerinde değiştirme | Değiştirme | Takas | Kaydırma | Silme ve ekleme | Taşıma

"Yerinde" sözü, yeni bir dizi açmadan eldekini değiştirmek demektir. Elemanı değiştirmek için `v[i] = ...` ya da referanslı gezme kullanılır:

```cpp
std::vector<int> v = {1, 2, 3};
for (int& x : v) x *= 10;
for (int x : v) std::cout << x << " ";
```

```cikti
10 20 30
```

`&` olmazsa `x` kopyadır ve dizi hiç değişmez.

## Ters çevirmek

Baştan ve sondan birer elemanı takas ederek ortaya doğru git. Döngü ortada durmalı, sonuna kadar giderse her şeyi iki kez takas edip başa dönersin:

```cpp
std::vector<int> v = {1, 2, 3, 4, 5};
int n = v.size();
for (int i = 0; i < n / 2; ++i) std::swap(v[i], v[n - 1 - i]);
for (int x : v) std::cout << x;
```

```cikti
54321
```

## Kaydırmak

Sola bir kaydırırken ilk elemanı sakla, ötekileri birer sola al, sakladığını sona koy. Yönü iyi seç: sola kaydırırken baştan sona, sağa kaydırırken sondan başa git. Ters yönde gidersen ilk değer bütün diziye yayılır.

## Silmek ve eklemek

`v.pop_back()` sonuncuyu siler ve anlıktır. `v.erase(v.begin() + i)` ortadan siler ama arkasındaki herkesi bir sola kaydırır, döngü içinde yaparsan yavaşlar. `v.insert(v.begin() + i, x)` için de aynısı geçerli. Çok eleman silinecekse kalanları yeni bir diziye toplamak hem kolay hem hızlıdır.

# Yeni bir dizi üretmek
> Yeni dizi | Koşullu ekleme | İki dizi | Eşleme | Önek

Cevap bir dizi ise boş bir `vector` aç, uygun olanları `push_back` ile ekle:

```cpp
std::vector<int> v = {5, 12, 7, 20}, sonuc;
for (int x : v)
    if (x >= 10) sonuc.push_back(x);
for (int x : sonuc) std::cout << x << " ";
```

```cikti
12 20
```

Boy baştan belliyse o boyda açıp numarayla doldurmak daha düzenlidir: `std::vector<int> r(n); r[i] = ...`. İkisini karıştırma. `r(n)` açıp üstüne `push_back` yaparsan başta n tane 0 kalır.

## İki diziyi birlikte gezmek

Aynı boydaki iki dizide aynı `i` ikisine birden bakar:

```cpp
std::vector<int> fiyat = {10, 5}, adet = {2, 6};
int tutar = 0;
for (int i = 0; i < 2; ++i) tutar += fiyat[i] * adet[i];
std::cout << tutar;
```

```cikti
50
```

## Birikmiş toplam

Her konumda "baştan buraya kadar" toplamını tutan dizi, ileride çok işine yarayacak:

```cpp
std::vector<int> v = {3, 1, 4};
int t = 0;
for (int x : v) {
    t += x;
    std::cout << t << " ";
}
```

```cikti
3 4 8
```

Fonksiyon sorularında yeni diziyi `return sonuc;` ile döndürürsün. Boş dizi döndürmek de geçerli bir cevaptır.

# Sayma dizisi
> Sayma dizisi

"Hangi değer kaç kez geçiyor?" sorusunda her değer için diziyi baştan taramak yerine değerin kendisini numara olarak kullan. Değerler küçükse bu en hızlı yoldur.

```cpp
std::vector<int> v = {2, 5, 2, 3, 5, 2};
std::vector<int> adet(10);
for (int x : v) ++adet[x];
for (int i = 0; i < 10; ++i)
    if (adet[i] > 0) std::cout << i << "x" << adet[i] << " ";
```

```cikti
2x3 3x1 5x2
```

`++adet[x]` satırı "x’i bir kez daha gördüm" der. Dizi baştan 0’larla dolu olmalı, `vector` bunu kendi yapar.

## Boyunu seçmek

En büyük değer 100 ise 101 boyunda açarsın, çünkü `adet[100]` de gerekli. Değerler 10⁹’a kadar çıkıyorsa bu yöntem olmaz, o kadar belleğin yok. Orada `map` kullanılır. Eksi değerler varsa hepsine sabit bir sayı ekleyip kaydırabilirsin.

## Neleri çözer?

- En çok geçen değer: `adet` dizisinin en büyüğünün yeri
- Tekrar eden var mı: 1’den büyük bir `adet`
- 1’den n’e eksik sayı: `adet`’i 0 kalan
- Eş bulma: `adet[x] / 2` çift eder

Harflerle de çalışır: `++adet[c - 'a']` 26 kutuluk dizide harfleri sayar.

# İki boyutlu dizi
> 2B dizi | Tablo | İki boyutlu dizi | Hücre

Tablo, dizilerden oluşan bir dizidir. `t[s]` bir satırı, `t[s][k]` o satırdaki hücreyi verir. Önce satır, sonra sütun.

```cpp
std::vector<std::vector<int>> t = {{1, 2, 3},
                                   {4, 5, 6}};
std::cout << t.size() << " " << t[0].size() << " " << t[1][2];
```

```cikti
2 3 6
```

n satır m sütunluk boş tablo şöyle açılır: `std::vector<std::vector<int>> t(n, std::vector<int>(m));`. "m boyunda bir satırdan n tane" diye oku.

## Gezmek

İç içe iki döngü. Satır toplamı için dıştaki satır, sütun toplamı için dıştaki sütun olur:

```cpp
std::vector<std::vector<int>> t = {{1, 2, 3}, {4, 5, 6}};
for (int k = 0; k < 3; ++k) {
    int toplam = 0;
    for (int s = 0; s < 2; ++s) toplam += t[s][k];
    std::cout << toplam << " ";
}
```

```cikti
5 7 9
```

## Köşegenler

Kare tabloda ana köşegen `t[i][i]`, öteki köşegen `t[i][n - 1 - i]`. İkisini toplarken n tek sayıysa ortadaki hücre iki kez sayılır.

## Komşu hücreler

Dört yön için farkları bir dizide tutmak dört ayrı `if`’ten kurtarır: satır farkları `{1, -1, 0, 0}`, sütun farkları `{0, 0, 1, -1}`. Her komşuda önce tablonun içinde olup olmadığına bak: `0 <= s && s < n && 0 <= k && k < m`.

# Benzetim, ikililer ve hız
> Benzetim | Simülasyon | İkili karşılaştırma | Pencere | Hız | Maliyet | Codeforces tarzı

## Bütün ikililer

İki elemanı birlikte düşünmen gerekiyorsa ilk çözüm hep budur:

```cpp
std::vector<int> v = {4, 7, 1, 6};
int hedef = 10, adet = 0;
for (int i = 0; i < (int)v.size(); ++i)
    for (int k = i + 1; k < (int)v.size(); ++k)
        if (v[i] + v[k] == hedef) ++adet;
std::cout << adet;
```

```cikti
1
```

`k` neden `i + 1`’den başlıyor? 0’dan başlasa eleman kendisiyle de eşleşir ve her çift iki kez sayılırdı. n = 1000 için yaklaşık 500 bin çift vardır, anlık biter. n = 10⁵ için 5 milyar eder, daha akıllı bir yol gerekir.

## Benzetim

Hikâyeyi dizi üzerinde adım adım oynatmak. "Her adımda şu kişi buraya geçer" deniyorsa önce aynen kodla. Aynı anda olan değişikliklere dikkat et: eski diziye bakıp yeni diziye yaz, yoksa bu turda değişen değer aynı turda yeniden kullanılır.

## Kayan parça

k uzunluğundaki parçaların toplamını her seferinde baştan toplama. Bir sağa kayınca tek eleman girer, tek eleman çıkar: `t += v[i] - v[i - k];`.

## Kopyanın bedeli

Fonksiyona `vector` verirken `const std::vector<int>& v` yaz. `&` olmazsa her çağrıda bütün dizi kopyalanır, bu görünmeyen bir döngüdür.
