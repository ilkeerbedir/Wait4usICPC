# Lambda yazımı
> Lambda | Yazım | Değişken lambda | auto parametre | Hemen çağırma | Parametre olarak | count_if | find_if | remove_if

Lambda, adı olmayan küçük bir fonksiyondur. Kullanılacağı yere yazılır.

```cpp
auto kare = [](int x) { return x * x; };
cout << kare(5) << " ";
vector<int> v = {4, 7, 10, 3};
cout << count_if(v.begin(), v.end(), [](int x) { return x > 5; });
```

```cikti
25 2
```

Üç parçası var: `[]` dışarıdan neyi göreceği, `()` parametreler, `{}` gövde. Dönüş türünü derleyici `return`’den anlar. Belirtmek istersen `[](int x) -> double { ... }`.

## Koşulu tarif etmek

STL’in `_if` ile biten fonksiyonları "hangisi?" sorusunun cevabını senden ister. Elemanı alıp `true` ya da `false` döndüren bir lambda verirsin:

```cpp
vector<int> v = {4, 7, 10, 3};
auto it = find_if(v.begin(), v.end(), [](int x) { return x % 5 == 0; });
cout << *it << " ";
v.erase(remove_if(v.begin(), v.end(), [](int x) { return x % 2; }), v.end());
cout << v.size();
```

```cikti
10 2
```

`remove_if`’te koşul kalacakları değil gidecekleri tarif eder, ters yazmak yaygın bir hatadır.

## auto parametre

`[](auto a, auto b) { return a < b; }` her türle çalışır. Uzun `pair<int, string>` yazmaktan kurtarır, `const auto&` ise kopyalamadan.

Lambda’yı yazıp sonuna `()` koyarsan hemen çalışır. Karmaşık bir başlangıç değerini tek seferde hesaplamak için kullanılır.

# Sıralama ölçütü
> sort ve lambda | sort | İki ölçüt | Karşılaştırıcı | Codeforces tarzı | priority_queue | Yarışma

`sort`’un üçüncü parametresi "a, b’den önce mi gelmeli?" sorusuna cevap verir. Büyükten küçüğe, uzunluğa göre, mesafeye göre... hepsi buradan.

```cpp
vector<string> v = {"kiraz", "nar", "elma", "muz"};
sort(v.begin(), v.end(), [](const string& a, const string& b) {
    if (a.size() != b.size()) return a.size() < b.size();
    return a < b;
});
for (auto& s : v) cout << s << " ";
```

```cikti
muz nar elma kiraz 
```

## İki ölçüt

Kalıp hep aynı: ilk ölçüt farklıysa ona göre karar ver, eşitse ikinciye geç. `a.size() < b.size() || a < b` yazma, uzunluğu büyük ama harfi küçük olan da öne geçer ve sıralama tutarsız olur.

## <= yazma

Karşılaştırıcı eşit elemanlar için `false` döndürmek zorundadır. `<=` yazarsan hem "a önce" hem "b önce" demiş olursun. `sort` bu durumda dizinin dışına çıkıp çökebilir, üstelik yalnızca büyük girdilerde. Hep `<` ya da `>`.

## Numaraları sıralamak

Asıl diziyi bozmadan sırayı öğrenmek için numaraları dizersin, ölçüt diziye bakar:

```cpp
vector<int> puan = {70, 95, 80}, no = {0, 1, 2};
sort(no.begin(), no.end(), [&](int a, int b) { return puan[a] > puan[b]; });
for (int i : no) cout << i;
```

```cikti
120
```

`[&]` sayesinde lambda dışarıdaki `puan`’ı görür.

`priority_queue`’ya ölçüt verirken yön ters işler: `a > b` yazarsan en küçük üste gelir. Türünü `decltype(olcut)` ile verip nesneyi kurucuya geçirirsin.

# Yakalama
> Yakalama | Ömür | mutable | Fonksiyon döndürmek

Lambda dışarıdaki yerel değişkenleri kendiliğinden görmez. Köşeli parantez hangilerini ve nasıl alacağını söyler:

- `[x]` x’in kopyası
- `[&x]` x’in kendisi
- `[=]` kullanılan her şeyin kopyası
- `[&]` kullanılan her şeyin kendisi

```cpp
int sinir = 5, sayac = 0;
auto k = [sinir](int x) { return x > sinir; };
auto say = [&sayac] { ++sayac; };
sinir = 100;
say();
say();
cout << k(10) << sayac;
```

```cikti
12
```

`k` yazıldığı andaki 5’i kopyaladı, sonradan 100 olması onu etkilemedi. `say` ise dışarıdaki sayacın kendisini artırdı.

## mutable

Kopyayla alınan değişken lambda içinde değiştirilemez. `[n]() mutable { return ++n; }` buna izin verir. Değişen lambda’nın kendi kopyasıdır, dışarıdaki aynı kalır ve değer çağrılar arasında korunur.

## Fonksiyon döndüren fonksiyon

```cpp
#include <functional>
#include <iostream>

std::function<int(int)> carpan(int k) {
    return [k](int x) { return x * k; };
}

int main() {
    auto uc = carpan(3);
    std::cout << uc(7) << carpan(2)(5);
}
```

```cikti
2110
```

Burada `[&k]` yazmak hatadır. `k` fonksiyon bitince ölür, lambda ise yaşamaya devam eder ve ölü bir kutuya bakar. Kural: lambda bulunduğu fonksiyondan dışarı çıkıyorsa kopyayla, hemen orada kullanılıp bitiyorsa referansla yakala.
