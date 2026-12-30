# Ağaç ve özyineleme
> Kavram | Özyineleme | Toplam | Denge | Karşılaştırma | Dönüştürme | Simetri

Ağaç, tepesinde kök olan ve aşağı doğru dallanan bir yapıdır. İkili ağaçta her düğümün en fazla iki çocuğu olur. Çocuğu olmayana yaprak denir. Önemli olan şu: her düğümün altı da başlı başına bir ağaçtır. O yüzden özyineleme tam oturur.

```cpp
#include <algorithm>
#include <iostream>

struct Dugum {
    int x;
    Dugum *sol = nullptr, *sag = nullptr;
};

int yukseklik(Dugum* d) {
    if (!d) return 0;
    return 1 + std::max(yukseklik(d->sol), yukseklik(d->sag));
}
int toplam(Dugum* d) { return d ? d->x + toplam(d->sol) + toplam(d->sag) : 0; }

int main() {
    Dugum d{4}, b{2, &d}, c{3}, a{1, &b, &c};
    std::cout << yukseklik(&a) << " " << toplam(&a);
}
```

```cikti
3 10
```

## Kalıp

- Boş ağacın cevabı ne? Yükseklik için 0, "hepsi pozitif mi" için `true`.
- Sol ve sağın cevabını bildiğini varsay
- Bu düğümle birleştir

Boş düğümü durma koşulu yapmak, yaprağı yapmaktan daha güvenlidir. Tek çocuklu düğümde öteki tarafa indiğinde boşla karşılaşırsın.

## İki ağacı birlikte gezmek

Aynı mı sorusu: ikisi de boşsa evet, yalnızca biri boşsa hayır, değerler farklıysa hayır, yoksa sollar aynı ve sağlar aynı. Simetri için birinin solunu ötekinin sağıyla karşılaştırırsın.

n düğüm için n adım. Ama her düğümde yeniden `yukseklik` çağırırsan n² olabilir, dengeyi sorarken yüksekliği dönüş değeriyle birlikte taşı.

# Gezinti sıraları
> Dolaşma | Gezinti | Kurma

Kökü ne zaman işlediğine göre üç gezinti vardır:

- Önce-kök (preorder): kök, sol, sağ
- Ortada-kök (inorder): sol, kök, sağ
- Sonda-kök (postorder): sol, sağ, kök

```cpp
#include <iostream>

struct Dugum { int x; Dugum *sol = nullptr, *sag = nullptr; };

void gez(Dugum* d, int tur) {
    if (!d) return;
    if (tur == 0) std::cout << d->x;
    gez(d->sol, tur);
    if (tur == 1) std::cout << d->x;
    gez(d->sag, tur);
    if (tur == 2) std::cout << d->x;
}

int main() {
    Dugum d{1}, e{3}, b{2, &d, &e}, c{5}, a{4, &b, &c};
    for (int t = 0; t < 3; ++t) { gez(&a, t); std::cout << " "; }
}
```

```cikti
42135 12345 13254 
```

Yalnızca yazdırma satırının yeri değişti. Ortadaki sonucun sıralı çıkması rastlantı değil, bu bir arama ağacı.

## Hangisi ne işe yarar?

- Önce-kök: ağacı kopyalamak, girinti ile yazdırmak
- Ortada-kök: arama ağacını sıralı okumak
- Sonda-kök: çocuklardan toplanan bilgi (boy, toplam, silme)

## Gezintiden ağaç kurmak

Önce-kök ile ortada-kök birlikte verilirse ağaç tektir. Önce-kökün ilk elemanı köktür. Onu ortada-kökte bul: solundakiler sol alt ağaç, sağındakiler sağ alt ağaç. Kaç eleman olduklarını bilince önce-kökü de aynı yerden ayırırsın. Kökün yerini her seferinde aramak yerine baştan `map`’e koyarsan n adıma iner.

Tek başına bir gezinti çoğu zaman yetmez, aynı diziyi veren birden çok ağaç vardır.

