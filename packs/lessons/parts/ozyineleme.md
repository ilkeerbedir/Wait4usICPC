# Durma koşulu ve küçülen soru
> Özyineleme | İlk özyineleme | Durma koşulu | Sayıyla | Rakamlar | Öklid | Derinlik | Yığın

Özyineleme (recursion), bir fonksiyonun kendini daha küçük bir soruyla çağırmasıdır. İki parçası var: sorunun cevabının hazır olduğu en küçük hâl ve büyük soruyu biraz küçülten adım.

```cpp
#include <iostream>

int toplam(int n) {
    if (n == 0) return 0;
    return n + toplam(n - 1);
}

int main() {
    std::cout << toplam(4);
}
```

```cikti
10
```

`toplam(4)` şunu der: 4 ile `toplam(3)`’ün toplamı. O da `toplam(2)`’yi ister. 0’a gelince cevap hazırdır ve geri dönerken toplamlar yapılır: 0, 1, 3, 6, 10.

## Nasıl düşünülür?

Bütün çağrıları kafanda izlemeye çalışma. Şunu varsay: fonksiyon küçük hâl için doğru çalışıyor. Onun sonucunu kullanarak büyüğü nasıl bulursun? Rakam toplamı için: son rakam artı kalanın rakam toplamı, `n % 10 + f(n / 10)`.

Öklid’in ortak bölen kuralı da iki satırdır: `b == 0 ? a : ebob(b, a % b)`.

## Yığın taşması

Her çağrı bellekte bir çerçeve kaplar ve geri dönene kadar bekler. Durma koşulu yoksa ya da adım ona yaklaşmıyorsa (`f(n)` içinde yine `f(n)`) bellek dolar ve program çöker. Doğru kodda bile derinlik yüz binlere çıkıyorsa döngü daha güvenlidir.

# Çağrının önü ve arkası
> Sıra | Metin | Metinle | Diziyle | Böl | Karşılıklı

Çağrıdan önce yazılan satırlar inerken, sonra yazılanlar dönerken çalışır. Aynı iki satırın yeri değişince çıktı ters döner:

```cpp
#include <iostream>

void in(int n) {
    if (n == 0) return;
    std::cout << n;
    in(n - 1);
}
void cik(int n) {
    if (n == 0) return;
    cik(n - 1);
    std::cout << n;
}

int main() {
    in(3);
    std::cout << " ";
    cik(3);
}
```

```cikti
321 123
```

`cik(3)` önce `cik(2)`’yi bitirir, kendi 3’ünü en son yazar. Metni ters çevirmek, sayıyı ikilik yazmak hep bu fikirdir.

## Dizi ve metin

Diziyi parçalayıp kopyalamak yerine sınırları parametre yap: `f(v, i)` "i’den sona kadar", `f(s, l, r)` "l ile r arası". Palindrom kontrolü uçlar aynı mı ve içi palindrom mu diye sorar.

## İkiye bölmek

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int enBuyuk(const std::vector<int>& v, int l, int r) {
    if (l == r) return v[l];
    int m = (l + r) / 2;
    return std::max(enBuyuk(v, l, m), enBuyuk(v, m + 1, r));
}

int main() {
    std::cout << enBuyuk({4, 9, 2, 7, 5}, 0, 4);
}
```

```cikti
9
```

Derinlik n değil log n olur. İkinci parça `m + 1`’den başlamazsa aynı aralık tekrar tekrar gelir ve hiç bitmez. İki fonksiyon birbirini de çağırabilir (tek ve çift gibi), kural aynıdır: her çağrı sona yaklaşmalı.

# Dallanan çağrılar
> Çağrı ağacı | Dallanma | Sayma | Hatırlama | Hanoi | Yayılma

Fonksiyon kendini iki kez çağırıyorsa çağrılar bir ağaç oluşturur. Fibonacci bunun ünlü örneği:

```cpp
#include <iostream>
#include <vector>

int adim = 0;
long long yavas(int n) {
    ++adim;
    return n < 2 ? n : yavas(n - 1) + yavas(n - 2);
}

std::vector<long long> bilinen(100, -1);
long long hizli(int n) {
    if (n < 2) return n;
    if (bilinen[n] != -1) return bilinen[n];
    return bilinen[n] = hizli(n - 1) + hizli(n - 2);
}

int main() {
    std::cout << yavas(20) << " " << adim << " adim, " << hizli(80);
}
```

```cikti
6765 21891 adim, 23416728348467685
```

`yavas(20)` için 22 bin çağrı yapıldı, çünkü `yavas(5)` gibi aynı sorular yüzlerce kez soruldu. `hizli` bulduğunu saklıyor, her n yalnızca bir kez hesaplanıyor. Bu fikre hatırlama (memoization) denir ve dinamik programlamanın kapısıdır.

## Sayma soruları

"Kaç farklı yol var?" sorusunda her seçenek için bir çağrı yap ve sonuçları topla. Merdivende son adım 1 ya da 2 basamaksa `f(n) = f(n - 1) + f(n - 2)`. Durma koşulunda çoğu zaman 1 döner: geçerli tek bir yol bulundu.

## Hanoi

n diski taşımak için üstteki n - 1’i boş direğe, en büyüğü hedefe, sonra n - 1’i onun üstüne. Hamle sayısı 2ⁿ - 1. Ayrıntısını düşünmeden "n - 1’i taşıyabiliyorum" demek yeter.

Izgarada bir bölgeyi boyamak da özyinelemedir: hücreyi işaretle, dört komşuya yayıl. İşaretlemezsen iki komşu birbirini sonsuza kadar çağırır.

# Geri izleme
> Geri izleme | Üretme | Alt kümeler | Sıralamalar

Bütün seçenekleri denemen gerekiyorsa seçimleri sırayla yap, sonuna kadar git, sonra son seçimi geri alıp başkasını dene. Buna geri izleme (backtracking) denir.

```cpp
#include <iostream>
#include <vector>

std::vector<int> v = {1, 2, 3}, secilen;

void dene(int i) {
    if (i == (int)v.size()) {
        std::cout << "{";
        for (int x : secilen) std::cout << x;
        std::cout << "} ";
        return;
    }
    secilen.push_back(v[i]);
    dene(i + 1);
    secilen.pop_back();
    dene(i + 1);
}

int main() {
    dene(0);
}
```

```cikti
{123} {12} {13} {1} {23} {2} {3} {} 
```

Her eleman için iki seçenek var: al ya da alma. Üç elemanda 2³ = 8 sonuç.

`pop_back` satırı işin özü. Fonksiyon döndüğünde dünya, çağrıldığı andaki gibi olmalı. Unutursan önceki denemelerin elemanları birikir.

## Dizilişler

Her konuma, daha önce kullanılmamış elemanları sırayla koy. Kullanılanları bir `bool` dizisinde işaretle, dönünce işareti kaldır. Elemanlar küçükten büyüğe denenirse sonuçlar da sözlük sırasında çıkar.

## Budama

Sonuna kadar gitmeden olmayacağını anlayabiliyorsan dön: toplam hedefi geçtiyse, sayılar pozitifse, devamının anlamı yok. Aynı değerdeki elemanların tekrar aynı sonucu üretmemesi için diziyi sırala ve bir öncekiyle aynı olanı atla.

Süreyi tahmin et: n = 20 için 2ⁿ yaklaşık bir milyon, sorun yok. n = 40 için bir trilyon, başka yol ara.
