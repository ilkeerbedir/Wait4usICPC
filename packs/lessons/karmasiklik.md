Doğru çalışan iki programdan biri 0.01 saniyede, diğeri 3 saatte bitebilir. Farkı donanım değil, adım sayısının n ile nasıl büyüdüğü belirler. Bunu büyük O ile yazarız.

- O(1): n ne olursa olsun aynı. Formül, dizide tek eleman okumak.
- O(log n): her adımda yarıya inen işler. İkili arama.
- O(n): tek geçiş.
- O(n log n): sıralama.
- O(n²): iç içe iki döngü.
- O(2ⁿ): bütün alt kümeleri denemek.

Sabit çarpanlar yazılmaz. İki ayrı döngü 2n adımdır, yine O(n).

## Kısıttan çözümü tahmin et

Bilgisayar saniyede kabaca 10⁸ basit adım atar. Soruyu okur okumaz kısıta bak:

- n ≤ 20: O(2ⁿ) olur
- n ≤ 500: O(n³)
- n ≤ 5000: O(n²)
- n ≤ 10⁶: O(n log n) ya da O(n)
- n ≤ 10¹⁸: O(log n) ya da formül

n = 200 000 görüp iç içe döngü yazarsan "Time Limit Exceeded" kesindir, yazmaya başlamadan bilirsin.

## Hızlandırmanın üç yolu

- Aynı hesabı tekrar etme, sakla.
- Sırala ya da uygun kabı kullan.
- Kalıbı gör, formüle çevir.

Bölenleri aramak iyi bir örnek. n’ye kadar gitmek yerine karekökte dur:

```cpp
long long n = 36;
int sayac = 0;
for (long long i = 1; i * i <= n; ++i) {
    if (n % i == 0) sayac += (i * i == n ? 1 : 2);
}
cout << sayac;
```

10¹² için 10¹² adım yerine 10⁶ adım.