# Kat kat gezmek
> Katlar | BFS

Soru "her katta" diyorsa özyineleme yerine kuyruk kullan. Bir turun başında kuyrukta tam bir kat vardır, boyunu al ve o kadar düğüm işle:

```cpp
#include <iostream>
#include <queue>

struct Dugum { int x; Dugum *sol = nullptr, *sag = nullptr; };

int main() {
    Dugum d{4}, e{5}, f{6}, b{2, &d, &e}, c{3, nullptr, &f}, a{1, &b, &c};
    std::queue<Dugum*> q;
    q.push(&a);
    while (!q.empty()) {
        int boy = q.size(), toplam = 0;
        for (int i = 0; i < boy; ++i) {
            Dugum* x = q.front();
            q.pop();
            toplam += x->x;
            if (x->sol) q.push(x->sol);
            if (x->sag) q.push(x->sag);
        }
        std::cout << toplam << " ";
    }
}
```

```cikti
1 5 15 
```

`boy`’u döngüden önce sakla. Koşula `q.size()` yazarsan çocuklar eklendikçe büyür ve katlar birbirine karışır. Boş ağaçta kuyruğa `nullptr` koyma.

## Aynı iskeletle

- Sağdan görünüm: her katın son düğümü (`i == boy - 1`)
- Zikzak: çift katlarda katı ters çevir
- En yakın yaprak: karşılaştığın ilk yaprağın katı. BFS burada bütün ağacı gezmeden bitirir.
- En geniş kat: en büyük `boy`

Özyinelemeyle de olur: derinliği parametre yap, `sonuc[derinlik]`’e ekle. Sol önce gezildiği için her katta soldan sağa sıra korunur.

# Aşağı ve yukarı taşınan bilgi
> Kökten yaprağa | Yukarı bilgi | Çap | Ortak ata | Maliyet | Karmaşıklık

Ağaç sorularını iki yönle düşün. Parametre bilgiyi aşağı taşır: yoldaki toplam, yoldaki en büyük, derinlik. Dönüş değeri yukarı taşır: alt ağacın boyu, yüksekliği, en iyi yolu.

Kökten yaprağa toplamı hedef olan yol var mı? Aşağı inerken hedeften düş, yaprakta 0 kaldıysa bulundu. Kontrolü boş düğümde yaparsan tek çocuklu düğümler yanlışlıkla yaprak sayılır.

## Döndürdüğün ile aradığın farklı olabilir

En uzun yol (çap) bir düğümde soldan gelip sağa dönebilir. Ama yukarıya ancak tek kolu verebilirsin, çünkü yol iki kez dallanamaz. O yüzden fonksiyon tek kolu döndürür, cevabı dışarıda günceller:

```cpp
#include <algorithm>
#include <iostream>

struct Dugum { int x; Dugum *sol = nullptr, *sag = nullptr; };

int en = 0;
int kol(Dugum* d) {
    if (!d) return 0;
    int l = kol(d->sol), r = kol(d->sag);
    en = std::max(en, l + r);
    return 1 + std::max(l, r);
}

int main() {
    Dugum e{5}, d{4, &e}, g{7}, f{6, nullptr, &g}, b{2, &d, &f}, a{1, &b};
    kol(&a);
    std::cout << en;
}
```

```cikti
4
```

En uzun yol kökten geçmiyor, 2’nin iki kolundan oluşuyor. En büyük yol toplamı aynı koddur, eksi kollar 0 sayılır.

## Ortak ata

İki düğümün en yakın ortak atası: bulduğun düğümü yukarı döndür. Soldan da sağdan da bir şey geldiyse ata burasıdır.

Bir düğüm için birden çok bilgi gerekiyorsa (seçildiğinde, seçilmediğinde) `pair` döndür. Her düğüm bir kez gezildiği için n adım kalır.

# İkili arama ağacı
> Arama ağacı

