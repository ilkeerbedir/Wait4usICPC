# Çizge ve gösterimi
> Kavram | Gösterim | Komşuluk listesi | Derece | Yönlü çizge | Basit yürüyüş | Seçim

Çizge (graph), düğümler ve onları birbirine bağlayan kenarlardan oluşur. Şehirler ve yollar, kişiler ve arkadaşlıklar, dersler ve ön koşullar hep çizgedir. Soruda "birbirine bağlı şeyler" görüyorsan aklına bu gelsin.

En kullanışlı gösterim komşuluk listesi: her düğüm için komşularının listesi.

```cpp
int n, m;
cin >> n >> m;
vector<vector<int>> g(n + 1);
for (int i = 0; i < m; ++i) {
    int a, b;
    cin >> a >> b;
    g[a].push_back(b);
    g[b].push_back(a);
}
for (int d = 1; d <= n; ++d) cout << g[d].size() << " ";
```

```girdi
4 3
1 2
2 3
2 4
```

```cikti
1 3 1 1 
```

Yönsüz çizgede kenar iki listeye de yazılır, yönlü çizgede yalnızca `g[a]`’ya. Birini unutmak en sık yapılan hatadır.

Bir düğümün komşu sayısına derece denir. Yönsüz çizgede derecelerin toplamı kenar sayısının iki katıdır. "Herkesin tanıdığı kişi", "yıldızın merkezi" gibi sorular yalnızca dereceyle çözülür, gezmeye gerek kalmaz.

## Öteki gösterimler

- Tablo: `a[u][v]` kenar var mı. n² bellek, n ≤ 1000 için olur, "bu ikisi bağlı mı" sorusu anlıktır.
- Kenar listesi: kenarları sıralayacaksan
- Izgara: komşular dört yöndeki hücrelerdir, listeye gerek yok

Her düğümden tek bir ok çıkıyorsa gezinti düz bir `while` döngüsüdür: `d = sonraki[d]`.

# BFS: dalga dalga gezmek
> BFS | BFS, ızgara | Izgara | Durum çizgesi | Ağırlık yok, sayım var

Suya atılan taşın dalgası gibi: önce 1 adım uzaktakiler, sonra 2, sonra 3... Kenarların hepsi eşitse BFS en kısa yolu verir, çünkü bir düğüme ilk ulaştığın an en erken andır.

```cpp
vector<string> t = {"S.#", "..#", "#.C"};
int n = 3, m = 3;
vector<vector<int>> u(n, vector<int>(m, -1));
queue<pair<int, int>> q;
q.push({0, 0});
u[0][0] = 0;
int ds[] = {1, -1, 0, 0}, dk[] = {0, 0, 1, -1};
while (!q.empty()) {
    auto [s, k] = q.front();
    q.pop();
    for (int y = 0; y < 4; ++y) {
        int a = s + ds[y], b = k + dk[y];
        if (a < 0 || a >= n || b < 0 || b >= m || t[a][b] == '#' || u[a][b] != -1) continue;
        u[a][b] = u[s][k] + 1;
        q.push({a, b});
    }
}
cout << u[2][2];
```

```cikti
4
```

`u` hem uzaklık hem "gördüm" işareti, -1 henüz ulaşılmadı demek. İşareti kuyruğa koyarken ver. Çıkarırken verirsen aynı hücre kuyruğa defalarca girer.

Koşulda önce sınır, sonra içerik sınanır.

## Birden çok kaynak

"Her hücrenin en yakın 0’a uzaklığı" sorusunda bütün 0’ları baştan kuyruğa koy, uzaklıkları 0 olsun. Dalga hepsinden birden yayılır, tek BFS yeter.

## Düğüm illa bir yer değildir

Kilit şifresi, bir sayı, tahtanın durumu da düğüm olabilir. Kenar tek hamledir. "En az kaç hamlede" ve bütün hamleler eşit bedelliyse BFS’tir, görülenleri `set` ile tutarsın.

