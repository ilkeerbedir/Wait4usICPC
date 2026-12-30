# Açgözlü düşünmek ve ispatlamak
> Fikir | Açgözlü | Karşı örnek | İspat | Kanıt | Seçim | LeetCode tarzı | Codeforces tarzı

Açgözlü (greedy) yöntem her adımda o an en iyi görünen seçimi yapar ve geri dönmez. Kısa ve hızlıdır. Zor kısmı kod değil, doğru olup olmadığını bilmek.

Para üstü verirken en büyük paradan başlamak bizim paralarımızda çalışır. Ama paralar 1, 3, 4 olsaydı 6 lira için 4 + 1 + 1 verirdin, oysa 3 + 3 iki para eder. Aynı fikir, başka sayılarla yanlış.

```cpp
vector<int> para = {4, 3, 1};
int kalan = 6, adet = 0;
for (int p : para) {
    adet += kalan / p;
    kalan %= p;
}
cout << adet;
```

```cikti
3
```

## Önce çürütmeye çalış

Bir kural aklına gelince küçük bir örnekle onu yıkmayı dene: 2 ya da 3 eleman, eşit değerler, bir çok büyük bir çok küçük. Beş dakikada bozamıyorsan ispatı düşün.

## Takas ispatı

En sık kullanılan ispat: en iyi çözümü al, senin seçiminle başlamıyor olsun. İçindeki bir şeyi senin seçiminle değiştir. Sonuç kötüleşmiyorsa senin seçiminle başlayan bir en iyi çözüm de vardır.

Emin olamıyorsan küçük girdilerde bütün ihtimalleri deneyen yavaş bir program yaz ve rastgele örneklerde karşılaştır. İlk farklı sonuç sana karşı örneği verir.

# Sırala, sonra al ya da eşle
> Sırala ve al | Sırala ve eşle | Uçlar | Eşleştirme | Yerleştirme | Kaynak | Harcama | Ardışık | Çift indirme | İşaret

Açgözlü soruların yarısı `sort` ile başlar. Paran belli, en çok ürünü almak istiyorsan ucuzdan başla:

```cpp
vector<int> fiyat = {7, 2, 9, 4, 3};
int para = 12, adet = 0;
sort(fiyat.begin(), fiyat.end());
for (int f : fiyat) {
    if (f > para) break;
    para -= f;
    ++adet;
}
cout << adet << " " << para;
```

```cikti
3 3
```

Neden doğru? Pahalı bir ürünü, almadığın daha ucuz biriyle değiştirmek adedi azaltmaz, cebinde daha çok para bırakır.

## Eşleştirmek

İki listeyi de sırala. En küçük isteği, ona yeten en küçük şeyle karşıla. Büyük kaynağı küçük isteğe harcamak israftır.

## Uçları eşlemek

Kapasitesi belli teknelere ikişer kişi bindiriyorsan en ağırı en hafifle dene. Sığıyorsa birlikte, sığmıyorsa ağır tek başına gider. En ağır, en hafifle bile sığmıyorsa kimseyle sığmaz.

"En büyük ikili toplam en az olsun" sorusunda da en küçükle en büyüğü eşlersin.

## Hangi sıraya göre?

Fiyata mı, değere mi, farka mı? İki elemanı yan yana koyup yerlerini değiştir, hangisinin önce gelmesi sonucu iyileştiriyorsa ölçüt odur. İki şubeye adam gönderme gibi sorularda ölçüt maliyetin kendisi değil, iki maliyetin farkıdır.

# Aralıklar ve zaman
> Aralık seçme | Aralık | Bitişe göre | Zaman | Teslim tarihi

Çakışmayan en çok etkinliği seçmek istiyorsun. En erken başlayanı almak yanlıştır, çok uzun olabilir. En kısayı almak da yanlıştır, iki etkinliğin arasına girip ikisini bozabilir. Doğrusu en erken biteni almak: geriye en çok zaman o bırakır.

```cpp
vector<pair<int, int>> e = {{1, 4}, {3, 5}, {0, 6}, {5, 7}, {8, 9}};
sort(e.begin(), e.end(), [](auto& a, auto& b) { return a.second < b.second; });
int son = -1, adet = 0;
for (auto [b, s] : e)
    if (b >= son) {
        ++adet;
        son = s;
    }
cout << adet;
```

```cikti
3
```

`>=` mi `>` mi? Biri biterken öteki başlayabiliyorsa `>=`. Soruda mutlaka yazar.

## Aynı sıralama, başka sorular

