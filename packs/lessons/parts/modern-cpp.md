# auto, yapısal bağlama ve if içinde tanım
> Yapısal bağlama | auto | auto& | Aralık for | if init | if içinde tanım | Süslü parantez | Rakam ayırıcı

C++11’den bu yana dile eklenenlerin çoğu daha az yazıp daha az hata yapman içindir.

```cpp
map<string, int> m = {{"ali", 3}, {"ece", 5}};
for (const auto& [ad, puan] : m) cout << ad << puan << " ";
auto [bolum, kalan] = pair{17 / 5, 17 % 5};
cout << bolum << kalan;
```

```cikti
ali3 ece5 32
```

`auto [a, b]` bir ikiliyi, struct’ı ya da sabit diziyi parçalarına ayırıp ad verir. `auto&` yazarsan parçalar asıl nesneye bağlanır, değiştirmek onu değiştirir.

`auto` düz yazılınca referansı ve `const`’u düşürür, yani kopya alır. Döngüde kopya istemiyorsan `const auto&`.

## if içinde tanım

Yalnızca `if` için gereken değişken onunla birlikte doğup ölebilir:

```cpp
map<string, int> m = {{"ali", 3}};
if (auto it = m.find("ali"); it != m.end()) cout << it->second;
else cout << "yok";
```

```cikti
3
```

## Süslü parantezle başlatma

`int x{3.7};` derlenmez, çünkü kesir kaybolur. `int x = 3.7;` ise sessizce 3 olur. Süslü parantez bu kaybı yakalar. Dikkat: `vector<int> v{5}` tek elemanlı, `vector<int> v(5)` beş elemanlıdır.

Uzun sayılarda kesme işareti basamakları ayırır: `1'000'000`. Derleyici onu yok sayar, gözün saymaktan kurtulur.

# optional, variant, tuple, string_view
> optional | variant | visit | tuple | string_view | nodiscard

## Belki yok

`std::optional<int>` ya bir int tutar ya da boştur. "Bulunamadı" için -1 gibi uydurma bir değer seçmek gerekmez, hele -1 geçerli bir cevapsa:

```cpp
#include <iostream>
#include <optional>
#include <vector>

std::optional<int> ilkEksi(const std::vector<int>& v) {
    for (int x : v)
        if (x < 0) return x;
    return std::nullopt;
}

int main() {
    if (auto r = ilkEksi({4, -1, 7})) std::cout << *r;
    std::cout << " " << ilkEksi({4}).value_or(0);
}
```

```cikti
-1 0
```

Boşken `*r` tanımsızdır, `r.value()` istisna fırlatır, `value_or` yedek değer verir.

## Türlerden biri

`std::variant<int, string>` o anda ya int ya string tutar. `holds_alternative<int>(v)` hangisi olduğunu sorar, `get<int>(v)` alır. `visit` hepsini tek yerde işler:

```cpp
variant<int, string> v = 5;
v = string("alti");
visit([](const auto& x) { cout << x; }, v);
cout << v.index();
```

```cikti
alti1
```

## tuple ve string_view

`tuple` üç ve daha fazla değeri tutar, `get<0>(t)` ile okunur. Sırayla karşılaştırdığı için iki ölçütlü sıralamada `tie(a.x, a.y) < tie(b.x, b.y)` çok işe yarar.

`string_view` metni kopyalamadan gösteren bir penceredir, parça almak bedavadır. Gösterdiği metin yok olursa o da boşa bakar, bu yüzden parametre olarak iyi, saklamak için kötüdür.

`[[nodiscard]]` yazılan fonksiyonun sonucunu kullanmazsan derleyici uyarır.

# Derleme sırasında hesap
> constexpr | if constexpr | static_assert | clamp ve gcd

`const` "sonradan değişmez" der, değeri çalışma sırasında belli olabilir. `constexpr` ise değerin derleme sırasında bilindiğini söyler. Dizi boyu ya da şablon parametresi gibi sabit isteyen yerlerde kullanılabilir.

```cpp
#include <array>
#include <iostream>

constexpr int faktoriyel(int n) {
    return n <= 1 ? 1 : n * faktoriyel(n - 1);
}

int main() {
    std::array<int, faktoriyel(4)> d{};
    static_assert(faktoriyel(5) == 120);
    int n = 6;
    std::cout << d.size() << " " << faktoriyel(n);
}
```

```cikti
24 720
```

Aynı fonksiyon sabitle çağrılınca derlemede, değişkenle çağrılınca çalışırken hesapladı.

## static_assert

Derleme sırasında sınanan bir iddiadır. Yanlışsa program hiç oluşmaz. "Bu kod int’in 4 bayt olduğunu varsayıyor" gibi varsayımları yazıya döker.

## if constexpr

Şablonlarda türe göre farklı kod seçer. Seçilmeyen dal derlenmez bile, o yüzden o türde geçersiz olan bir ifade sorun çıkarmaz:

```cpp
#include <iostream>
#include <string>
#include <type_traits>

template <typename T>
std::string yaz(const T& x) {
    if constexpr (std::is_arithmetic_v<T>) return std::to_string(x);
    else return "\"" + x + "\"";
}

int main() {
    std::cout << yaz(42) << yaz(std::string("ali"));
}
```

```cikti
42"ali"
```

C++17 ile gelen iki küçük yardımcı: `std::clamp(x, alt, ust)` değeri aralığa sıkıştırır, `std::gcd` ve `std::lcm` `<numeric>` içinde hazırdır.

# C++20 ve ranges
> C++20 | C++20 ranges | ranges | C++20 görünümler | Standartlar

Dil üç yılda bir yenilenir: C++17, C++20, C++23. Yeni özellik kullanmak için derleyiciye hangi standartla çalışacağını söylemen gerekir, `-std=c++20`. Codeforces’ta gönderirken listeden seçersin. Alttaki durum çubuğundan bu uygulamada da değiştirebilirsin.

`std::ranges` algoritmaları kabın kendisini alır, `begin` ve `end` yazmazsın:

```cpp20
vector<int> v = {4, 1, 3};
ranges::sort(v);
cout << v[0] << v[2] << " " << ranges::count(v, 3) << " ";
struct O { string ad; int puan; };
vector<O> o = {{"ali", 40}, {"ece", 90}};
ranges::sort(o, greater{}, &O::puan);
cout << o[0].ad;
```

```cikti
14 1 ece
```

Son satırdaki `&O::puan` "şu üyeye göre" demektir, lambda yazmaya gerek kalmaz.

## Görünümler

`views` işlemleri boru işaretiyle zincirler. Yeni dizi üretmez, elemanlar istendikçe hesaplanır:

```cpp20
for (int x : views::iota(1, 11) | views::filter([](int x) { return x % 3 == 0; }) | views::transform([](int x) { return x * x; }))
    cout << x << " ";
```

```cikti
9 36 81 
```

## Küçük ama kullanışlı

- `s.starts_with("ab")`, `s.ends_with("yz")`
- `m.contains(k)`, `count` yerine
- `std::erase_if(v, kosul)`, `remove_if` ile `erase` ikilisinin yerine
- `a <=> b`, üçlü karşılaştırma

Bunları bilmeden de her soru çözülür. Önce C++17’yi rahat kullan, bunları eskiyi kısaltan yazımlar olarak ekle.
