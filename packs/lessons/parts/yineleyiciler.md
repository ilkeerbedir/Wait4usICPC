# begin ve end
> begin | end | begin end | Gezme | Aralık | İki yineleyici | Yineleyici aralığı | Türler | Karşılaştırma | distance | const_iterator

Yineleyici (iterator), bir kabın içinde bir yeri gösterir. İşaretçi gibi kullanılır: `*it` oradaki değer, `++it` bir sonraki yer.

```cpp
vector<int> v = {10, 20, 30};
for (auto it = v.begin(); it != v.end(); ++it) cout << *it << " ";
auto it = v.begin() + 1;
*it = 25;
cout << v[1] << " " << it - v.begin();
```

```cikti
10 20 30 25 1
```

`end()` son elemanı değil, sondan bir ötesini gösterir. Orada değer yoktur, `*v.end()` yazmak hatadır. "Bulunamadı" anlamında kullanılmasının sebebi de budur.

## Yarım açık aralık

STL’de aralık hep `[baş, son)` diye verilir: baş dahil, son değil. Böylece `son - baş` eleman sayısını verir, baş ile son eşitse aralık boştur ve bitişik iki aralık çakışmadan yan yana gelir. `sort(v.begin() + 2, v.begin() + 5)` 2, 3 ve 4 numaralı elemanları dizer.

## Her kabın yineleyicisi aynı değil

- `vector`, `string`, `deque`: istediğin kadar atlayabilir, `it + 5`, `it < son`
- `set`, `map`, `list`: yalnızca `++` ve `--`

Bu yüzden döngü koşulunda `<` değil `!=` yazmak alışkanlık olmalı. set’te `it + 5` yerine `next(it, 5)`, farkı bulmak için `distance(a, b)` kullanılır, ama ikisi de adım adım yürür.

Yalnızca okuyacaksan `cbegin()` ve `cend()` değiştirilemeyen yineleyici verir.

# Geriye gitmek, map ve list
> rbegin | next ve prev | list | map | set

`rbegin()` son elemanı gösterir ve `++` onu geriye götürür:

```cpp
set<int> s = {5, 1, 9};
for (auto it = s.rbegin(); it != s.rend(); ++it) cout << *it << " ";
cout << *prev(s.end()) << " " << *next(s.begin());
```

```cikti
9 5 1 9 5
```

`prev` ve `next` yineleyiciyi değiştirmeden bir öncesini ve sonrasını verir. `prev(s.begin())` geçersizdir, önce başta olup olmadığına bak.

## map yineleyicisi

map’in her elemanı bir ikilidir. Anahtar `it->first`, değer `it->second`:

```cpp
map<string, int> m = {{"ali", 3}, {"ece", 7}};
auto it = m.find("ece");
if (it != m.end()) it->second += 1;
for (auto& [ad, n] : m) cout << ad << n << " ";
```

```cikti
ali3 ece8 
```

Değer değiştirilebilir, anahtar değiştirilemez. Sıra bozulmasın diye `const` tutulur. Anahtarı değiştirmek istiyorsan eskisini sil, yenisini ekle.

`find` ile bulup aynı yineleyiciden okumak, `m.count(k)` sonra `m[k]` yazmaktan bir arama eksik yapar.

## list

`std::list` çift yönlü bağlı listedir. Elindeki yineleyicinin yanına ekleme ve silme anlıktır, `l.insert(it, x)` öncesine ekler. Ama numarayla ulaşım yoktur. İmleçli metin düzenleyici gibi "bulunduğum yere ekle" sorularında parlar, geri kalan her yerde `vector` daha hızlıdır.

# Geçersizleşen yineleyiciler
> Geçersizlik | Geçersizleşme | erase | insert

`vector`’e eleman eklemek bütün diziyi başka bir yere taşıyabilir. Eskiden aldığın yineleyiciler artık boşluğu gösterir, program bazen çalışır bazen çöker:

- `vector`: `push_back` ve `insert` hepsini geçersiz kılabilir, `erase` silinen yerden sonrakileri kılar
- `deque`: ekleme hepsini geçersiz kılar
- `set`, `map`, `list`: yalnızca silinen elemanınki geçersiz olur

## Gezerken silmek

`erase` bir sonraki elemanın yineleyicisini döndürür. Silince onu al, silmeyince ilerle:

```cpp
vector<int> v = {1, 2, 4, 5, 6};
for (auto it = v.begin(); it != v.end();) {
    if (*it % 2 == 0) it = v.erase(it);
    else ++it;
}
for (int x : v) cout << x << " ";
```

```cikti
1 5 
```

`for` satırının üçüncü bölümü boş bırakıldı. Orada `++it` kalsaydı her silmeden sonra bir eleman atlanır, 4’ün hemen ardındaki kaçardı.

`map` ve `set` için de aynı döngü çalışır. `vector`’de her `erase` arkadakileri kaydırdığı için çok silme varsa `remove_if` ile `erase`’i birlikte kullanmak daha hızlıdır.

## Gezerken eklemek

`for (int x : v) v.push_back(x);` yazma, döngünün elindeki son yer geçersizleşir. Ya eklenecekleri ayrı bir dizide topla ya da numarayla ve baştan saklanan boyla dön: `int n = v.size(); for (int i = 0; i < n; ++i) v.push_back(v[i]);`.

Uzun süre saklayacağın şey yer değil numara olsun. Numara taşınmadan etkilenmez.
