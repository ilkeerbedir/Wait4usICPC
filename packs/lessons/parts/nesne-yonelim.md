# Nesne fikri
> Nesne fikri | Nesne | Kavram | Dört kavram | Modelleme | class | class ve struct

Bir banka hesabını düşün: bakiyesi var ve üzerinde yapılabilecek işler var (yatır, çek). Nesne yönelimli programlama, veriyi ve o veriyle ilgili işleri aynı yere koyar. Tarife sınıf (class), tarife göre üretilen her şeye nesne (object) denir. Kek tarifi sınıfsa kekler nesnedir.

```cpp
#include <iostream>

class Sayac {
    int n = 0;

public:
    void artir() { ++n; }
    int deger() const { return n; }
};

int main() {
    Sayac a, b;
    a.artir();
    a.artir();
    b.artir();
    std::cout << a.deger() << " " << b.deger();
}
```

```cikti
2 1
```

`a` ile `b` aynı tariften iki ayrı nesne, her birinin kendi `n`’i var.

## class ile struct

İkisi neredeyse aynı şeydir. Tek fark, hiçbir şey yazmadığında `struct`’ta üyeler herkese açık, `class`’ta kapalıdır. Alışkanlık: yalnızca veri taşıyana `struct`, kendi kuralları olana `class`.

## Dört kelime

- Kapsülleme: veriyi içeride saklayıp yalnızca izin verilen işlerle değiştirmek
- Soyutlama: nasıl yaptığını değil ne yaptığını göstermek
- Kalıtım: var olan sınıfı genişletmek
- Çok biçimlilik: aynı çağrının nesneye göre farklı iş yapması

Şimdilik ilk ikisi yeter, ötekiler ileride ayrı konular.

# Neden private?
> private | Erişim | Kural koruma | Tasarım

`private` bölümündeki üyelere yalnızca sınıfın kendi fonksiyonları ulaşır. Dışarıdan `h.bakiye = -500;` yazmak derlenmez. Bu bir engel gibi görünür, aslında bir söz verir: bakiye ancak kurallara uyan yollarla değişir.

```cpp
#include <iostream>

class Hesap {
    int bakiye = 0;

public:
    void yatir(int x) {
        if (x > 0) bakiye += x;
    }
    bool cek(int x) {
        if (x <= 0 || x > bakiye) return false;
        bakiye -= x;
        return true;
    }
    int bakiyeVer() const { return bakiye; }
};

int main() {
    Hesap h;
    h.yatir(100);
    std::cout << h.cek(150) << h.cek(40) << " " << h.bakiyeVer();
}
```

```cikti
01 60
```

Bakiyenin eksiye düşmemesi için bakman gereken tek yer bu sınıf. Hata varsa buradadır.

## Ne açık, ne kapalı?

Kural basit: veriler `private`, işler `public`. Her veri için otomatik olarak bir okuma ve bir yazma fonksiyonu ekleme, o zaman korumanın anlamı kalmaz. Şunu sor: dışarının bunu bilmesi gerekiyor mu, değiştirmesi gerekiyor mu?

`private` güvenlik önlemi değildir, veri gizlenmez. Yanlış kullanımı derleme sırasında yakalar.

Kuralı olmayan şeyi sınıfa kapatma. Bir noktanın `x` ve `y`’si her değeri alabiliyorsa düz `struct` yeter.

# Üye fonksiyon ve this
> Üye fonksiyon | this | Nesne ve dizi

Sınıfın içinde yazılan fonksiyona üye fonksiyon denir. Nesneyle birlikte çağrılır ve o nesnenin verilerine doğrudan adlarıyla ulaşır, parametreye gerek kalmaz.

```cpp
#include <iostream>
#include <vector>

class Kutu {
    int en, boy;

public:
    Kutu(int en, int boy) : en(en), boy(boy) {}
    int alan() const { return en * boy; }
    bool buyukMu(const Kutu& diger) const { return alan() > diger.alan(); }
};

int main() {
    std::vector<Kutu> v = {{2, 3}, {4, 5}, {1, 9}};
    int en = 0;
    for (int i = 1; i < (int)v.size(); ++i)
        if (v[i].buyukMu(v[en])) en = i;
    std::cout << en << " " << v[en].alan();
}
```

```cikti
1 20
```

`alan()` yalnız yazılınca "bu nesnenin alanı", `diger.alan()` ötekinin alanıdır. `const` işareti bu fonksiyonun nesneyi değiştirmeyeceğini söyler.

## this

Her üye fonksiyonun içinde `this` adında gizli bir işaretçi vardır, çağrılan nesneyi gösterir. `en` yazmak `this->en` demektir. İki yerde açıkça gerekir: parametre adı üyeyle aynıysa (`this->en = en;`) ve nesnenin kendisini döndüreceksen (`return *this;`).

`en = en;` yazıp `this->` unutursan parametre kendisine atanır, üye hiç değişmez.

Fonksiyonun içinde `int bakiye = ...` diye tür yazarsan yeni bir yerel değişken açmış olursun. Üye yine değişmez, gölgeleme burada da vardır.

# LeetCode’un Solution sınıfı
> LeetCode kalıbı | LeetCode biçimi | Yarışma

LeetCode’da `main` yoktur. Sana içi boş bir sınıf verilir, bir üye fonksiyonu doldurursun:

```cpp
#include <iostream>
#include <vector>

class Solution {
public:
    int enBuyuk(std::vector<int>& nums) {
        int en = nums[0];
        for (int x : nums)
            if (x > en) en = x;
        return en;
    }
};

int main() {
    std::vector<int> v = {4, 9, 2};
    std::cout << Solution().enBuyuk(v);
}
```

```cikti
9
```

Site arkada bir `Solution` nesnesi üretip fonksiyonunu çağırır. Sen `main`’i yazmazsın, buradaki yalnızca denemek için.

## Kurallar

- Fonksiyonun adını, parametrelerini ve `public:` satırını değiştirme.
- `cin` ile okuma, sonucu `return` et. `cout` ile yazdırdıkların cevap sayılmaz.
- Yardımcı fonksiyonları sınıfın içine, istersen `private` bölümüne yazabilirsin.
- Üye değişken kullanıyorsan fonksiyonun başında sıfırla. Aynı nesne birden çok test için kullanılabilir.

## Tasarım soruları

Bazı sorular tek fonksiyon değil bütün bir sınıf ister: kurucu, `push`, `pop`, `getMin`. Önce hangi veriyi saklaman gerektiğine karar ver, sonra her fonksiyonun o veriyi nasıl güncellediğini yaz. Fonksiyonlardan biri yavaşsa sakladığın bilgi eksiktir.

Codeforces’ta ise tam program yazılır, sınıf kullanmak zorunlu değildir. İki sitenin de `#include <bits/stdc++.h>` satırını kabul etmesi başlık ezberleme derdini azaltır.
