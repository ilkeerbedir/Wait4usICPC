Kurucu (constructor), nesne doğarken kendiliğinden çalışan fonksiyondur. Adı sınıfla aynıdır, dönüş türü yoktur.

```cpp
class Saat {
    int s, d;
public:
    Saat(int saat, int dakika) : s(saat), d(dakika) {}
    int toplam() const { return s * 60 + d; }
};
```

İki noktadan sonrası başlatma listesidir. Üyeler doğrudan bu değerlerle doğar. `const` ve referans üyeler yalnızca burada değer alabilir.

Kendi kurucunu yazınca parametresiz kurucu kaybolur. Hâlâ istiyorsan `Saat() = default;` ekle ya da parametrelere varsayılan değer ver.

## Yıkıcı

`~` ile başlar, nesne kapsamdan çıkarken çalışır. Nesneler oluştukları sıranın tersine yok edilir.

```cpp
struct Kapi {
    Kapi() { cout << "acildi "; }
    ~Kapi() { cout << "kapandi "; }
};
```

## RAII

Kaynağı kurucuda al, yıkıcıda bırak. Bellek, dosya, kilit: hepsi için aynı. Nesne ne zaman ölürse ölsün, temizlik unutulmaz. `vector` ve `string` böyle çalıştığı için hiç `delete` yazmıyorsun.

## Kopyalama

`Sinif b = a;` yazınca kopya kurucu çalışır. Kendin yazmazsan derleyici üyeleri tek tek kopyalar. Üyelerden biri `new` ile alınmış bir adresse bu tehlikelidir: iki nesne aynı belleği gösterir ve iki kez siler.

- **Üçler kuralı:** yıkıcı yazdıysan kopya kurucuyu ve atamayı da yaz ya da `= delete` ile yasakla.
- **Sıfırlar kuralı:** üyelerin hepsi `vector`, `string` gibi kendi işini bilen türlerse hiçbirini yazma. En iyisi bu.
