Özyineleme (recursion), fonksiyonun kendini daha küçük bir girdiyle çağırmasıdır. İki parçası vardır:

- **Durma koşulu:** cevabı doğrudan bildiğin en küçük durum.
- **Adım:** soruyu küçük haline bağlayan satır.

```cpp
long long faktoriyel(int n) {
    if (n == 0) return 1;
    return n * faktoriyel(n - 1);
}
```

Yazarken küçük halin doğru çalıştığına güven, yalnızca bir adımı düşün.

## Neden çöker?

Durma koşulu bir girdiyi kaçırırsa çağrılar bitmez, yığın dolar ve program çöker (stack overflow). `n == 1` yerine `n <= 0` gibi hepsini yakalayan bir koşul daha güvenlidir.

## Al ya da alma

Her eleman için iki seçenek deneyen kalıp, "bütün seçimleri dene" sorularını çözer:

```cpp
bool dene(const vector<int>& v, int i, int kalan) {
    if (kalan == 0) return true;
    if (kalan < 0 || i == (int)v.size()) return false;
    return dene(v, i + 1, kalan - v[i]) || dene(v, i + 1, kalan);
}
```

n eleman için 2ⁿ durum olur, n ≤ 20 civarında çalışır. Aynı alt soru tekrar tekrar hesaplanıyorsa sonraki durak dinamik programlama.
