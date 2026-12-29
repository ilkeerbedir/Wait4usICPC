Kalıtım "bir çeşit" ilişkisidir. Kedi bir çeşit hayvandır. Araba bir çeşit motor değildir, içinde motor **vardır**. İkinci durumda üye değişken kullanılır.

```cpp
struct Hayvan {
    string ad;
    Hayvan(const string& a) : ad(a) {}
    void ye() const { cout << ad << " yiyor\n"; }
};
struct Kedi : Hayvan {
    Kedi(const string& a) : Hayvan(a) {}
    void miyavla() const { cout << "miyav\n"; }
};
```

`Kedi`, `Hayvan`’ın açık olan her şeyine sahiptir ve üstüne kendi özelliklerini ekler. `class` ile türetirken `: public Hayvan` yazmayı unutma, yoksa dışarısı temelin fonksiyonlarını göremez.

## Kurucu sırası

Önce temel, sonra türemiş kurulur. Yıkılırken sıra tersine döner. Temelin kurucusu parametre istiyorsa başlatma listesinde adıyla çağrılır.

## protected

`private` üyeye türemiş sınıf da erişemez. `protected` üyeye yalnızca sınıfın kendisi ve türeyenler erişir. Çoğu zaman `private` bırakıp fonksiyon sunmak daha temizdir.

## Dilimleme

Türemiş nesneyi temel türden bir kutuya koyarsan yalnızca temel kısmı sığar, gerisi kesilir:

```cpp
Kedi k("Pamuk");
Hayvan h = k;
h.ye();
```

`h` artık bir kedi değildir. Kesilmesin istiyorsan referans ya da işaretçi kullan.

## Ne zaman kullanmamalı?

"B’nin fonksiyonları işime yarar" kalıtım için yeterli sebep değildir. Cümleyi kur: "A bir B’dir." Tuhaf geliyorsa B’yi A’nın içine üye olarak koy.