# DFS: dibine kadar gitmek
> DFS | Izgarada DFS | Bileşen | İki renk

DFS bir komşuya girer, oradan bir komşuya, gidecek yer kalmayınca geri döner. Yolları karşılaştırmaz, "buradan nerelere ulaşılır?" sorusuna cevap verir.

```cpp
#include <iostream>
#include <vector>

std::vector<std::vector<int>> g(7);
std::vector<bool> gordum(7);

int gez(int d) {
    gordum[d] = true;
    int boy = 1;
    for (int k : g[d])
        if (!gordum[k]) boy += gez(k);
    return boy;
}

int main() {
    for (auto [a, b] : {std::pair{1, 2}, {2, 3}, {4, 5}}) {
        g[a].push_back(b);
        g[b].push_back(a);
    }
    for (int d = 1; d <= 6; ++d)
        if (!gordum[d]) std::cout << gez(d) << " ";
}
```

```cikti
3 2 1 
```

Her çağrı bir bağlı parçayı (bileşen) bitirir. Kaç kez başlattığın parça sayısıdır. Ada sayma sorusu aynı şeyin ızgaradaki hâli: kara bulunca bütün adayı işaretle, sayacı artır.

n + m adım, çünkü her düğüm bir kez, her kenar iki kez görülür.

## İki renge boyamak

Komşular farklı renkte olacak biçimde iki renk yeter mi? Başlangıca bir renk ver, komşularına ötekini. Boyalı bir komşu seninle aynı renkteyse olmaz. Bu, çizgede tek uzunlukta döngü olmamasıyla aynı şeydir.

## Döngü

Yönsüz çizgede geldiğin düğüm dışında görülmüş bir komşu varsa döngü vardır. Yönlü çizgede "görüldü" yetmez, "şu an yolun üzerinde" bilgisi gerekir, üç durum tutulur.

Derinlik 10⁵’i aşabiliyorsa özyineleme yığını taşırabilir, `stack` ile yaz ya da BFS kullan.

# Birleştir-bul
> Birleştir bul | Birleştir-bul

"Bu ikisi aynı grupta mı?" ve "şu iki grubu birleştir" isteklerinin sırayla geldiği sorular için. Her grubun bir temsilcisi olur, `ust[x]` x’in bir üstünü gösterir, temsilci kendisini gösterir.

```cpp
#include <iostream>
#include <numeric>
#include <vector>

struct Gruplar {
    std::vector<int> ust;
    int adet;
    Gruplar(int n) : ust(n), adet(n) { std::iota(ust.begin(), ust.end(), 0); }
    int bul(int x) { return ust[x] == x ? x : ust[x] = bul(ust[x]); }
    bool birlestir(int a, int b) {
        a = bul(a);
        b = bul(b);
        if (a == b) return false;
        ust[a] = b;
        --adet;
        return true;
    }
};

int main() {
    Gruplar g(5);
    std::cout << g.birlestir(0, 1) << g.birlestir(1, 2) << g.birlestir(0, 2) << " " << g.adet;
}
```

```cikti
110 3
```

Üçüncü birleştirme 0 döndürdü, çünkü 0 ile 2 zaten aynı gruptaydı. Bu bilgi değerlidir: yönsüz çizgeye bu kenarı eklemek döngü oluşturur.

`ust[x] = bul(...)` kısmı yolu kısaltır, bir sonraki soru anında cevaplanır. Bu olmazsa uzun zincirler oluşur ve her soru n adım sürebilir.

## Hata kaynağı

`ust[a] = b` yazmadan önce ikisinin de temsilcisini bul. Temsilcileri değil elemanların kendilerini bağlarsan grubun geri kalanı kopar.

## Ne zaman BFS değil?

Çizge bir kez verilip soruluyorsa BFS ya da DFS yeter. Kenarlar zamanla ekleniyorsa birleştir-bul. Kenar silmeyi desteklemez, silme varsa istekleri sondan başa işleyip eklemeye çevirmek bilinen bir numaradır.

# Topolojik sıralama
> Sıralama

