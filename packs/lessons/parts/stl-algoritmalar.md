# sort ve reverse
> sort | sort ve pair | reverse sort | reverse | Codeforces tarzı

`sort(baş, son)` verilen aralığı küçükten büyüğe dizer. Yaklaşık n log n adım, bir milyon eleman bir saniyeden çok daha kısa sürer.

```cpp
vector<int> v = {4, 1, 3, 2};
sort(v.begin(), v.end());
for (int x : v) cout << x;
sort(v.begin(), v.end(), greater<int>());
cout << " ";
for (int x : v) cout << x;
sort(v.begin(), v.begin() + 2);
cout << " ";
for (int x : v) cout << x;
```

```cikti
1234 4321 3421
```

Üçüncüsü yalnızca ilk iki elemanı sıraladı. Aralığın sonu dahil değildir, bütün STL böyledir.

`reverse(v.begin(), v.end())` ters çevirir. Metinlerde de çalışır: `sort(s.begin(), s.end())` harfleri dizer.

## Numarayı kaybetmemek

Sıralayınca elemanların eski yeri unutulur. Gerekiyorsa `{değer, numara}` ikililerini sırala:

```cpp
vector<int> v = {30, 10, 20};
vector<pair<int, int>> p;
for (int i = 0; i < 3; ++i) p.push_back({v[i], i + 1});
sort(p.begin(), p.end());
for (auto [x, no] : p) cout << no << " ";
```

```cikti
2 3 1
```

## Önce sırala

Pek çok soruda ilk satır `sort`’tur. Eşitler yan yana gelir, en küçük fark komşular arasında olur, en büyük k eleman sondadır. Soruda sıra önemsizse sıralamayı düşün.

# Aramak, saymak, sınamak
> find | count | count_if | all_of | all_of any_of | mismatch | is_permutation | Seçim

Bu fonksiyonlar senin yazacağın döngüyü tek satıra indirir ve ne yaptığını adıyla söyler.

```cpp
vector<int> v = {4, 7, 2, 7};
auto it = find(v.begin(), v.end(), 7);
cout << it - v.begin() << count(v.begin(), v.end(), 7);
cout << count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; });
cout << all_of(v.begin(), v.end(), [](int x) { return x > 0; });
cout << any_of(v.begin(), v.end(), [](int x) { return x > 9; });
```

```cikti
12210
```

Sırayla: 7’nin ilk yeri 1, 7’den 2 tane, 2 çift sayı, hepsi pozitif (1), 9’dan büyük yok (0).

`find` numara değil yer (yineleyici) döndürür. Numara için baştan çıkar. Bulamazsa `v.end()` verir, onu kullanmadan önce kontrol et.

`all_of` boş aralıkta `true`, `any_of` boş aralıkta `false` döndürür.

## İki diziyi karşılaştırmak

- `mismatch(a.begin(), a.end(), b.begin())` ilk farklı yeri bir ikili olarak verir
- `is_permutation` aynı elemanlar farklı sırada mı diye bakar. Kısa dizide rahattır, uzunda ikisini sıralayıp `==` ile bakmak daha hızlıdır.

## Döngü mü, algoritma mı?

Tek cümleyle söyleyebildiğin işler ("kaç tane çift var") algoritmaya uygundur. Aynı geçişte üç şey birden yapıyorsan düz döngü daha okunaklıdır. `find` her çağrıda baştan arar, döngü içinde çağırırsan n² olur.

# Toplam, en büyük, en küçük
> max_element | min_element | min max | minmax | accumulate | algorithm, numeric | iota | gcd

```cpp
vector<int> v = {4, 9, 2};
cout << *max_element(v.begin(), v.end()) << " ";
cout << min_element(v.begin(), v.end()) - v.begin() << " ";
cout << accumulate(v.begin(), v.end(), 0) << " ";
cout << max({3, 8, 5}) << " " << gcd(12, 18);
```

```cikti
9 2 15 8 6
```

`max_element` değeri değil yerini verir, değer için başına `*` koyarsın. Boş dizide `end()` döner ve `*` ile bakmak çökertir.

`accumulate`, `gcd` ve `iota` `<numeric>` başlığındadır, ötekiler `<algorithm>`.

## accumulate’in başlangıcı

Üçüncü parametre hem başlangıç değeri hem sonucun türüdür. `0` yazarsan toplam int olur ve büyük sayılarda taşar, kesirliler de kesilir:

```cpp
vector<int> v = {2000000000, 2000000000};
cout << accumulate(v.begin(), v.end(), 0LL) << " ";
vector<double> d = {0.5, 0.75};
cout << accumulate(d.begin(), d.end(), 0) << " " << accumulate(d.begin(), d.end(), 0.0);
```

```cikti
4000000000 0 1.25
```

Dördüncü parametreyle toplama yerine başka işlem verilebilir, örneğin `multiplies<>()` ile çarpım. O zaman başlangıç 1 olmalı.

`iota(v.begin(), v.end(), 1)` diziyi 1, 2, 3... diye doldurur. Numaraları sıralamak ya da bütün dizilişleri denemek için iyi bir başlangıçtır.

`max(a, b)` iki tarafın türü aynı olmadan derlenmez: `max(x, (int)v.size())`.

