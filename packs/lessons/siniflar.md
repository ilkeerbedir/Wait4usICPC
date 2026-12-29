Bir sınıfın üç parçası var: üye değişkenler, üye fonksiyonlar ve erişim bölümleri.

```cpp
class Kronometre {
    int toplam = 0;
public:
    void ekle(int saniye) { toplam += saniye; }
    int dakika() const { return toplam / 60; }
    int saniye() const { return toplam % 60; }
};
```

Dakika ve saniyeyi ayrı ayrı saklamıyoruz. Hesaplanabilen bilgi saklanmaz, istenince hesaplanır. Böylece ikisinin birbirini tutmama ihtimali kalmaz.

## const üye fonksiyon

Sondaki `const`, "bu fonksiyon nesneyi değiştirmez" sözüdür. `const Kronometre&` alan bir fonksiyon yalnızca böyle fonksiyonları çağırabilir. Değiştirmeyen her fonksiyona yaz.

## Operatör yazmak

Kendi türün için `+`, `<` ya da `==` tanımlayabilirsin. En çok işine yarayacak olan `<`, çünkü `sort`, `set` ve `map` onu kullanır:

```cpp
struct Oyuncu {
    string ad;
    int puan;
    bool operator<(const Oyuncu& o) const {
        if (puan != o.puan) return puan > o.puan;
        return ad < o.ad;
    }
};
```

"Ben, o’dan önce mi gelmeliyim?" diye oku. Eşit iki nesne için cevap `false` olmalı.

## static üye

`static` üye nesne başına değil, sınıf başına bir tanedir. Bütün nesnelerin ortak sayacı gibi düşün.

## Tasarım soruları

LeetCode’da "şu işlemleri yapan bir sınıf yaz" diyen sorular vardır. İlk işin hangi veriyi saklayacağına karar vermek. İşlemlerin hızı o karara bağlıdır.
