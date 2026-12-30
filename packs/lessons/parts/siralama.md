# Önce sırala, sonra gez
> sort | Sırala ve gez | LeetCode tarzı | Codeforces tarzı | Ortanca | Greedy ve sıralama | İki dizi | Hız turu | Uygula | Aralıklar | Geri dönüşüm

Sıralama tek başına bir sorunun cevabı olmaz ama pek çok soruyu kolaylaştırır. Sıralı dizide şunlar bedavaya gelir:

- Eşit elemanlar yan yanadır
- En küçük fark mutlaka komşular arasındadır
- En küçük k eleman baştadır, ortanca ortadadır
- İki uçtan yürümek ve ikili arama mümkün olur

```cpp
vector<int> v = {9, 4, 15, 6};
sort(v.begin(), v.end());
int fark = 1e9;
for (int i = 1; i < (int)v.size(); ++i) fark = min(fark, v[i] - v[i - 1]);
cout << fark;
```

```cikti
2
```

Bütün ikilileri denemek n² olurdu.

## Ortanca

Herkesi aynı noktada buluşturmanın en ucuz yolu ortalama değil ortancadır. Ortancadan bir sağa kaydığında soldakiler çoğunlukta olduğu için toplam uzaklık artar.

## Aralıklar

Aralıkları birleştirirken başlangıca göre sırala. Yeni aralık öncekinin bitişinden önce başlıyorsa bitişi uzat, değilse yeni bir tane aç:

```cpp
vector<pair<int, int>> a = {{8, 10}, {1, 3}, {2, 6}}, r;
sort(a.begin(), a.end());
for (auto [b, s] : a) {
    if (!r.empty() && b <= r.back().second) r.back().second = max(r.back().second, s);
    else r.push_back({b, s});
}
for (auto [b, s] : r) cout << b << "-" << s << " ";
```

```cikti
1-6 8-10 
```

`max` gerekli, yeni aralık öncekinin tamamen içinde olabilir. Sıralama sırayı bozar, cevapta eski numaralar isteniyorsa ikili olarak sırala.

# Kendi ölçütünle sıralamak
> Ölçüt | Özel sıra | Özel sıralama | Çiftler | Kararlılık

`sort`’a verdiğin karşılaştırma şu soruya cevap verir: a, b’den önce mi gelsin? Eşitlerde `false` dönmeli, `<=` yazma.

```cpp
vector<string> v = {"3", "30", "34", "5", "9"};
sort(v.begin(), v.end(), [](const string& a, const string& b) { return a + b > b + a; });
for (auto& s : v) cout << s;
```

```cikti
9534330
```

Bu, sayıları yan yana yazıp en büyük sayıyı elde etme sorusudur. "3" ile "30"dan hangisinin önce geleceğini uzunluğa bakarak değil, iki sıralamayı deneyerek buluruz: 330 mu büyük, 303 mü?

## Ölçütü nasıl bulursun?

İki eleman yan yana dursun. Yerlerini değiştirirsen sonuç iyileşiyor mu? Bu sorunun cevabı ölçütün kendisidir. Açgözlü soruların çoğunda böyle bulunur.

## Kararlılık

`sort` eşit elemanların eski sırasını korumaz. Korunması gerekiyorsa `stable_sort`:

```cpp
vector<pair<int, char>> v = {{2, 'a'}, {1, 'b'}, {2, 'c'}, {1, 'd'}};
stable_sort(v.begin(), v.end(), [](auto& x, auto& y) { return x.first < y.first; });
for (auto [n, c] : v) cout << c;
```

```cikti
bdac
```

Kararlı sıralama sayesinde önce ikinci ölçüte, sonra birinciye göre iki kez sıralamak da doğru sonuç verir.

Listede olmayan bir sıra verilmişse (özel alfabe gibi) her değerin sırasını bir dizide tut, ölçüt o diziye baksın.

# Basit sıralamalar
> Kabarcık sıralama | Kabarcık | Seçmeli sıralama | Seçmeli | Eklemeli sıralama | Eklemeli | Kavram

Hazır `sort` varken bunları neden öğrenelim? Döngülerin nasıl çalıştığını, neyin değişmez kaldığını en iyi bunlar gösterir ve soruların içinde parça parça karşına çıkarlar. Üçü de n² adımdır.

## Kabarcık

Komşuları karşılaştır, ters duruyorlarsa takas et. İlk turda en büyük eleman sona varır, ikinci turda ikinci en büyük... Bir turda hiç takas olmadıysa dizi sıralıdır, dur.

## Seçmeli

Kalanların en küçüğünü bul, sıradaki yere koy. En fazla n - 1 takas yapar, takasın pahalı olduğu yerde iyidir.

