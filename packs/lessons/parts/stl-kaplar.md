# vector, deque ve array
> vector | deque | array | Maliyet | erase | Yarışma başlığı

Üçü de elemanları numarayla verir, `v[i]` anlıktır. Farkları nereye hızlı ekleyebildiklerinde:

- `vector` yalnızca sona hızlı ekler ve siler
- `deque` hem başa hem sona hızlı ekler: `push_front`, `pop_front`
- `array<int, 5>` boyu derlemede belli, büyümez

```cpp
deque<int> d = {2, 3};
d.push_front(1);
d.push_back(4);
d.pop_front();
array<int, 3> a = {7, 8, 9};
cout << d.front() << d.back() << " " << a.size() << a[1];
```

```cikti
24 38
```

## Baştan silmenin bedeli

`v.erase(v.begin())` geri kalan herkesi bir sola kaydırır, n adım. Bunu n kez yaparsan n² olur. Sürekli baştan alıyorsan `deque` ya da `queue` kullan.

Ortadan silerken `erase` bir sonraki elemanın yerini döndürür. Döngüde silmek gerekiyorsa o değeri kullan ya da kalanları yeni bir `vector`’e topla.

## Yarışma başlığı

`#include <bits/stdc++.h>` bütün standart başlıkları tek satırda ekler, `using namespace std;` de `std::` yazmaktan kurtarır. GCC’de çalışır, Codeforces ve LeetCode kabul eder. Kalıcı projelerde ikisi de kullanılmaz: derleme uzar ve adlar çakışabilir. Kendi fonksiyonuna `max`, `count`, `left` gibi adlar verirsen yarışma kodunda da çakışma görürsün.

# map ile sözlük kurmak
> map | pair ve map | pair | LeetCode tarzı | Codeforces tarzı

Sayma dizisinde değerler numara oluyordu. Değer bir kelime ya da 10⁹ gibi büyük bir sayıysa dizi yetmez. `map` her anahtara bir değer bağlar:

```cpp
map<string, int> adet;
for (string k : {"elma", "armut", "elma", "kiraz", "elma"}) ++adet[k];
for (auto& [kelime, n] : adet) cout << kelime << n << " ";
```

```cikti
armut1 elma3 kiraz1 
```

`adet["elma"]` anahtar yoksa onu 0 değeriyle yaratır, o yüzden `++` ilk seferde de çalışır. Gezerken anahtarlar küçükten büyüğe gelir. Her işlem yaklaşık log n adımdır.

## Yaratmadan sormak

Yalnızca var mı diye bakacaksan `adet[k]` yazma, olmayan anahtarı ekler ve boyu büyütür. `adet.count(k)` 0 ya da 1 döndürür. `adet.find(k)` yerini verir, yoksa `adet.end()`.

```cpp
map<string, int> m = {{"a", 1}};
cout << m.count("b") << m.size();
if (m["b"] == 0) cout << m.size();
```

```cikti
012
```

## Gördüğünü hatırlamak

Pek çok LeetCode sorusu tek kalıba iner: diziyi gezerken "bana gereken değer daha önce geçti mi?" diye sor, sonra eldekini kaydet. Toplamı hedef olan iki sayıda gereken `hedef - x`’tir. Önce sorup sonra kaydetmezsen eleman kendisiyle eşleşir.

En çok geçeni bulmak için `map`’i gezip en büyük değeri ara. Değere göre sıralamak istersen `{değer, anahtar}` ikililerini bir `vector`’e döküp sırala.

# set ve multiset
> set | multiset

`set` her değeri bir kez tutar ve hep sıralı kalır. İki soruya hızlı cevap verir: bu değer var mı, ve buna en yakın hangisi?

```cpp
set<int> s;
for (int x : {5, 2, 8, 2, 5}) s.insert(x);
cout << s.size() << " " << *s.begin() << " " << *s.rbegin() << " " << s.count(8);
```

```cikti
3 2 8 1
```

