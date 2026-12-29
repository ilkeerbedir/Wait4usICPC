C++ derlenen (compiled) bir dildir. Yazdığın metni bilgisayar doğrudan çalıştıramaz. Önce derleyici (compiler) kodu makine diline çevirir, ortaya çalıştırılabilir bir dosya çıkar. Bu uygulamada Çalıştır düğmesine bastığında olan da budur: `g++` kodunu derler, sonra program başlar.

Bunun iki sonucu var. Program hızlı çalışır, çünkü çeviri işi önceden bitmiştir. Yazım hataları da program çalışmadan yakalanır, çünkü derleyici anlamadığı kodu çevirmez.

## En küçük program

```cpp
#include <iostream>

int main() {
    std::cout << "Merhaba\n";
    return 0;
}
```

- `#include <iostream>` girdi ve çıktı araçlarını koda ekler. Derlemeden önce işlenir, bu yüzden önişlemci yönergesi (preprocessor directive) denir ve sonunda `;` olmaz.
- `int main()` programın başladığı fonksiyondur. Her programda tam bir tane bulunur.
- `{` ve `}` fonksiyonun gövdesini (body) çevreler.
- `return 0;` işletim sistemine "sorunsuz bittim" der. Sıfırdan farklı bir sayı hata anlamına gelir.

## Ekrana yazmak

`std::cout` ekranı temsil eder. `<<` işareti sağındaki değeri ona gönderir ve arka arkaya kullanılabilir:

```cpp
std::cout << "Toplam: " << 3 + 4 << "\n";
```

Bu satır `Toplam: 7` yazar. Tırnak içindeki metin olduğu gibi yazılır, tırnaksız ifade önce hesaplanır.

`\n` yeni satır demektir. Yazmazsan bir sonraki çıktı aynı satırdan devam eder. `std::cout` araya kendiliğinden boşluk da koymaz.

## Derleyici mesajını okumak

En sık göreceğin hata unutulan noktalı virgüldür:

```text
main.cpp:4:31: error: expected ';' before 'return'
```

Parçaları soldan sağa oku: dosya adı, satır, sütun, hatanın türü ve açıklaması. "`return` kelimesinden önce `;` bekliyordum" diyor. Birden fazla hata varsa her zaman ilkinden başla. Sonrakiler çoğu zaman ilkinin sonucudur.
