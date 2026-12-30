# İki uçtan ortaya
> İki uç | İki uçtan | Karşılıklı | Fikir | Üçlü | Yağmur | Seçim | Codeforces tarzı

Sıralı dizide toplamı hedef olan iki sayı arıyorsun. Bütün ikililer n² eder. Bunun yerine biri başta biri sonda iki numara tut. Toplam küçükse soldakini ilerlet, büyükse sağdakini geri al.

```cpp
vector<int> v = {1, 3, 4, 6, 9, 11};
int l = 0, r = v.size() - 1, hedef = 10;
while (l < r) {
    int t = v[l] + v[r];
    if (t == hedef) break;
    if (t < hedef) ++l;
    else --r;
}
cout << v[l] << "+" << v[r];
```

```cikti
1+9
```

## Neden hiçbir şey kaçmıyor?

Toplam küçükse `v[l]`’nin eşi olamaz: en büyük kalan elemanla bile yetmedi. O yüzden `l` güvenle atılır. Bu cümleyi kuramıyorsan iki işaretçi o soruya uymuyordur. Dizi sıralı değilken çalışmamasının sebebi de budur.

## Üçlüler

Birinci elemanı döngüyle sabitle, kalan ikisi için iki uçtan yürü. n³ yerine n². Aynı üçlüyü tekrar yazmamak için eşit komşuları atla.

## Su ve duvar

İki duvar arasındaki su miktarını kısa olan belirler. Kısa duvarı bırakıp uzunu kaydırmak hiçbir zaman işe yaramaz, genişlik azalır, yükseklik artmaz. O hâlde hep kısa olanı ilerlet.

## Ne zaman?

Metin palindrom mu, ağırları teknelere eşleştir, iki uçtan kart al gibi sorularda uçlara bakmak doğaldır. Sıra önemsizse önce sıralayıp sonra bu yöntemi kullanabilirsin.

# Aynı yönde: hızlı ve yavaş
> Aynı yön | Aynı yönde | Hızlı yavaş | Hızlı ve yavaş

Diziyi yerinde temizlerken iki numara aynı yöne gider. Biri okur, öteki yazılacak yeri gösterir:

```cpp
vector<int> v = {0, 4, 0, 7, 0, 5};
int yaz = 0;
for (int oku = 0; oku < (int)v.size(); ++oku)
    if (v[oku] != 0) v[yaz++] = v[oku];
while (yaz < (int)v.size()) v[yaz++] = 0;
for (int x : v) cout << x << " ";
```

```cikti
4 7 5 0 0 0 
```

`yaz` hiçbir zaman `oku`’yu geçmez, bu yüzden henüz okunmamış bir şeyin üzerine yazılmaz. `erase` ile silmeye göre hem hızlı hem hatasızdır. Sıralı dizide tekrar temizlemek için koşul "yazılan son elemandan farklıysa" olur.

## Bağlı listede

Ortayı bulmak için yavaş bir, hızlı iki adım atar. Hızlı sona varınca yavaş ortadadır. Sondan k’inci düğüm için hızlıyı önce k adım ileri gönder, sonra ikisini birlikte yürüt.

## Döngü yakalamak

Listede halka varsa hızlı ile yavaş mutlaka aynı düğümde buluşur, pistte tur bindiren koşucu gibi. Halka yoksa hızlı sona ulaşır. Buluştuktan sonra birini başa alıp ikisini birer adım yürütürsen halkanın girişinde karşılaşırlar.

Bu fikir yalnızca listeye özel değil. "Her sayıdan bir sonrakine geç" kuralı olan her dizi er geç döngüye girer ve aynı yöntemle bulunur, ek bellek istemez.

# İki dizi üzerinde yürümek
> İki dizi | Birleşme

İki sıralı dizide her birine bir numara ver. Hangisinin elemanı küçükse onu ilerlet:

```cpp
vector<int> a = {1, 3, 3, 7}, b = {3, 3, 4, 7, 9};
int i = 0, k = 0;
while (i < (int)a.size() && k < (int)b.size()) {
    if (a[i] == b[k]) { cout << a[i] << " "; ++i; ++k; }
    else if (a[i] < b[k]) ++i;
    else ++k;
}
```

```cikti
3 3 7 
```

