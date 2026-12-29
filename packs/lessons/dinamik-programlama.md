Dinamik programlama (DP): soruyu küçük hallerine bağla, her küçük hali bir kez hesapla ve sakla.

## Üç soru

- **Durum:** `d[i]` tam olarak ne demek? Bunu cümleyle yazamıyorsan koda geçme.
- **Geçiş:** `d[i]`, daha küçük hangi durumlardan bulunur? Genelde "son adım ne olabilirdi?" diye sorarak çıkar.
- **Başlangıç:** En küçük durumun cevabı ne?

## Merdiven

n. basamağa n - 1’den ya da n - 2’den gelinir:

```cpp
int n = 5;
vector<long long> yol(n + 1);
yol[0] = 1;
yol[1] = 1;
for (int i = 2; i <= n; ++i) {
    yol[i] = yol[i - 1] + yol[i - 2];
}
cout << yol[n];
```

Aynısını düz özyinelemeyle yazarsan n = 80 için yıllar sürer, çünkü aynı alt sorular tekrar tekrar hesaplanır.

## Al ya da alma

Yan yana iki ev alınamıyorsa: `en[i] = max(en[i - 1], en[i - 2] + v[i])`. Ya bu evi atladın ya da bir öncekini atlayıp bunu aldın.

## Açgözlü mü, DP mi?

Her adımda seçimini kanıtlayabiliyorsan açgözlü. Kanıtlayamıyor ya da karşı örnek buluyorsan bütün son adımları deneyen DP.
