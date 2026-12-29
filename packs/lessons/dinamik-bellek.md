Fonksiyonun içindeki değişkenler yığında (stack) durur ve süslü parantez kapanınca silinir. `new` ile ayrılan bellek ise öbekte (heap) durur ve sen geri verene kadar yaşar.

```cpp
int* p = new int(7);
*p += 3;
std::cout << *p;
delete p;
```

Kural basit: her `new` için tam bir `delete`.

## Dizi ayırmak

```cpp
int* d = new int[n];
d[0] = 4;
std::cout << d[0];
delete[] d;
```

Köşeli parantezle ayırdıysan köşeli parantezle geri ver. İkisi karışırsa davranış belirsizdir.

## Üç klasik hata

- **Sızıntı:** adresi kaybettin, kutuyu artık kimse geri veremez.
- **Sarkan işaretçi:** `delete`’ten sonra eski adresi kullanmak. Bazen doğru görünür, en tehlikelisi de bu.
- **Çift silme:** aynı kutuyu iki kez geri vermek. Genelde program çöker.

## Peki ne zaman lazım?

Yarışmada neredeyse hiç. `std::vector` aynı işi yapar ve belleği kendisi geri verir:

```cpp
std::vector<int> d(n);
d[0] = 4;
```

Bu konuyu, vektörün içinde ne olduğunu anlamak ve bağlı liste, ağaç gibi yapıları kurabilmek için öğreniyorsun.

## Bellek hesabı

Bir `int` 4 bayt, bir `long long` 8 bayttır. 256 MB sınırında yaklaşık 60 milyon `int` sığar. 10⁴ × 10⁴ boyutunda bir `int` tablosu 400 MB eder, sığmaz.
