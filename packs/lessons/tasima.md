1 milyon elemanlı bir vektörü başka bir değişkene vereceksin ve eskisine artık ihtiyacın yok. Kopyalamak 1 milyon eleman yazar. Taşımak ise yalnızca belleğin tapusunu devreder.

```cpp
vector<int> a2 = {1, 2, 3};
vector<int> b2 = move(a2);
cout << b2.size() << a2.size();
```

Çıktı `30`: elemanlar b2’de, a2 boş.

## move aslında ne yapar?

`move(x)` hiçbir şeyi taşımaz. Yalnızca "x’ten vazgeçtim, içini alabilirsin" der. Taşımayı yapan, karşıdaki nesnenin taşıma kurucusudur:

```cpp
class Tampon {
    int n;
    int* a;
public:
    Tampon(int boy) : n(boy), a(new int[boy]()) {}
    Tampon(Tampon&& d) noexcept : n(d.n), a(d.a) {
        d.n = 0;
        d.a = nullptr;
    }
    ~Tampon() { delete[] a; }
};
```

`Tampon&&` parametresi, vazgeçilmiş nesneleri kabul eder. Eskisini boşaltmak şart, yoksa iki nesne aynı belleği siler.

## Pratikte ne bilmeli?

- `move`’dan sonra o değişkeni kullanma. Yalnızca yeni değer atayabilirsin.
- Fonksiyondan vektör döndürmek ucuzdur. `return v;` yeter, `return move(v);` yazma.
- `int` gibi küçük türlerde taşıma ile kopyalama aynı şeydir.
- Elindeki metni bir kaba koyup bırakacaksan `v.push_back(move(s));`.
- Taşıma fonksiyonlarına `noexcept` yaz. `vector` büyürken ancak o zaman taşır, yoksa kopyalar.

Üyeleri `vector` ve `string` olan sınıflarda bunların hiçbirini yazman gerekmez, derleyici doğrusunu üretir.
