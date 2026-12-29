Buradaki sorular konulara göre değil, karışık. Hangi yöntemin gerektiğini sen bulacaksın, gerçek yarışmada olduğu gibi.

## Bir soruya nasıl yaklaşılır?

- Soruyu iki kez oku. Kısıtlara bak, izin verilen adım sayısını çıkar.
- Örnekleri elle çöz. Sonra bir tane de kendin uydur.
- Küçük değerler için tablo yap: n = 1, 2, 3, 4... Kalıp var mı?
- Kod yazmadan önce çözümü bir cümleyle söyle. Söyleyemiyorsan henüz bilmiyorsun.
- Göndermeden önce uçları dene: n = 1, hepsi eşit, hepsi negatif, en büyük değerler.

## Kararlar ne diyor?

- **Wrong Answer:** bir durumu kaçırdın. Uçları dene.
- **Time Limit Exceeded:** adım sayısı fazla. Kısıta dön.
- **Runtime Error:** dizinin dışına çıktın ya da sıfıra böldün.

## Başlangıç iskeleti

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        // her testin değişkenleri burada, içeride
        cout << n << "\n";
    }
}
```

## Codeforces puanları

800 en kolay sorulardır, genelde tek bir fikir ister. Önce 800’lüklerden 30-40 tane çöz. Bir soruda 30-40 dakika gerçekten uğraştıktan sonra çözüme bak, ama ertesi gün aynı soruyu bakmadan yeniden yaz.

Hazır hissettiğinde Codeforces’ta Div. 4 ve Div. 3 yarışmaları tam bu seviyeye göredir.