İkinci 2 ve 5 eklenmedi. "Kaç farklı değer var?" sorusunun cevabı bir set’in boyudur.

`insert` sonucunun `second`’ı eklenip eklenmediğini söyler, yani "bunu ilk kez mi görüyorum?" sorusu tek satırdır: `if (!s.insert(x).second)` daha önce görülmüş.

## En yakın büyük

`s.lower_bound(x)` x’e eşit ya da ondan büyük ilk elemanı verir. Yoksa `s.end()` döner, ona `*` ile bakma. Bir geriye gidersen x’ten küçük en büyüğe ulaşırsın, ama önce `s.begin()` olmadığını kontrol et.

`std::lower_bound(s.begin(), s.end(), x)` yazma. Çalışır ama set’te ileri atlayamadığı için yavaştır, üye olanı kullan.

## multiset

Aynı değerden birden çok tutar. Silerken dikkat: `ms.erase(5)` bütün 5’leri siler. Birini silmek için yerini ver:

```cpp
multiset<int> ms = {5, 5, 3};
ms.erase(ms.find(5));
cout << ms.size() << " " << *ms.rbegin();
```

```cikti
2 5
```

En büyüğü, en küçüğü ve rastgele birini sürekli silip eklemen gerekiyorsa multiset en rahat yapıdır.

# unordered_map ve unordered_set
> unordered_map | unordered_set | Hız

`map` ağaç kullanır, her işlem log n. `unordered_map` ise anahtardan bir sayı (hash) hesaplayıp doğrudan o kutuya gider, ortalama tek adım. Kullanımı aynıdır:

```cpp
unordered_map<int, int> adet;
for (int x : {7, 3, 7, 7}) ++adet[x];
cout << adet[7] << adet.count(5);
```

```cikti
30
```

## Ne kaybediyorsun?

- Sıra yok. Gezerken elemanlar rastgele görünen bir sırayla gelir, çıktıyı sıralı istiyorsan `map`.
- `lower_bound` yok, en yakın değer sorulamaz.
- `pair` ve `vector` anahtar olarak doğrudan kullanılamaz.

## Gerçekte ne kadar hızlı?

10⁵ elemanda ikisi de anında biter, fark etmez. 10⁶ ve üstünde `unordered_map` çoğu zaman 3–5 kat hızlıdır. Boyu önceden biliyorsan `adet.reserve(n);` yazmak işe yarar.

Codeforces’ta bir de kötü niyet sorunu vardır. Başkaları senin kodunu bozmak için özel girdi hazırlayabilir, aynı kutuya düşen anahtarlar işlemi n adıma çıkarır. Orada ya `map` kullan ya da veriyi sıralayıp gez.

Karar sırası: değerler küçük tam sayıysa dizi, sıra gerekiyorsa `map`, ikisi de değilse `unordered_map`.

# Yığın ve kuyruk
> stack | queue

`stack` son gireni ilk çıkarır, üst üste konmuş tabaklar gibi. `queue` ilk gireni ilk çıkarır, banka sırası gibi.

```cpp
stack<int> y;
queue<int> k;
for (int x : {1, 2, 3}) { y.push(x); k.push(x); }
cout << y.top() << k.front();
y.pop();
k.pop();
cout << y.top() << k.front();
```

```cikti
3122
```

`pop` değer döndürmez, önce `top` ya da `front` ile bak, sonra çıkar. Boşken bakmak programı çökertir, `empty()` kontrolünü önce yap.

## Yığının işi: en son açılanı bulmak

Parantez eşleştirmede her kapanan, en son açılanla eşleşmelidir:

```cpp
string s = "([]{})";
stack<char> y;
bool iyi = true;
for (char c : s) {
    if (c == '(' || c == '[' || c == '{') y.push(c);
    else {
        char bekle = c == ')' ? '(' : c == ']' ? '[' : '{';
        if (y.empty() || y.top() != bekle) { iyi = false; break; }
        y.pop();
    }
}
cout << (iyi && y.empty());
```

