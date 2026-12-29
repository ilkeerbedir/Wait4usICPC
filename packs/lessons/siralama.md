Sıralamayı bir kez elle yaz ki `sort`’un neyi hallettiğini bil. Sonra hep hazırını kullan.

## Kabarcık sıralama

```cpp
void sirala(vector<int>& v) {
    int n = v.size();
    for (int tur = 0; tur < n; ++tur) {
        for (int i = 0; i + 1 < n - tur; ++i) {
            if (v[i] > v[i + 1]) swap(v[i], v[i + 1]);
        }
    }
}
```

Her turda kalanların en büyüğü sona gider. O(n²). `std::sort` ise O(n log n): n = 100 000 için biri 10 milyar, diğeri 2 milyon adım.

## Sıraladıktan sonra ne değişir?

- En küçük ve en büyük uçlardadır.
- Eşitler yan yanadır.
- Birbirine en yakın iki değer mutlaka komşudur.
- n elemanlık "en yakın grup" hep ardışık bir penceredir.
- Aralıklar başlangıca göre sıralanırsa çakışma yalnızca bir öncekiyle olur.

Bir soruda "seç", "eşleştir", "en yakın", "birleştir" görüyorsan ve sıra önemli değilse önce sırala.
