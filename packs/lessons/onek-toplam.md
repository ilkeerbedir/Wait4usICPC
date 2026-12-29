`p[i]`, ilk i elemanın toplamı olsun. Bunu bir kez hesaplarsan her aralığın toplamı tek çıkarmayla bulunur.

```cpp
vector<int> v = {3, 1, 4, 1, 5};
vector<long long> p(v.size() + 1, 0);
for (int i = 0; i < (int)v.size(); ++i) {
    p[i + 1] = p[i] + v[i];
}
cout << p[4] - p[1];   // v[1] + v[2] + v[3]
```

Baştaki `p[0] = 0` sayesinde ilk elemandan başlayan aralık özel durum olmaz. Sıralar 1’den başlıyorsa l’den r’ye toplam `p[r] - p[l - 1]`.

Hazırlık n adım, her soru 1 adım. 100 000 soru için fark, birkaç milisaniye ile dakikalar arasındadır.

## Yalnızca toplam değil

Aynı fikir "baştan i’ye kadar kaç çift var", "kaç a harfi geçti" gibi her birikimli sayımda çalışır.

## Kadane

En büyük bitişik toplamı ararken biriken toplam negatife düştüyse onu taşımanın anlamı yoktur:

```cpp
int burada = v[0], enIyi = v[0];
for (int i = 1; i < (int)v.size(); ++i) {
    burada = max(v[i], burada + v[i]);
    enIyi = max(enIyi, burada);
}
cout << enIyi;
```
