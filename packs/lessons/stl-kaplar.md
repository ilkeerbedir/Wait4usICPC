STL, C++’ın hazır veri yapıları ve algoritmalarıdır. Doğru kabı seçmek çoğu orta seviye sorunun yarısıdır.

Bu konudan itibaren yarışmacıların kısa başlangıcını kullanıyoruz. `std::` yazmaya gerek kalmaz:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v = {3, 1, 2};
    cout << v.size();
}
```

Bu yalnızca yarışma alışkanlığı. Proje yazarken gereken başlıkları tek tek ekle.

## Hangisi ne zaman?

- `vector` büyüyebilen dizi. `push_back` sona ekler. Varsayılan seçimin bu olsun.
- `set` tekrarsız ve sıralı. "Kaç farklı", "daha önce gördüm mü" soruları.
- `map` anahtar ve değer. "Hangi isim kaç kez" gibi, anahtar sayı olmak zorunda değil.
- `unordered_set`, `unordered_map` aynı işi sırasız ama daha hızlı yapar.
- `stack` son giren ilk çıkar. Parantez eşleştirme, geri alma.
- `queue` ilk giren ilk çıkar. Dalga dalga yayılma (BFS).
- `priority_queue` her zaman en büyüğü verir.

## map ile saymak

```cpp
map<string, int> m;
for (string x : {"can", "ali", "can"}) {
    ++m[x];
}
for (auto [ad, sayi] : m) {
    cout << ad << " " << sayi << "\n";
}
```

`m[x]` yoksa 0 değeriyle oluşturulur. Anahtarlar sıralı gelir.

## İç içe döngüden kurtulmak

"Toplamı 9 olan iki eleman" için bütün çiftleri denemek n² adımdır. Her eleman için "eşini daha önce gördüm mü" diye bir kaba sorarsan n adımda biter. LeetCode’un kolay ve orta sorularında en çok kullanacağın dönüşüm budur.