Yönlü çizgede her ok "önce bu, sonra şu" diyorsa hepsine uyan bir sıra bulmak. Derslerin ön koşulları, derlenecek dosyalar, giyinme sırası.

Yöntem: önünde hiçbir şey beklemeyenlerden başla. Birini bitirince ona bağlı olanların bekleme sayısı bir azalır, 0’a inen sıraya girer.

```cpp
int n = 4;
vector<pair<int, int>> once = {{0, 1}, {0, 2}, {1, 3}, {2, 3}};
vector<vector<int>> g(n);
vector<int> bekler(n);
for (auto [a, b] : once) {
    g[a].push_back(b);
    ++bekler[b];
}
queue<int> q;
for (int i = 0; i < n; ++i)
    if (bekler[i] == 0) q.push(i);
vector<int> sira;
while (!q.empty()) {
    int d = q.front();
    q.pop();
    sira.push_back(d);
    for (int k : g[d])
        if (--bekler[k] == 0) q.push(k);
}
for (int d : sira) cout << d << " ";
cout << ((int)sira.size() == n ? "tamam" : "dongu var");
```

```cikti
0 1 2 3 tamam
```

## Döngü varsa

Birbirini bekleyen düğümler hiçbir zaman 0’a inmez ve sıraya giremez. Sonunda listede n’den az düğüm varsa döngü vardır, geçerli sıra yoktur. Yönlü çizgede döngü aramanın en kolay yolu budur.

Birden çok geçerli sıra olabilir. Sözlük sırasında en küçüğü isteniyorsa `queue` yerine en küçüğü veren `priority_queue` kullan.

## Üstüne DP

Bu sırayla gezince bir düğüme geldiğinde öncekilerin hepsi hazırdır. Döngüsüz çizgede en uzun yol ya da yol sayısı, sırayla giderken komşuları güncelleyerek bulunur.

# Ağırlıklı en kısa yol
> Ağırlıklı | Dijkstra | 0-1 BFS | Bütün çiftler

Yolların uzunlukları farklıysa BFS yanılır, az kenarlı yol kısa olmayabilir. Dijkstra her adımda başlangıca en yakın bitmemiş düğümü alır. Uzunluklar eksi değilse ona daha kısa bir yoldan gelinemez, çünkü öteki yollar zaten daha uzaktan geçer.

```cpp
int n = 4;
vector<vector<pair<int, int>>> g(n + 1);
auto yol = [&](int a, int b, int w) { g[a].push_back({b, w}); g[b].push_back({a, w}); };
yol(1, 2, 7); yol(1, 3, 2); yol(3, 2, 3); yol(2, 4, 1);
vector<long long> u(n + 1, 1e18);
priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> q;
u[1] = 0;
q.push({0, 1});
while (!q.empty()) {
    auto [d, a] = q.top();
    q.pop();
    if (d > u[a]) continue;
    for (auto [b, w] : g[a])
        if (d + w < u[b]) {
            u[b] = d + w;
            q.push({u[b], b});
        }
}
cout << u[2] << " " << u[4];
```

```cikti
5 6
```

`if (d > u[a]) continue;` eski kayıtları atlar. Kuyruktan eleman silinemediği için aynı düğüm birkaç kez girebilir. İkilide uzaklık başta durmalı, sıralama ona göre yapılır.

## Başka durumlar

- Kenarlar yalnızca 0 ve 1 ise kuyruk yerine `deque`: 0’lık geçişi başa, 1’liği sona koy
- Bütün ikililer isteniyor ve n ≤ 400 ise Floyd–Warshall: üç döngü, en dışta ara düğüm
- En fazla k kenar kullanılabiliyorsa bütün kenarları k tur gevşet, her turda önceki turun değerlerinden oku
- Eksi ağırlık varsa Dijkstra yanlış sonuç verir

Hepsini en ucuza bağlamak başka bir sorudur: kenarları ucuzdan pahalıya sırala, birleştir-bul ile döngü yapmayanları al.
