Bir banka hesabı düşün: bakiye bir veri, para çekmek bir işlem. İkisini ayrı ayrı yazarsan, programın herhangi bir yeri bakiyeyi yanlışlıkla eksiye düşürebilir.

Nesne yönelimli programlama veriyi ve onunla çalışan fonksiyonları tek bir türde toplar:

```cpp
class Hesap {
    long long bakiye = 0;
public:
    void yatir(long long x) { bakiye += x; }
    bool cek(long long x) {
        if (x > bakiye) return false;
        bakiye -= x;
        return true;
    }
};
```

`Hesap` bir tariftir. `Hesap h;` yazınca o tariften bir **nesne** oluşur. Aynı tariften istediğin kadar nesne çıkar, hepsinin kendi bakiyesi vardır.

## private ve public

`public` bölümüne herkes ulaşır, `private` bölümüne yalnızca sınıfın kendi fonksiyonları. Bakiye gizli olduğu için "eksiye düşmesin" kuralı tek yerde durur ve kimse onu atlayamaz.

`struct` ile `class` arasındaki tek fark varsayılandır: `struct` baştan açık, `class` baştan kapalıdır.

## Dört kavram

- **Kapsülleme:** ayrıntıyı gizle, dışarıya gerekli fonksiyonları ver.
- **Soyutlama:** kullanan kişi "ne" yaptığını bilsin, "nasıl" yaptığını bilmesin.
- **Kalıtım:** var olan türden yeni tür türet.
- **Çok biçimlilik:** aynı çağrı, nesneye göre farklı davransın.

Yarışmada küçük bir `struct` çoğu zaman yeter. LeetCode ise çözümünü hazır bir `class Solution` içine yazdırır, yani sınıf okumayı bilmen gerekir.
