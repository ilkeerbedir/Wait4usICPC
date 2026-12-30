# Dosyaya yazmak ve okumak
> Akışlar | ifstream | ofstream | Yaz ve oku | Kontrol | Hata kontrolü | Açış biçimi | Sona ekleme | Kapatma | Yarışma

`cin` ve `cout` birer akıştır (stream). Dosyalar da öyle: `std::ofstream` dosyaya yazar, `std::ifstream` dosyadan okur, `<<` ile `>>` aynı şekilde çalışır.

```cpp
#include <fstream>
#include <iostream>

int main() {
    {
        std::ofstream yaz("notlar.txt");
        yaz << "ece 95\n" << "can 70\n";
    }
    std::ifstream oku("notlar.txt");
    if (!oku) {
        std::cout << "acilamadi";
        return 0;
    }
    std::string ad;
    int puan, toplam = 0;
    while (oku >> ad >> puan) toplam += puan;
    std::cout << toplam;
}
```

```cikti
165
```

Yazan nesne kendi bloğunun içinde. Blok bitince yıkıcısı dosyayı kapattı ve bekleyen veriyi diske yazdı. Aynı dosyayı hemen okuyacaksan ya böyle bir blok kullan ya da `yaz.close();` çağır. Yoksa son satırlar henüz dosyada olmayabilir.

## Açılamazsa

Dosya yoksa program durmaz, okumalar sessizce başarısız olur. `if (!oku)` kontrolünü hep yap. En sık sebep yolun yanlış olmasıdır, dosya programın çalıştığı klasörde aranır.

## Açış biçimi

`std::ofstream` var olan dosyanın içini siler. Sona eklemek için `std::ofstream f("a.txt", std::ios::app);`.

Yarışma sitelerinde dosya kullanılmaz, girdi klavyeden gelir gibi okunur. Kendi bilgisayarında örneği dosyadan vermek istersen `program < girdi.txt` yazabilirsin.

# Satır satır okumak
> Satır satır | Sayım | Ayraç

`>>` kelime kelime okur. Satırın bütünü önemliyse `std::getline` döngüsü kurulur:

```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::ofstream("m.txt") << "ilk satir\n\nucuncu\n";
    std::ifstream f("m.txt");
    std::string s;
    int satir = 0, bos = 0, harf = 0;
    while (std::getline(f, s)) {
        ++satir;
        if (s.empty()) ++bos;
        harf += s.size();
    }
    std::cout << satir << " " << bos << " " << harf;
}
```

```cikti
3 1 15
```

Döngünün koşulu okumanın kendisidir. `while (!f.eof())` diye yazma: dosyanın bittiği ancak okumaya çalışınca anlaşılır, bu yüzden son satır iki kez işlenir.

Son satırın sonunda `\n` olup olmaması satır sayısını değiştirmez.

## Ayraçlı veriler

Virgülle ayrılmış satırları iki aşamada oku: önce satırı al, sonra içinden parçaları ayır.

```cpp
std::istringstream satir("elma,3,12.5");
std::string ad, adet, fiyat;
std::getline(satir, ad, ',');
std::getline(satir, adet, ',');
std::getline(satir, fiyat);
std::cout << ad << " " << std::stoi(adet) * std::stod(fiyat);
```

```cikti
elma 37.5
```

`getline`’ın üçüncü parametresi hangi karakterde duracağını söyler ve o karakteri yutar. Son parçada ayraç yazılmaz, satırın sonuna kadar okur. Parçalar metindir, sayı gerekiyorsa `stoi` ya da `stod` ile çevrilir.

# Metin içinde akış
> stringstream | istringstream | ostringstream

`std::istringstream` bir metni klavye girdisiymiş gibi okutur, `std::ostringstream` ise ekrana yazar gibi metin biriktirir. İkisi de `<sstream>` içindedir ve diske dokunmaz.

```cpp
std::string satir = "topla 4 9";
std::istringstream in(satir);
std::string komut;
int a, b;
in >> komut >> a >> b;
std::cout << komut << " " << a + b;
```

```cikti
topla 13
```

Bir satırda kaç sayı olduğunu bilmiyorsan `while (in >> x)` satır bitince durur. Normal `cin` bunu yapamaz, çünkü satır sonunu boşluk sayıp bir sonraki satıra geçer.

## Metin üretmek

```cpp
std::ostringstream o;
o << std::fixed << std::setprecision(1) << 2.0 << " kg";
std::string s = o.str();
std::cout << s.size() << ":" << s;
```

```cikti
6:2.0 kg
```

`cout`’ta bildiğin bütün biçim ayarları burada da geçerli. Sayıyı belirli basamakla metne çevirmenin en rahat yolu budur, `std::to_string(2.0)` hep altı basamak yazar.

## Okuma başarısız olursa

`in >> x` sayı bulamazsa akış hata durumuna geçer ve sonraki okumalar da çalışmaz. Aynı nesneyi yeniden kullanacaksan önce `in.clear();` ile durumu sıfırla, sonra `in.str("yeni metin");` ver. Çoğu zaman yeni bir nesne açmak daha basittir.