# Sıralı dizide çalışanlar
> unique | unique, erase | lower_bound | equal lower_bound | merge | set_difference

Bu grup verinin sıralı olduğunu varsayar. Sıralı değilse hata vermez, yanlış sonuç verir.

## Tekrarları silmek

`unique` yan yana duran eşitleri öne sıkıştırır ve yeni sonu döndürür, diziyi kısaltmaz. Kısaltmayı `erase` yapar:

```cpp
vector<int> v = {3, 1, 3, 2, 1};
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());
for (int x : v) cout << x;
```

```cikti
123
```

Bu üç satır yan yana ezberlenir. `sort` atlanırsa uzaktaki tekrarlar kalır.

## lower_bound ve upper_bound

`lower_bound(x)` x’e eşit ya da büyük ilk yeri, `upper_bound(x)` x’ten büyük ilk yeri verir. İkili arama yaparlar, log n adım:

```cpp
vector<int> v = {1, 3, 3, 3, 8};
auto a = lower_bound(v.begin(), v.end(), 3), b = upper_bound(v.begin(), v.end(), 3);
cout << a - v.begin() << " " << b - v.begin() << " " << b - a;
```

```cikti
1 4 3
```

Farkları kaç tane 3 olduğunu, `a - v.begin()` ise 3’ten küçük kaç eleman olduğunu söyler. Hepsi x’ten küçükse sonuç `v.end()`’dir.

## İki sıralı dizi

`merge` ikisini tek sıralı diziye birleştirir, `set_difference` ilkinde olup ikincisinde olmayanları, `set_intersection` ortakları verir. Sonuç için `back_inserter(r)` kullan ki boş dizi kendiliğinden büyüsün.

# Dönüştürmek ve yeniden dizmek
> transform | rotate | remove | replace fill | partition | nth_element

```cpp
vector<int> v = {1, 2, 3, 4, 5};
transform(v.begin(), v.end(), v.begin(), [](int x) { return x * x; });
for (int x : v) cout << x << " ";
rotate(v.begin(), v.begin() + 2, v.end());
cout << "| ";
for (int x : v) cout << x << " ";
```

```cikti
1 4 9 16 25 | 9 16 25 1 4 
```

`transform` her elemana fonksiyonu uygulayıp üçüncü parametredeki yere yazar. `rotate`’in ortadaki parametresi yeni ilk eleman olur: burada iki sola kaydırdı. Sağa k kaydırmak için `v.end() - k` ver.

## remove silmez

`remove(v.begin(), v.end(), 3)` 3 olmayanları öne taşır ve yeni sonu döndürür. Dizinin boyu aynı kalır, sonda çöp durur. `unique` gibi bunu da `erase` tamamlar:

```cpp
vector<int> v = {3, 5, 3, 7};
v.erase(remove(v.begin(), v.end(), 3), v.end());
replace(v.begin(), v.end(), 7, 70);
for (int x : v) cout << x << " ";
```

```cikti
5 70 
```

`remove_if` aynı işi koşulla yapar, `fill` hepsini tek değere eşitler, `replace` bir değeri ötekine çevirir.

## Yarım sıralama

`nth_element(b, b + k, s)` k numaralı yere, tam sıralansaydı orada olacak elemanı koyar. Solunda küçükler, sağında büyükler kalır ama kendi içlerinde karışıktır. Ortanca ya da en küçük k eleman gerekiyorsa `sort`’tan hızlıdır, ortalama n adım.

`partition` koşulu sağlayanları öne alır, sırayı korumaz. Korusun istiyorsan `stable_partition`.

# Bütün dizilişler
> next_permutation

Üç harfin 6, sekiz harfin 40 320 dizilişi vardır. `next_permutation` diziyi sözlük sırasındaki bir sonraki dizilişe çevirir. Son dizilişteyse başa döner ve `false` verir.

```cpp
string s = "bca";
sort(s.begin(), s.end());
do cout << s << " ";
while (next_permutation(s.begin(), s.end()));
```

```cikti
abc acb bac bca cab cba 
```

`do while` kullanılır, çünkü ilk dizilişi de işlemek gerekir. Başta `sort` olmazsa öncekiler atlanır, "bca"dan başlasaydın yalnızca üç diliş görürdün.

Tekrar eden elemanlar varsa aynı diziliş iki kez gelmez: "aab" için 6 değil 3 sonuç çıkar.

## Kaba kuvvet için

n en fazla 8–10 ise bütün sıraları denemek mümkündür: 10! yaklaşık 3,6 milyon. 12! ise 479 milyon eder ve süre yetmez. "En iyi sırayı bul" sorusunda önce n’ye bak.

Nesnelerin kendisini değil numaralarını dizmek çoğu zaman daha kolaydır:

```cpp
vector<vector<int>> bedel = {{9, 2}, {4, 3}};
vector<int> p = {0, 1};
int en = 1e9;
do {
    int t = 0;
    for (int i = 0; i < 2; ++i) t += bedel[i][p[i]];
    en = min(en, t);
} while (next_permutation(p.begin(), p.end()));
cout << en;
```

```cikti
6
```

`p[i]`, i. kişiye verilen işin numarasıdır. Küçük n’de doğru olduğu kesin bir çözümün olması, sonra yazacağın hızlı çözümü sınamak için de işine yarar.
