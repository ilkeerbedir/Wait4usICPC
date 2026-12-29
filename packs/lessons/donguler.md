Döngü (loop), aynı işi koşul doğru oldukça tekrarlar. Yarışma sorularının neredeyse hepsinde en az bir tane vardır.

## while

```cpp
int i = 1;
while (i <= 3) {
    std::cout << i << " ";
    ++i;
}
```

Önce koşula bakılır, doğruysa gövde çalışır, sonra yine koşula dönülür. `++i` satırını unutursan koşul hiç değişmez ve döngü durmaz. Terminalde böyle bir programı Ctrl+C ya da Shift+F5 ile durdurursun.

Kaç tur döneceğini baştan bilmiyorsan `while` doğal seçimdir.

## for

Başlangıç, koşul ve adım tek satırda toplanır:

```cpp
for (int i = 0; i < n; ++i) {
    std::cout << i << " ";
}
```

Sıra şöyledir: başlangıç bir kez, sonra koşul, gövde, adım, koşul, gövde, adım... `i = 0; i < n` kalıbı tam n tur demektir ve 0’dan n - 1’e kadar gider. 1’den n’e kadar gitmek istiyorsan `i = 1; i <= n` yazarsın.

Bir eksik ya da bir fazla tur dönmek o kadar yaygındır ki adı vardır: off-by-one. Emin olmak için ilk ve son turda i’nin değerini kâğıda yaz.

## Biriktirici

Sonucu tur tur büyüten değişkene biriktirici (accumulator) denir. Döngüden önce açılır, döngüde büyür, döngüden sonra kullanılır:

```cpp
long long carpim = 1;
for (int i = 2; i <= n; ++i) {
    carpim *= i;
}
```

Toplam 0’dan, çarpım 1’den başlar. Türünü de düşün: 13! bile `int` sınırını aşar.

## Çıkmak ve atlamak

`break` içinde bulunduğu döngüyü bitirir. `continue` o turun kalanını atlayıp bir sonraki tura geçer. Aradığını bulduğunda `break` ile çıkmak boşuna dönmeyi önler.

## Döngü içinde döngü

```cpp
for (int s = 1; s <= 3; ++s) {
    for (int k = 1; k <= s; ++k) {
        std::cout << k;
    }
    std::cout << "\n";
}
```

Dıştaki döngünün her turunda içteki baştan sona çalışır. Turların sayısı çarpılır: iki döngü de n kez dönüyorsa toplam n² adım atılır.

## Kaç adım atıyorum?

Bilgisayar bir saniyede kabaca 10⁸ basit adım atar. n = 10⁵ için n² adım 10¹⁰ eder ve süre sınırına takılır. n adım ise anında biter. Kodunu yazmadan önce kısıtlara bakıp bu hesabı yapmak yarışma programlamanın yarısıdır.
