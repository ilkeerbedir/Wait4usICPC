Değişken (variable), bellekte adı ve türü olan bir kutudur. Tür, kutuya ne konabileceğini ve o değerle ne yapılabileceğini belirler.

## Temel türler

- `int` tam sayı tutar. Bu derleyicide 32 bittir, yaklaşık ±2,1 milyara kadar gider.
- `long long` 64 bitlik tam sayıdır, yaklaşık ±9,2 × 10¹⁸ aralığını tutar.
- `double` ondalıklı sayı tutar. Yaklaşık 15 basamak doğruluğu vardır, her değeri tam olarak saklayamaz.
- `char` tek bir karakterdir ve tek tırnakla yazılır: `'a'`.
- `bool` yalnızca `true` ya da `false` olur.

```cpp
int yas = 18;
double boy = 1.82;
char harf = 'K';
bool ogrenci = true;
```

Ondalık ayırıcı virgül değil noktadır.

## Atama eşitlik değildir

`=` sağ tarafı hesaplar ve sonucu soldaki kutuya koyar. Bu yüzden aşağıdaki satır matematikte anlamsız, C++’ta ise çok sıradandır:

```cpp
puan = puan + 5;
```

Bir değişkeni başka birine atadığında değer kopyalanır. İki kutu birbirine bağlanmaz:

```cpp
int a = 4;
int b = a;
a = 10;
std::cout << b;
```

Çıktı 4 olur, çünkü `b` o andaki değeri kopyaladı.

## Tam sayı bölmesi

İki `int` bölünürse sonuç da `int` olur ve küsurat atılır. Yuvarlama yapılmaz.

```cpp
std::cout << 7 / 2 << " " << 7 % 2 << " " << 7 / 2.0;
```

Çıktı `3 1 3.5` olur. `%` kalanı (modulo) verir. Taraflardan biri `double` olduğunda bölme ondalıklı yapılır. İki `int` değişkeni ondalıklı bölmek için birini dönüştürürsün: `static_cast<double>(a) / b`.

## Başlangıç değeri vermek

Değer vermeden tanımlanan bir `int` rastgele bir şey içerir. Onu okumak tanımsız davranıştır (undefined behavior): program bugün doğru, yarın yanlış çalışabilir. Alışkanlık edin:

```cpp
int toplam = 0;
int sayac{};
```

İkinci yazım da kutuyu 0 ile başlatır. Süslü parantezin bir artısı daha var: `int x{3.9};` derlenmez, `int x = 3.9;` ise sessizce 3 olur.

## Klavyeden okumak

```cpp
int n = 0;
std::cin >> n;
```

`>>` değeri kutuya doğru götürür. Boşlukları ve satır sonlarını atlar, bu yüzden `std::cin >> a >> b;` iki sayıyı aynı satırdan da ayrı satırlardan da okur.
