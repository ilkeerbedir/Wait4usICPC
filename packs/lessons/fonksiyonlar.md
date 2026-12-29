Fonksiyon, isim verilmiş bir iştir. Bir kez yazarsın, istediğin kadar çağırırsın.

```cpp
int kare(int x) {
    return x * x;
}
```

Baştaki `int` geri verdiği değerin türü, parantezdeki `int x` aldığı değer (parametre). `kare(5)` yazdığın yere 25 gelmiş gibi olur.

## return

`return` değeri geri verir ve fonksiyonu o anda bitirir. Bu yüzden erken çıkmak kolaydır:

```cpp
bool asalMi(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; ++i) {
        if (n % i == 0) return false;
    }
    return true;
}
```

Bir bölen bulunduğunda gerisine bakılmaz. `i * i <= n` yeterli, çünkü bölenler çift gelir ve çiftin küçüğü karekökü geçemez.

Geriye değer vermeyen fonksiyonun türü `void`’dir.

## Parametre kopyadır

Fonksiyon, verdiğin değerin kopyasını alır. İçeride değiştirmen dışarıyı etkilemez. Etkilemesini istiyorsan referans gerekir (11. konu).

## Neden önemli?

LeetCode senden hep bir fonksiyon ister, `main` onlardadır. Codeforces’ta `main`’i sen yazarsın ama `asalMi`, `ebob` gibi yardımcılar kodu okunur ve hatasız yapar.