Kural: her düğümün solundaki her değer ondan küçük, sağındaki her değer ondan büyük. Böylece ararken her adımda bir tarafı bütünüyle atarsın.

```cpp
#include <iostream>

struct Dugum { int x; Dugum *sol = nullptr, *sag = nullptr; };

Dugum* ekle(Dugum* d, int x) {
    if (!d) return new Dugum{x};
    if (x < d->x) d->sol = ekle(d->sol, x);
    else if (x > d->x) d->sag = ekle(d->sag, x);
    return d;
}
bool var(Dugum* d, int x) {
    while (d && d->x != x) d = x < d->x ? d->sol : d->sag;
    return d != nullptr;
}
void sirali(Dugum* d) {
    if (!d) return;
    sirali(d->sol);
    std::cout << d->x << " ";
    sirali(d->sag);
}

int main() {
    Dugum* kok = nullptr;
    for (int x : {5, 2, 8, 6, 1}) kok = ekle(kok, x);
    sirali(kok);
    std::cout << var(kok, 6) << var(kok, 7);
}
```

```cikti
1 2 5 6 8 10
```

Sıralı gezinti değerleri küçükten büyüğe verir. s’inci en küçük, iki eleman arası en küçük fark, geçerli bir arama ağacı mı gibi sorular bu gezintide bir önceki değeri tutarak çözülür.

## Geçerlilik tuzağı

Yalnızca çocuklarla karşılaştırmak yetmez. Sağ alt ağacın derinindeki bir düğüm kökten küçük olabilir. Aşağı inerken izin verilen aralığı (alt, üst) taşı ya da sıralı gezintiyi kontrol et.

## Dengesizlik

Değerler sıralı gelirse ağaç zincire döner ve arama n adım sürer. Sıralı diziden ağaç kurarken ortadaki elemanı kök yapmak dengeyi sağlar. `std::set` ve `std::map` kendini dengede tutan ağaçlardır, bu yüzden hep log n kalırlar.

# Genel ağaçlar
> Genel ağaç | Ebeveyn dizisi | Kök seçmek | Dizide ağaç

Codeforces’ta ağaç düğüm işaretçileriyle değil, n - 1 kenarla ya da her düğümün ebeveyniyle verilir. Çocuk sayısı sınırsızdır. Döngüsüz ve bağlı bir çizgedir.

Kenarla verildiyse bir kök seç ve geldiğin yeri parametre yap, ayrıca "gördüm" dizisine gerek kalmaz:

```cpp
#include <iostream>
#include <vector>

std::vector<std::vector<int>> g(6);
std::vector<int> boy(6);

void gez(int d, int ust) {
    boy[d] = 1;
    for (int k : g[d]) {
        if (k == ust) continue;
        gez(k, d);
        boy[d] += boy[k];
    }
}

int main() {
    for (auto [a, b] : {std::pair{1, 2}, {1, 3}, {3, 4}, {3, 5}}) {
        g[a].push_back(b);
        g[b].push_back(a);
    }
    gez(1, 0);
    for (int d = 1; d <= 5; ++d) std::cout << boy[d] << " ";
}
```

```cikti
5 1 3 1 1 
```

## Ebeveyn dizisi

Her düğümün ebeveyni kendinden küçük numaralıysa özyinelemeye hiç gerek yok. n’den 2’ye doğru gidip `boy[ust[i]] += boy[i]` yaz. Büyük numaralılar önce işlendiği için çocuklar ebeveynden önce hazırdır.

## Dizide duran ağaç

Tam ikili ağaç dizide de tutulur: i’nin çocukları `2i` ve `2i + 1`, ebeveyni `i / 2` (numaralar 1’den). Öncelik kuyruğunun içi böyledir.

## Kök seçmek

Uzunluk ya da toplam soruları için kök genellikle fark etmez, 1’i seç. En uzun yolu iki BFS ile de bulabilirsin: herhangi bir düğümden en uzağa git, oradan yeniden en uzağa. İkinci uzaklık cevaptır.
