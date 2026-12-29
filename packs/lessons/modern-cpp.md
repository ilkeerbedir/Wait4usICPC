C++ üç yılda bir yenileniyor. Bu uygulamada varsayılan C++17, sağ alttan değiştirebilirsin. Aşağıdakiler günlük kodda en çok işine yarayacak olanlar.

## C++17

Çifti iki ada dağıtmak:

```cpp
map<string, int> m = {{"elma", 3}, {"armut", 5}};
for (const auto& [ad, adet] : m) cout << ad << adet << " ";
```

`if` içinde değişken tanımlamak, değişken yalnızca orada yaşar:

```cpp
map<string, int> m = {{"elma", 3}};
if (auto it = m.find("elma"); it != m.end()) cout << it->second;
```

"Belki sonuç yok" demek:

```cpp
optional<int> sonuc;
if (!sonuc) cout << "bos";
sonuc = 4;
cout << *sonuc;
```

Ayrıca: `string_view` (kopyasız metin), `clamp`, `gcd`, `variant` (birkaç türden biri), `if constexpr`.

## C++20

- `ranges::sort(v)`: `begin` ve `end` yazmadan.
- `s.contains(x)`: kümede var mı?
- `s.starts_with("ab")`: metin böyle mi başlıyor?
- `auto operator<=>(const T&) const = default;`: bütün karşılaştırmalar tek satırda.

## C++23

- `print("{}", x)` ile yazdırma, `s.contains("ab")` ile metinde arama.

## auto

Türü sağdaki değerden alır. Uzun türlerde rahatlatır: `auto it = m.find(...)`. Sayı biriktirirken dikkat: `auto toplam = 0;` bir `int` olur ve büyük toplamlarda taşar.

Codeforces’ta gönderirken derleyici listesinden doğru sürümü seç. C++20 kodunu C++17 ile gönderirsen Compilation Error alırsın.
