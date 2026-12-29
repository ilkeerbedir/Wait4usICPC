Yineleyici (iterator), kaptaki bir yeri gösterir. İşaretçi gibi davranır: `*it` değeri okur, `++it` bir sonrakine geçer.

```cpp
vector<int> d = {10, 20, 30};
auto it = d.begin();
cout << *it;
++it;
cout << *it;
```

`begin()` ilk elemanı, `end()` son elemanın **bir sonrasını** gösterir. `*end()` okunmaz, yalnızca karşılaştırılır. Aramalar bulamayınca `end()` döndürür:

```cpp
set<int> k = {3, 7, 9};
auto it = k.find(5);
if (it == k.end()) cout << "yok";
```

## Neden gerekli?

`vector`’de numara var, `set` ve `map`’te yok. Orada gezmenin ve "benden bir önceki" sorusunu sormanın yolu yineleyicidir:

```cpp
set<int> k = {3, 7, 9};
auto it = k.lower_bound(7);
if (it != k.begin()) cout << *prev(it);
```

`lower_bound(x)`, x’ten küçük olmayan ilk elemanı verir. "En yakın", "x’i geçmeyen en büyük" gibi soruların hepsi bu iki satırla çözülür. Uçları (hepsi küçük, hepsi büyük) ayrıca kontrol et.

## İlerlemek

- `vector`: `it + 3` yazılabilir, `it - d.begin()` numarayı verir.
- `set`, `map`, `list`: yalnızca `++` ve `--`, uzun adım için `next(it, 3)`.

## Geçersiz kalmak

`vector` büyürken bütün elemanlar taşınabilir, eski yineleyiciler çöpe döner. Yeri numarayla sakla. `set`’te silinen elemanın yineleyicisi bozulur, diğerleri sağlam kalır. Gezerken silmek için `it = k.erase(it);` yaz.