```cikti
1
```

Sondaki `y.empty()` olmazsa `((` metni geçerli sayılır.

## Bekleyenler yığını

"Her eleman için sağındaki ilk daha büyük eleman" sorularında cevabını bulamamış elemanlar yığında bekler. Yeni gelen büyükse, ondan küçük bekleyenlerin hepsinin cevabı odur, onları çıkarırsın. Her eleman bir kez girer bir kez çıkar, toplam n adım. Sıcaklık, bina ve histogram soruları hep bu fikirdir.

Kuyruk ise sırayla işlenen işlerde ve çizgelerde (BFS) kullanılır.

# Öncelik kuyruğu
> priority_queue

Her an en büyük elemanı isteyen ama hepsinin sıralı durmasına ihtiyaç duymayan işler için. Eklemek ve en büyüğü almak log n, bakmak anlıktır.

```cpp
priority_queue<int> q;
for (int x : {3, 9, 4}) q.push(x);
cout << q.top();
q.pop();
cout << q.top();
priority_queue<int, vector<int>, greater<int>> k;
for (int x : {3, 9, 4}) k.push(x);
cout << " " << k.top();
```

```cikti
94 3
```

İkinci yazım en küçüğü üste alır. `greater` ile küçük geldiğine şaşırma: karşılaştırma "kim aşağıda dursun" diye düşünülür. Kısa yol, sayıları eksi işaretiyle eklemektir.

## Nerede kullanılır?

- Sürekli en büyük iki taşı birleştirmek, en ucuz ipi seçmek
- k. en büyük: boyu k olan bir en küçük kuyruğu tut, taşınca en küçüğü at. Sonunda üstteki cevaptır ve bellekte yalnızca k eleman vardır.
- Dijkstra’da en yakın düğümü almak

```cpp
vector<int> v = {5, 1, 9, 7, 3};
int k = 2;
priority_queue<int, vector<int>, greater<int>> q;
for (int x : v) {
    q.push(x);
    if ((int)q.size() > k) q.pop();
}
cout << q.top();
```

```cikti
7
```

## Yapamadıkları

Ortadan silemez, içini gezemezsin. Rastgele birini silmen gerekiyorsa `multiset` kullan. İkili (`pair`) koyarsan önce `first`’e göre sıralanır.

# Hangi kabı seçmeliyim?
> Seçim | bitset

Kabı adından değil, en çok yapacağın işten seç:

- Sırayla dolaşmak, numarayla ulaşmak: `vector`
- İki uçtan ekleyip silmek: `deque`
- Bu değer var mı: `unordered_set`, sıra da lazımsa `set`
- Kaç kez geçti, neye karşılık geliyor: `map` ya da `unordered_map`
- Hep en büyüğü: `priority_queue`
- En son geleni: `stack`, ilk geleni: `queue`
- En yakın büyük ya da küçük: `set::lower_bound`

Veri bir kez gelip sonra hiç değişmiyorsa çoğu zaman en iyisi `vector`’e doldurup sıralamaktır. Bellekte yan yana durduğu için ağaç yapılarından belirgin biçimde hızlıdır.

## Şüphedeysen say

Kısıta bak, işlemleri çarp. 10⁵ eleman için her birinde n adımlık `find` çağırmak 10¹⁰ eder, set ile 10⁵ × 17.

## bitset

Yalnızca evet hayır tutacaksan `bitset<N>` her bilgiyi tek bitte saklar ve 64 tanesini birden işler:

```cpp
bitset<8> b(13);
b[1] = 1;
cout << b << " " << b.count() << " " << (b << 2);
```

```cikti
00001111 4 00111100
```

`b << k` bütün bitleri k kaydırır. "Bu sayılarla hangi toplamlar elde edilir?" sorusunda `b |= b << x;` tek satırı, bütün toplamları bir seferde günceller. Boyu derlemede sabit olmalı.