- En az kaç aralık silinmeli: hepsi eksi seçilebilen
- Balonları en az okla patlat: oku ilk biten balonun bitişine at, ona değen herkes gider
- Aralığı en az parçayla kapla: başlangıca göre sırala, bulunduğun yeri kapsayanlardan en uzağa ulaşanı seç

## Teslim tarihi

İşlerin süreleri ve teslim tarihleri varsa ve en büyük gecikmeyi azaltmak istiyorsan teslim tarihi yakın olandan başla. Toplam bekleme süresini azaltmak istiyorsan kısa işten başla, çünkü öndekinin süresini arkadaki herkes bekler.

Aynı anda kaç kişi olduğu soruluyorsa seçim yoktur, giriş ve çıkışları sıralayıp sayarsın.

# Tek geçişte karar
> Tek geçiş | İki yön | Dengeleme | Metin | Say | Bölme | Sondan başa | Çevrim | Hız turu

Bazı sorularda sıralamaya bile gerek yok, soldan sağa giderken yeterli bilgiyi taşımak yeter.

```cpp
vector<int> v = {2, 3, 1, 1, 4};
int uzak = 0;
for (int i = 0; i < (int)v.size() && i <= uzak; ++i) uzak = max(uzak, i + v[i]);
cout << (uzak >= (int)v.size() - 1 ? "ulasir" : "ulasmaz");
```

```cikti
ulasir
```

Zıplama oyununda hangi taşlara bastığın önemli değil, ulaşabildiğin en uzak yer yeter. Sorunun gerçekte istediği tek bilgiyi bulmak bu tür soruların anahtarıdır.

## İki yönden

Her çocuk puanı kendinden düşük komşusundan fazla şeker almalı. İki komşuyu birden düşünmek zor. Soldan sağa yalnızca sol komşuyu, sağdan sola yalnızca sağ komşuyu düzelt, ikisinin büyüğünü al.

## Dengeleme

Parantez ya da iki tür harf varsa tek sayaç taşı. Sayaç 0’a döndüğü her yer dengeli bir parçanın sonudur, en çok parçayı orada keserek elde edersin. Sayaç eksiye düşüyorsa düzeltme gereklidir.

## Sondan başa

Sonraki seçim öncekini etkiliyorsa sondan başlamak işi kolaylaştırabilir. "Hedef sayıya en az işlemle ulaş" sorularında ileri gitmek yerine hedeften geri dönmek seçenekleri teke indirir: çiftse ikiye böl, tekse bir çıkar.

## Yalnızca saymak

En uzun palindromu kurmak için harflerin yerini düşünmene gerek yok. Çiftlerin sayısı ve ortaya konacak bir tek yeter. Dizmeden önce sayılarla çözülüp çözülmediğine bak.

# Öncelik kuyruğuyla seçmek
> Öncelikli kuyruk | Öncelik kuyruğu

Seçenekler zamanla değişiyorsa bir kez sıralamak yetmez. Her adımda en iyiyi veren ve yeni gelenleri kabul eden bir yapı gerekir: `priority_queue`.

```cpp
vector<int> ip = {4, 3, 2, 6};
priority_queue<int, vector<int>, greater<int>> q(ip.begin(), ip.end());
int bedel = 0;
while (q.size() > 1) {
    int a = q.top(); q.pop();
    int b = q.top(); q.pop();
    bedel += a + b;
    q.push(a + b);
}
cout << bedel;
```

```cikti
29
```

İki ipi bağlamak uzunlukları toplamı kadar tutuyor. Erken bağlanan ip sonraki her bağlamada yeniden sayılır, bu yüzden önce en kısalar. 2 + 3 = 5, 4 + 5 = 9, 6 + 9 = 15, toplam 29.

## Açılan seçenekler

Projelerin bir kısmı yeterli paran olunca açılıyorsa: gereken paraya göre sırala, paran yettikçe kârlarını kuyruğa at, en kârlıyı al. Sırala ve kuyruğu birlikte kullanmak çok yaygın bir kalıptır.

## Pişman olmak

Bazen geleni al, bozulursa en kötüsünü geri ver. "İçtiğin iksirlerle canın hiç eksiye düşmesin, en çok kaç tane?" sorusunda her iksiri iç, can eksiye düşünce içtiklerinin en zararlısını iptal et. En zararlıyı bulmak kuyruğun işidir.

n seçim için n log n adım. Her adımda bütün diziyi tarayıp en iyiyi aramak n² olurdu.
