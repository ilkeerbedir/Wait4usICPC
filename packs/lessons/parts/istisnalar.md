# try, catch ve throw
> try catch | throw | catch | what | at | stoi | Dönüşüm | Hesap makinesi | Doğrulama

Fonksiyon işini yapamayacağını anlarsa istisna (exception) fırlatabilir. `throw` o anda fonksiyonu bırakır ve onu yakalayacak birini aramaya başlar.

```cpp
#include <iostream>
#include <stdexcept>

int bol(int a, int b) {
    if (b == 0) throw std::invalid_argument("sifira bolunmez");
    return a / b;
}

int main() {
    try {
        std::cout << bol(10, 2) << " ";
        std::cout << bol(1, 0) << " ";
        std::cout << "buraya gelinmez";
    } catch (const std::invalid_argument& e) {
        std::cout << "hata: " << e.what();
    }
}
```

```cikti
5 hata: sifira bolunmez
```

`try` bloğunda bir şey fırlatılınca kalan satırlar atlanır ve türü uyan `catch`’e geçilir. Hiçbir şey fırlatılmazsa `catch` hiç çalışmaz. `what()` verdiğin mesajı döndürür.

## Kütüphanenin fırlattıkları

- `v.at(10)` sınır dışındaysa `std::out_of_range`
- `std::stoi("abc")` sayıya çevrilemiyorsa `std::invalid_argument`
- `std::stoi("99999999999")` sığmıyorsa `std::out_of_range`

```cpp
std::string s = "12a";
try {
    size_t son = 0;
    int x = std::stoi(s, &son);
    std::cout << x << (son == s.size() ? " tam" : " artik var");
} catch (const std::exception&) {
    std::cout << "sayi degil";
}
```

```cikti
12 artik var
```

`stoi` baştaki rakamları okuyup durur, "12a" için hata vermez. Kaç karakter okuduğunu ikinci parametreden öğrenirsin. int bölmesinde sıfıra bölmek istisna değildir, program doğrudan çöker. Kontrolü sen yaparsın.

# catch sırası ve kendi hatan
> catch sırası | Kendi hatan | Yeniden fırlatma

Bir `try`’ın arkasına birden çok `catch` yazılabilir, yukarıdan aşağı bakılır ve ilk uyan çalışır. Standart hataların hepsi `std::exception`’dan türer. Onu en üste koyarsan her şeyi o yakalar, alttakilere hiç sıra gelmez. Özelden genele sırala:

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

class YetersizBakiye : public std::runtime_error {
    int eksik_;

public:
    YetersizBakiye(int e) : std::runtime_error("bakiye yetersiz"), eksik_(e) {}
    int eksik() const { return eksik_; }
};

void cek(int bakiye, int x) {
    if (x <= 0) throw std::invalid_argument("tutar");
    if (x > bakiye) throw YetersizBakiye(x - bakiye);
}

int main() {
    try {
        cek(50, 80);
    } catch (const YetersizBakiye& e) {
        std::cout << e.what() << ", eksik " << e.eksik();
    } catch (const std::exception& e) {
        std::cout << "baska: " << e.what();
    }
}
```

```cikti
bakiye yetersiz, eksik 30
```

Kendi hata türünü yazmak, mesajın yanında veri taşımanı ve yalnızca o durumu yakalamanı sağlar.

## Referansla yakala

`catch (std::exception e)` nesneyi dilimler ve senin türünün bilgisi kaybolur. Her zaman `const T&`.

## Yeniden fırlatmak

Hatayı kaydedip yukarıya bırakmak istersen `catch` içinde yalnızca `throw;` yaz. `throw e;` kopyasını, üstelik yakaladığın türe dilimlenmiş hâlini fırlatır.

`catch (...)` her şeyi yakalar ama ne olduğunu bilemezsin. En dışta, son çare olarak kullanılır.

# Yığının çözülmesi ve seçim
> Yığın çözülmesi | Yığının çözülmesi | Yakalanmayan | noexcept | Seçim | Yarışma

İstisna fırlatılınca fonksiyonlar teker teker terk edilir, yakalayan bulunana kadar geriye doğru çıkılır. Terk edilen her bloktaki yerel nesnelerin yıkıcıları çalışır. Buna yığının çözülmesi denir.

```cpp
#include <iostream>
#include <stdexcept>

struct Iz {
    char ad;
    ~Iz() { std::cout << "~" << ad << " "; }
};

void ic() {
    Iz b{'b'};
    throw std::runtime_error("x");
}

int main() {
    try {
        Iz a{'a'};
        ic();
        std::cout << "atlandi";
    } catch (const std::exception&) {
        std::cout << "yakalandi";
    }
}
```

```cikti
~b ~a yakalandi
```

RAII’nin değeri burada ortaya çıkar. Bellek ya da dosya bir nesneye bağlıysa hata anında da bırakılır. Çıplak `new` ile alınan ise sızar, çünkü alttaki `delete` satırına gelinmez.

## Kimse yakalamazsa

Program `std::terminate` ile biter ve uygulamada "terminate called" mesajını görürsün. `noexcept` yazılan fonksiyon "ben fırlatmam" sözü verir, sözünü tutmazsa da program aynı şekilde biter.

## Ne zaman kullanılır?

İstisna, nadir ve beklenmeyen durumlar içindir: dosya yok, veri bozuk. "Listede bulunamadı" gibi olağan sonuçlar için `bool`, -1 ya da `std::optional` döndür. Fırlatmak yavaştır, döngü kontrolü için kullanılmaz.

Yarışma sorularında girdi her zaman kurallara uygundur, istisnaya hiç gerek olmaz.
