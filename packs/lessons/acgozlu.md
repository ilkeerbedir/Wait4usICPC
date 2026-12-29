Açgözlü (greedy) yöntem her adımda o an en iyi görüneni seçer ve geri dönmez. Codeforces’ta 800-1200 puanlık sorularda en sık geçen etiket budur.

## Tehlikesi

Her zaman doğru değildir. {1, 3, 4} liralık paralarla 6 lira ödemek için en büyüğü alırsan 4+1+1 üç para eder, oysa 3+3 iki paradır. Yazmadan önce iki şey yap:

- Küçük bir örnekle bozmaya çalış.
- "En iyi çözüm benim seçimimi yapmasaydı, onu benimkiyle değiştirsem kötüleşir miydi?" diye sor. Kötüleşmiyorsa seçim güvenli.

## Sık kalıplar

- **Sırala, sonra sırayla al.** En ucuzdan, en zayıftan, en erken bitenden.
- **En zor yerleşeni önce yerleştir.** 4 kişilik grup, sonra 3’lük...
- **Şimdiye kadarki en iyiyi hatırla.** En düşük fiyat, en uzak nokta.

```cpp
vector<pair<int, int>> v = {{0, 100}, {1, 2}, {2, 3}};
sort(v.begin(), v.end(), [](const auto& a, const auto& b) { return a.second < b.second; });
int sayac = 0, bos = 0;
for (auto [bas, son] : v) {
    if (bas >= bos) {
        ++sayac;
        bos = son;
    }
}
cout << sayac;
```

En erken biten etkinliği seçmek sonrasına en çok yer bırakır. En erken başlayanı seçseydin 0-100 bütün günü yerdi.
