Kendi döngünle yazdığın çoğu iş hazır var. Hepsi `v.begin(), v.end()` çiftini ister: "başından sonuna kadar".

```cpp
vector<int> v = {5, 1, 9, 3};
sort(v.begin(), v.end());
cout << v[0] << " " << v.back();
```

## En çok işine yarayacaklar

- `sort` küçükten büyüğe sıralar. `greater<int>()` eklersen büyükten küçüğe.
- `reverse` ters çevirir.
- `max_element`, `min_element` en büyüğün ve en küçüğün **yerini** verir, değeri için başına `*` koy.
- `accumulate` toplar. Başlangıç değerini `0LL` yaz, yoksa toplam `int` olarak tutulur ve taşabilir.
- `count` kaç tane olduğunu sayar.
- `unique` + `erase` sıralı dizide tekrarları siler.

```cpp
vector<int> v = {3, 1, 3, 2};
cout << *max_element(v.begin(), v.end()) << " ";
cout << accumulate(v.begin(), v.end(), 0LL) << " ";
cout << count(v.begin(), v.end(), 3);
```

## Önce sırala

Soruda sıra önemli değilse ilk denemen "sıralasam ne olur?" olsun. Sıralı dizide eşitler yan yana gelir, en küçük ve en büyük uçlardadır, komşu farklar anlam kazanır. Codeforces’ın kolay sorularında `sort` + tek geçiş çok sık çıkar.
