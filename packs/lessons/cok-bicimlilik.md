Farklı türden nesneleri aynı listede tutup hepsine aynı soruyu sormak istiyorsun: "Alanın kaç?" Her şekil kendi yöntemiyle cevap versin. Çok biçimlilik budur.

```cpp
struct Sekil {
    virtual ~Sekil() = default;
    virtual int alan() const = 0;
};
struct Kare : Sekil {
    int a;
    Kare(int k) : a(k) {}
    int alan() const override { return a * a; }
};
```

- `virtual`: hangi fonksiyonun çalışacağına nesnenin gerçek türüne bakarak karar ver.
- `= 0`: gövdesi yok, türeyen yazmak zorunda. Böyle bir fonksiyonu olan sınıf soyuttur, ondan nesne oluşturulamaz.
- `override`: "temeldeki fonksiyonun yerine geçiyorum". Adı ya da `const`’u yanlış yazarsan derleyici söyler.

## Kullanmak

Karar yalnızca referans ya da işaretçi üstünden çalışınca verilir:

```cpp
vector<unique_ptr<Sekil>> v2;
v2.push_back(make_unique<Kare>(3));
for (const auto& s2 : v2) cout << s2->alan();
```

`vector<Sekil>` yazamazsın. Nesneler değer olarak saklansaydı dilimlenirdi.

## Sanal yıkıcı

Temel türden bir işaretçiyle silinecek sınıfların yıkıcısı `virtual` olmalı. Unutursan türemiş kısmın yıkıcısı çalışmaz. Kural: sanal fonksiyonun varsa yıkıcın da sanal olsun.

## Şablon mu, sanal fonksiyon mu?

Türü derleyici biliyorsa şablon ya da aşırı yükleme yeter ve daha hızlıdır. Tür ancak program çalışırken belli oluyorsa (kullanıcının seçtiği şekil gibi) sanal fonksiyon gerekir.
