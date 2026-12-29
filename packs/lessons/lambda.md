Lambda, yerinde yazılan isimsiz bir fonksiyondur.

```cpp
auto iki = [](int x) { return x * 2; };
cout << iki(5);
```

`[]` içine dışarıdaki hangi değişkenleri kullanacağın yazılır. `[&]` hepsine referansla erişir.

## Asıl kullanım yeri: sort

`sort`’a "a, b’den önce mi gelmeli?" sorusunun cevabını verirsin:

```cpp
vector<string> v = {"kedi", "at", "fil"};
sort(v.begin(), v.end(), [](const string& a, const string& b) {
    if (a.size() != b.size()) return a.size() < b.size();
    return a < b;
});
cout << v[0];
```

Kalıp hep aynı: ana ölçüt farklıysa ona göre, değilse ikinci ölçüte göre.

Eşit elemanlar için `true` dönme. `<=` yazarsan `sort` bozulur ve program çökebilir.

`pair` sıralamak için lambda gerekmez: önce `first`, eşitse `second` karşılaştırılır.