## Eklemeli

İskambil kâğıdı dizer gibi: sol taraf hep sıralı, yeni elemanı yerine kadar sola kaydır.

```cpp
vector<int> v = {5, 2, 4, 1};
for (int i = 1; i < (int)v.size(); ++i) {
    int x = v[i], k = i;
    while (k > 0 && v[k - 1] > x) {
        v[k] = v[k - 1];
        --k;
    }
    v[k] = x;
    for (int y : v) cout << y;
    cout << " ";
}
```

```cikti
2541 2451 1245 
```

Koşulda `k > 0` önce sınanmalı, yoksa `v[-1]`’e bakılır. Neredeyse sıralı dizide eklemeli sıralama çok hızlıdır, neredeyse n adımda biter. `sort` da küçük parçalarda içeride bunu kullanır.

Komşu takasların toplam sayısı, dizideki ters duran çiftlerin sayısına eşittir. Bu bilgi birkaç soruda doğrudan cevaptır.

# Birleştirme ve hızlı sıralama
> Birleştirme sıralaması | Birleştir | Ters çiftler | Hızlı sıralama | Pivot | Alt sınır

## Birleştirme

İki sıralı diziyi tek geçişte birleştirebilirsin: başlarına bak, küçüğü al. Diziyi ikiye böl, parçaları aynı yöntemle sırala, sonra birleştir.

```cpp
#include <iostream>
#include <vector>

long long ters = 0;

std::vector<int> sirala(std::vector<int> v) {
    if (v.size() < 2) return v;
    int m = v.size() / 2;
    std::vector<int> a = sirala({v.begin(), v.begin() + m}), b = sirala({v.begin() + m, v.end()}), r;
    size_t i = 0, k = 0;
    while (i < a.size() || k < b.size()) {
        if (k == b.size() || (i < a.size() && a[i] <= b[k])) r.push_back(a[i++]);
        else {
            ters += a.size() - i;
            r.push_back(b[k++]);
        }
    }
    return r;
}

int main() {
    for (int x : sirala({4, 1, 3, 2})) std::cout << x;
    std::cout << " " << ters;
}
```

```cikti
1234 4
```

Bölme log n kat, her katta n adım, toplam n log n. `ters` ek bir hediye: sağdan alınan eleman, solda bekleyen herkesten küçüktür, yani hepsiyle ters çifttir.

## Hızlı sıralama

Bir eleman seç (pivot), küçükleri soluna, büyükleri sağına at, iki tarafı aynı yöntemle sırala. Ortalama n log n ve ek dizi istemez. Pivot hep en küçük çıkarsa n²’ye düşer, bu yüzden rastgele seçilir.

## Daha hızlısı var mı?

Yalnızca karşılaştırma yapan hiçbir yöntem en kötü durumda n log n’den iyi olamaz. n! olası diziliş vardır ve her karşılaştırma ihtimalleri en fazla yarıya indirir. Bundan hızlısı için değerlerin kendisini kullanmak gerekir.

# Sayarak sıralamak
> Sayma sıralaması | Kovalar | Tersinir

Değerler küçük bir aralıktaysa karşılaştırmaya gerek yok. Kaç tane 0, kaç tane 1 olduğunu say, sonra o kadar yaz:

```cpp
vector<int> v = {2, 0, 1, 2, 0, 0};
vector<int> adet(3);
for (int x : v) ++adet[x];
for (int d = 0; d < 3; ++d)
    for (int i = 0; i < adet[d]; ++i) cout << d;
```

```cikti
000122
```

n + K adım, K değer aralığının büyüklüğü. Harfler (26), notlar (0–100), yaşlar için çok uygundur. Değerler 10⁹’a kadar gidiyorsa olmaz.

## Yer hesabı

Yanında başka bilgi taşıyan elemanlar için her değerin başlangıç yerini hesapla: kendinden küçüklerin sayısı. Elemanları sırayla o yere koyup yeri bir artırırsan eşitlerin sırası da korunur.

## Kovalar

Elemanları gruplara at, sonra grupları sırayla gez. "En sık geçen k değer" sorusunda kovanın numarası sıklıktır ve sıklık n’yi geçemez, o yüzden n + 1 kova yeter. Sıralama yapmadan cevap çıkar.

Basamak basamak sıralama (radix) da böyledir. Önce birler basamağına, sonra onlar basamağına göre kararlı biçimde sırala. Son basamaktan başlanır, çünkü sonraki turlar öncekilerin sırasını bozmaz.

Değerler yalnızca 0, 1 ve 2 ise tek geçişte takasla da çözülür: 0’ları başa, 2’leri sona at, ortadakilere dokunma.
