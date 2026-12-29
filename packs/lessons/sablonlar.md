`int` için yazdığın "büyük olanı döndür" fonksiyonunu `double` ve `string` için de yazman gerekse gövde hep aynı kalırdı. Şablon, türü parametre yapar:

```cpp
template <typename T>
T buyuk(const T& a, const T& b) {
    return a < b ? b : a;
}
```

`buyuk(3, 8)` yazınca derleyici T’yi `int` olarak anlar ve o tür için bir fonksiyon üretir. Şablonun T’den istediği tek şey `<` operatörü.

## Tür çıkarılamazsa

İki parametre farklı türdeyse derleyici karar veremez. `max(3, 4.5)` bu yüzden derlenmez. Türü elle yaz:

```cpp
cout << max<double>(3, 4.5);
```

Yarışmada en sık karşına çıkan hâli `max(0, v.size())`. Çözümü: `max(0, (int)v.size())`.

## Sınıf şablonu

`vector<int>` bir sınıf şablonudur. Kendin de yazabilirsin:

```cpp
template <typename T>
class Yigin {
    vector<T> v;
public:
    void ekle(const T& x) { v.push_back(x); }
    T ust() const { return v.back(); }
};
```

## Hata mesajları

Şablon hataları uzundur çünkü şablonun içini gösterir. Önce en alttaki "required from here" satırını bul, senin yazdığın satır oradadır.

STL’in adındaki T harfi "template" demek. Yarışmada kendi şablonunu nadiren yazarsın, hazırlarını ise her satırda kullanırsın.