Ortak elemanlar bulundu. Küçük olanı ilerletmek güvenli, çünkü ötekinde ondan küçük bir şey kalmadı. Toplam n + m adım.

## Aynı iskelet, başka sorular

- Birleştirmek: küçüğü sonuca yaz, biri bitince ötekinin kalanını ekle
- Alt dizi mi: `s`’nin harflerini `t`’de sırayla ara, eşleşince `s`’de ilerle, `t`’de hep ilerle
- Eşleştirmek: en küçük istekten başla, yeten ilk şeyi ver
- Aralık kesişimi: kesişim `max(başlar)` ile `min(bitişler)` arasıdır, önce bitenden ilerle

## Yerinde birleştirme

İlk dizinin sonunda boş yer varsa baştan değil sondan doldur. En büyükleri sona yazarsan okunmamış elemanların üzerine basmazsın.

En sık hata, döngü bitince kalan elemanları unutmaktır. İki diziden biri mutlaka önce biter, ötekinde hâlâ eleman olabilir.

Dizilerden biri sıralı değilse bu yöntem çalışmaz. Önce sırala ya da `map` ile say.

# Sabit boylu pencere
> Sabit pencere | Pencere

"Art arda k elemanın en büyük toplamı" sorusunda her pencereyi baştan toplamak n · k eder. Pencere bir sağa kayınca yalnızca iki şey değişir: soldan biri çıkar, sağdan biri girer.

```cpp
vector<int> v = {2, 1, 5, 1, 3, 2};
int k = 3, t = 0, en = -1e9;
for (int i = 0; i < (int)v.size(); ++i) {
    t += v[i];
    if (i >= k) t -= v[i - k];
    if (i >= k - 1) en = max(en, t);
}
cout << en;
```

```cikti
9
```

`i >= k` ise pencereden çıkan eleman `v[i - k]`. `i >= k - 1` olunca ilk tam pencere hazır demektir. `en`’i 0 ile başlatma, bütün sayılar eksi olabilir.

## Toplam dışında

Pencerede tuttuğun şey her zaman toplam olmak zorunda değil:

- Kaç sesli harf var: girince artır, çıkınca azalt
- Kaç farklı değer var: `map` ile say, sayısı 0 olanı sil, boyuna bak
- Harfler aranan kelimenin karışığı mı: 26’lık iki sayacı karşılaştır

## Pencerenin en büyüğü

En büyük eleman pencereden çıkınca yenisini bulmak zordur. `deque` içinde numara tut: yeni gelen, arkadaki kendinden küçükleri siler, çünkü onlar artık hiçbir zaman en büyük olamaz. Önde duran en büyüktür, penceresi geçince önden atılır. Her numara bir kez girip bir kez çıkar, toplam n adım.

# Esnek pencere
> Kayan pencere | Esnek pencere

Pencerenin boyu belli değil, bir koşulu sağlayan en uzun ya da en kısa parça aranıyor. Sağ ucu her adımda ilerlet, koşul bozulunca sol ucu ilerleterek düzelt.

```cpp
string s = "abcabbd";
vector<int> adet(256);
int l = 0, en = 0;
for (int r = 0; r < (int)s.size(); ++r) {
    ++adet[s[r]];
    while (adet[s[r]] > 1) --adet[s[l++]];
    en = max(en, r - l + 1);
}
cout << en;
```

```cikti
3
```

Tekrarsız en uzun parça. İçteki `while`’a bakıp n² sanma: `l` hiç geri gitmez, toplamda en fazla n kez ilerler.

## En uzun mu, en kısa mı?

- En uzun: koşul bozulduysa düzelene kadar daralt, sonra boyu ölç
- En kısa: koşul sağlandıkça önce boyu ölç, sonra daralt

## Saymak

r’de biten uygun parçaların sayısı `r - l + 1`’dir, her adımda bunu eklersen bütün uygun parçaları saymış olursun. "Tam k farklı" gibi sorularda doğrudan saymak zor, "en fazla k" kolaydır. İkisinin farkını al: en fazla k eksi en fazla k - 1.

## Şart

Pencereyi daraltmak koşulu hep iyileştirmeli. Eksi sayılar varsa toplam sorularında bu bozulur: eleman çıkarınca toplam artabilir. O zaman önek toplamı ve `map` gerekir.
