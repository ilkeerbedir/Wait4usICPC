`std::string` karakterlerden oluşan bir dizidir. Dizilerde öğrendiğin her şey burada da çalışır.

```cpp
std::string s = "kalem";
std::cout << s[0] << " " << s.size() << " " << s[s.size() - 1];
```

`+` yan yana ekler: `"2" + s`. Karşılaştırma (`==`, `<`) sözlük sırasına göre yapılır.

## Tek tırnak, çift tırnak

`'a'` tek karakterdir (`char`), `"a"` metindir. Döngüde tek tek karakter gelir:

```cpp
int sayac = 0;
for (char c : s) {
    if (c == 'e') ++sayac;
}
```

## Karakterler aslında sayıdır

Harfler sırayla numaralıdır. Bu sayede:

- `c - 'a'` harfin sırası: a için 0, z için 25.
- `c - '0'` rakam karakterinin değeri: `'7' - '0'` 7 eder.
- `std::toupper(c)` ve `std::tolower(c)` büyütür, küçültür.

26 kutuluk bir diziyle "hangi harf kaç kez geçti" sorusu:

```cpp
int harf[26] = {};
for (char c : s) {
    ++harf[c - 'a'];
}
```

Codeforces ve LeetCode’un kolay metin sorularının çoğu bu üç satırla başlar.

## Bir tuzak

`s.size()` işaretsiz bir sayıdır, 0’ın altına inemez. Geriye doğru gezerken `int`’e çevir:

```cpp
for (int i = (int)s.size() - 1; i >= 0; --i) {
    std::cout << s[i];
}
```

## İki uçtan ilerlemek

Palindrom gibi sorularda bir numara baştan, biri sondan başlar ve ortada buluşurlar. Bu fikir ileride "iki işaretçi" adıyla geri gelecek.
