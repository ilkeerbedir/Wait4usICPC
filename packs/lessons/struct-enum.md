`struct`, birbirine ait değerleri tek türde toplar.

```cpp
struct Ogrenci {
    std::string ad;
    int puan;
};
```

Artık `Ogrenci` de `int` gibi bir türdür. Üyelerine nokta ile ulaşılır:

```cpp
Ogrenci o = {"Ada", 90};
o.puan += 5;
std::cout << o.ad << " " << o.puan;
```

Adı ayrı, puanı ayrı dizide tutmak da mümkün. Ama sıralama gelince ikisi birbirinden kopar. Paket halinde durursa kopmaz.

## enum class

Sabit seçeneklere isim verir. `yon == 2` yerine `yon == Yon::Dogu` yazarsın:

```cpp
enum class Yon { Kuzey, Guney, Dogu, Bati };
```

Yarışmada `struct` sık, `enum` seyrek kullanılır. İki değer için hazır paket de var: `std::pair<int, int>`, üyeleri `first` ve `second`.
