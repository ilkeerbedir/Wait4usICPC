İki numara tutup birbirine göre ilerletirsen, iç içe iki döngü yerine çoğu zaman tek geçiş yeter.

## İki uçtan

Sıralı dizide toplamı hedef olan çift: toplam küçükse solu ilerlet, büyükse sağı geri al.

```cpp
vector<int> v = {2, 7, 11, 15};
int sol = 0, sag = (int)v.size() - 1, hedef = 18;
while (sol < sag && v[sol] + v[sag] != hedef) {
    if (v[sol] + v[sag] < hedef) ++sol;
    else --sag;
}
cout << sol << " " << sag;
```

Her adımda bir eleman kesin olarak elenir. Yöntemin doğruluğu buradan gelir.

## Okuyan ve yazan

Yerinde temizleme sorularında biri okur, biri yazılacak yeri gösterir. Yazan, okuyanın önüne geçemez, o yüzden bilgi kaybolmaz.

## Kayan pencere

Bitişik bir parça arıyorsan sağ ucu ilerlet, koşul bozulunca sol ucu ilerlet:

```cpp
vector<int> a = {3, 1, 2, 1};
int t = 5, toplam = 0, sol = 0, cevap = 0;
for (int sag = 0; sag < (int)a.size(); ++sag) {
    toplam += a[sag];
    while (toplam > t) {
        toplam -= a[sol];
        ++sol;
    }
    cevap = max(cevap, sag - sol + 1);
}
cout << cevap;
```

İki uç da en fazla n kez ilerler, toplam O(n). Sayılar negatif olabiliyorsa bu yöntem çalışmaz, çünkü pencere küçülünce toplam artabilir.
