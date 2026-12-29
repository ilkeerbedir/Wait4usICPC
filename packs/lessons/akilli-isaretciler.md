`new` yazan herkes `delete`’i bir gün unutur. Akıllı işaretçi, gösterdiği nesneyi zamanı gelince kendisi siler.

## unique_ptr: tek sahip

```cpp
auto p = make_unique<int>(5);
*p += 1;
cout << *p;
```

Kapsam bitince nesne silinir. Kopyalanamaz, çünkü iki sahip olsaydı iki kez silinirdi. Sahiplik `move` ile devredilir:

```cpp
auto p = make_unique<int>(5);
auto q = move(p);
if (!p) cout << "p bosaldi";
cout << *q;
```

## shared_ptr: ortak sahipler

Kaç sahibi olduğunu sayar, sonuncusu gidince nesneyi siler.

```cpp
auto p = make_shared<int>(5);
auto q = p;
cout << p.use_count();
```

İki nesne birbirini `shared_ptr` ile gösterirse sayaçlar hiç 0 olmaz ve bellek geri verilmez. Bir yönü `weak_ptr` yap, o sahip sayılmaz.

## Hangisini seçmeli?

- Gerek yoksa hiçbiri: sıradan değişken ya da `vector`.
- Öbekte tek bir nesne lazımsa `unique_ptr`. Çıplak işaretçi kadar hızlıdır.
- Gerçekten birden çok sahip varsa `shared_ptr`.
- Yalnızca bakacaksan sahiplik isteme: fonksiyona `const T&` ya da `p.get()` ver.

Yarışmada ağaç düğümlerini `new` ile ayırıp silmemek sorun olmaz, program saniyeler içinde biter. Uzun yaşayan programlarda ise aynı alışkanlık ciddi bir hatadır.
