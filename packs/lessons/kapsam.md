Bir değişken, tanımlandığı `{ }` bloğunun içinde yaşar. Blok bitince yok olur. Yaşadığı bölgeye kapsam (scope) denir.

```cpp
int toplam = 0;
for (int i = 0; i < 3; ++i) {
    int kare = i * i;
    toplam += kare;
}
std::cout << toplam;
```

`kare` her turda yeniden doğar ve ölür. `i` yalnızca döngüde vardır. `toplam` dışarıda tanımlandığı için turlar arasında değerini korur.

## Kural

Turlar arasında yaşaması gerekeni döngünün dışında, her turda sıfırlanması gerekeni içinde tanımla. Codeforces’ta çok testli sorularda en sık hata, sayacı test döngüsünün dışında bırakmaktır.

## "was not declared in this scope"

Bu hata, adı tanımlandığı bloğun dışında kullandığını söyler. Değişkeni bir üst bloğa taşı.

## İlk değer

Yerel değişkenler kendiliğinden 0 olmaz. `int toplam;` yazıp eklemeye başlarsan sonuç tahmin edilemez. Her zaman değer ver: `int toplam = 0;`.
