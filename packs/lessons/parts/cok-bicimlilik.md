# virtual ve override
> virtual | virtual yok | override | Çok biçimlilik | Zincir | Referansla

Temel sınıfın referansı türetilmiş bir nesneyi gösterebilir. Peki çağrılan fonksiyon hangisi olur? Bu, `virtual` yazıp yazmadığına bağlı.

```cpp
#include <iostream>

struct Hayvan {
    virtual void ses() const { std::cout << "? "; }
    void ad() const { std::cout << "hayvan "; }
    virtual ~Hayvan() = default;
};
struct Kedi : Hayvan {
    void ses() const override { std::cout << "miyav "; }
    void ad() const { std::cout << "kedi "; }
};

void tanit(const Hayvan& h) {
    h.ses();
    h.ad();
}

int main() {
    tanit(Kedi());
}
```

```cikti
miyav hayvan 
```

`ses` virtual olduğu için nesnenin gerçek türüne bakıldı. `ad` virtual değil, referansın türü olan `Hayvan`’a bakıldı. Aynı satırın nesneye göre farklı davranmasına çok biçimlilik (polymorphism) denir.

## override

Türetilmiş sınıfta `override` yazmak zorunlu değil ama hep yaz. Fonksiyonun adını, parametresini ya da `const`’unu yanlış yazarsan derleyici "örtecek bir şey yok" der. Yazmazsan sessizce yeni bir fonksiyon eklemiş olursun ve temeldeki çalışmaya devam eder.

`virtual` bir kez temelde yazılınca aşağıdaki bütün kuşaklarda geçerli kalır.

Çok biçimlilik ancak referans ya da işaretçi üzerinden çalışır. `void tanit(Hayvan h)` yazsaydın nesne dilimlenir ve `?` görürdün.

# Soyut sınıf ve arayüz
> Soyut sınıf | Arayüz | Karışık dizi | Yorumlayıcı | Seçim

"Şekil" diye bir şeyin alanı hesaplanamaz, ama her şeklin alanı olduğunu biliyoruz. Gövdesi olmayan sanal fonksiyon tam bunu söyler: `= 0`.

```cpp
#include <iostream>
#include <memory>
#include <vector>

struct Sekil {
    virtual double alan() const = 0;
    virtual ~Sekil() = default;
};
struct Kare : Sekil {
    double a;
    Kare(double a) : a(a) {}
    double alan() const override { return a * a; }
};
struct Ucgen : Sekil {
    double t, h;
    Ucgen(double t, double h) : t(t), h(h) {}
    double alan() const override { return t * h / 2; }
};

int main() {
    std::vector<std::unique_ptr<Sekil>> v;
    v.push_back(std::make_unique<Kare>(3));
    v.push_back(std::make_unique<Ucgen>(4, 5));
    double toplam = 0;
    for (const auto& s : v) toplam += s->alan();
    std::cout << toplam;
}
```

```cikti
19
```

Böyle bir fonksiyonu olan sınıfa soyut sınıf denir ve ondan nesne üretilemez. Türeten sınıf bütün `= 0`’ları doldurmazsa o da soyut kalır.

Döngü, listede hangi şekillerin olduğunu bilmiyor. Yarın `Daire` eklesen bu satırlar değişmez. Kazancı budur: yeni tür eklemek eski kodu bozmaz.

## Ne zaman gerekli?

Türler program çalışırken belli oluyorsa (girdiye göre kare ya da üçgen) çok biçimlilik uygundur. İki seçenek arasında karar vermek için bir `if` yeter, sınıf ağacı kurma. Yarışma sorularında neredeyse hiç gerekmez, büyük programlarda ise sık görürsün.

# Sanal yıkıcı ve bellek
> Yıkıcı | Bellek | Değerle saklama | Maliyet

Nesneyi temel sınıf işaretçisi üzerinden siliyorsan temelin yıkıcısı `virtual` olmalıdır:

```cpp
#include <iostream>

struct Temel {
    virtual ~Temel() { std::cout << "temel "; }
};
struct Turev : Temel {
    ~Turev() override { std::cout << "turev "; }
};

int main() {
    Temel* p = new Turev;
    delete p;
}
```

```cikti
turev temel 
```

`virtual` olmasaydı bu tanımsız davranıştı, çoğu zaman yalnızca `temel` yazılır ve türevin tuttuğu bellek sızardı. Kural: sınıfta bir tane bile sanal fonksiyon varsa yıkıcısı da sanal olsun. İçinde yapacak iş yoksa `= default` yeter.

`std::unique_ptr<Temel>` de aynı şeye güvenir, `delete`’i senin yerine çağırır ama yıkıcı yine sanal olmalıdır.

## Listede saklamak

`std::vector<Sekil>` yazamazsın. Soyutsa derlenmez, değilse eklenen her nesne dilimlenir ve türev kısmı kaybolur. Farklı türleri bir arada tutmanın yolu işaretçi dizisidir: `vector<unique_ptr<Sekil>>`.

## Bedeli

Sanal fonksiyonu olan her nesne, hangi türe ait olduğunu söyleyen gizli bir işaretçi taşır, 64 bitte 8 bayt. Her sanal çağrı da önce bu tablodan adres okur. Tek bir çağrıda fark edilmez. Saniyede yüz milyonlarca kez çağrılan küçük bir hesapta görünür. O zamana kadar bunu düşünme, önce doğru çalışan tasarımı kur.
