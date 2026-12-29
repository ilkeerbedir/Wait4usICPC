Koşullar (conditional statements) programın karar vermesini sağlar. Parantez içindeki ifade doğruysa bir blok, değilse başka bir blok çalışır.

```cpp
if (puan >= 50) {
    std::cout << "gecti";
} else {
    std::cout << "kaldi";
}
```

## Karşılaştırmalar

`<` `>` `<=` `>=` sıralamayı, `==` eşitliği, `!=` farklılığı sorar. Sonuç her zaman `bool` türündedir.

En pahalı yazım hatası `==` yerine `=` yazmaktır:

```cpp
if (x = 5) {
```

Bu satır derlenir. `x` 5 olur, ifadenin değeri de 5’tir ve C++ sıfır dışındaki her sayıyı doğru sayar. Koşul bu yüzden hep doğru çıkar. Derleyici uyarılarını açık tutarsan bu satır için uyarı alırsın.

## Zincir kurmak

`else if` yalnızca üstündeki koşullar yanlışsa denenir. İlk doğru koşulda zincir biter. Sıralama bu yüzden önemlidir, en dar koşul en üstte olmalı:

```cpp
if (n >= 90) {
    std::cout << "A";
} else if (n >= 70) {
    std::cout << "B";
} else {
    std::cout << "C";
}
```

70 koşulunu üste koysaydın 95 alan da B alırdı. Birbirinden bağımsız iki soru soruyorsan `else if` değil, iki ayrı `if` yaz.

## Koşulları birleştirmek

- `a && b` iki taraf da doğruysa doğrudur (ve).
- `a || b` en az biri doğruysa doğrudur (veya).
- `!a` sonucu tersine çevirir (değil).

Matematikteki 1 ≤ x ≤ 100 yazımı C++’ta böyle yazılmaz. `1 <= x <= 100` önce `1 <= x` sonucunu 0 ya da 1 olarak bulur, sonra onu 100 ile karşılaştırır ve hep doğru çıkar. Doğrusu:

```cpp
if (x >= 1 && x <= 100) {
```

`&&` soldan sağa ilerler ve sol taraf yanlışsa sağa hiç bakmaz. Buna kısa devre (short-circuit) denir ve işe yarar: `if (b != 0 && a % b == 0)` sıfıra bölmez.

## Uç durumlar

Yanlış cevapların çoğu sınırlarda saklanır. Kodunu göndermeden önce şunları dene: sınırın tam kendisi, bir eksiği ve bir fazlası, sıfır, negatif sayı ve eşit değerler. Örneğin C++’ta `-3 % 2` sonucu 1 değil -1’dir. Tek sayıyı `n % 2 == 1` ile soran kod negatiflerde yanılır, `n % 2 != 0` yanılmaz.
