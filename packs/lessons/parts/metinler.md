# string’e giriş
> string | Uzunluk | Erişim | Birleştirme | char ve string | Karşılaştırma | Sıra

`std::string` harflerden oluşan bir dizidir. `vector`’de öğrendiklerinin çoğu burada da geçerli: numaralar 0’dan başlar, `size()` uzunluğu verir.

```cpp
std::string s = "kitap";
std::cout << s.size() << " " << s[0] << " " << s.back() << " " << s + "lik";
```

```cikti
5 k p kitaplik
```

`+` iki metni uç uca ekler, `+=` sonuna ekler. `s[0]` bir metin değil `char`’dır. İki `char`’ı `+` ile toplarsan metin değil sayı çıkar: `'a' + 'b'` 195 eder. Birleştirmek için taraflardan biri `string` olmalı.

## Değiştirmek

Tek harf yerinde değiştirilebilir: `s[0] = 'K';`. Sınır dışına yazmak dizideki gibi tanımsızdır, boş metne `s[0] = 'a'` yazılmaz, `s += 'a'` yazılır.

## Karşılaştırmak

`==` bütün harflere bakar. `<` sözlük sırasına göre karşılaştırır, soldan ilk farklı harfte karar verilir:

```cpp
std::string a = "elma", b = "erik";
std::cout << (a < b) << (std::string("10") < "9") << (std::string("Z") < "a");
```

```cikti
111
```

İkincisi önemli: metin olarak "10", "9"dan küçüktür, çünkü ilk harfler karşılaştırılır. Sayı gibi sıralamak istiyorsan sayıya çevir. Üçüncüsü de şunu gösterir: bütün büyük harfler küçüklerden önce gelir.

# Harf harf gezmek
> Gezme | Metinde döngü | Sayma | Kontrol | Harfler | Karar | Doğrulama | Codeforces tarzı | Hata bulma | Romen

Metni gezmek diziyi gezmekle aynıdır, yalnızca eleman türü `char` olur:

```cpp
std::string s = "Karadeniz";
int sesli = 0;
for (char c : s)
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') ++sesli;
std::cout << sesli;
```

```cikti
4
```

`c == 'a' || 'e'` yazarsan her harf sayılır, çünkü `'e'` tek başına sıfırdan farklıdır ve doğru kabul edilir. Her karşılaştırma tam yazılmalı.

## Tırnaklar

`c == "a"` derlenmez, `c` bir `char`, `"a"` bir metindir. Tek harfle karşılaştırırken tek tırnak.

## Geçerli mi?

Birkaç kural birden isteniyorsa (en az 8 karakter, bir rakam, bir büyük harf) her kural için bir `bool` tut, gezerken doldur, sonunda hepsini `&&` ile birleştir. Tek bir döngü yeter.

## Bir sonraki harfe bakmak

Bazı metinlerde harfin anlamı komşusuna bağlıdır. Romen rakamlarında küçük değer büyükten önce gelirse çıkarılır: IV = 4. Bunun için `i + 1 < s.size()` kontrolünü önce yap, sonra `s[i + 1]`’e bak.

Codeforces’ın kolay metin sorularında çoğu zaman tek bir bilgi yeter: büyük harf sayısı, ilk harf, farklı harf sayısı. Uzun hikâyede hangisinin sorulduğunu bul.

# Harfi dönüştürmek
> char işlemleri | Dönüştürme | Dönüşüm | Şifre | Değiştirme

`<cctype>` içindeki hazır fonksiyonlar tek harfle çalışır: `isdigit`, `isalpha`, `isupper`, `islower`, `toupper`, `tolower`.

```cpp
std::string s = "Merhaba 7";
for (char& c : s) c = std::toupper(c);
std::cout << s;
```

```cikti
MERHABA 7
```

Harf olmayanlara dokunmadılar. `&` olmasaydı kopya harfler büyür, `s` aynı kalırdı.

`std::cout << std::toupper('a')` ekrana 65 yazar, çünkü sonuç int’tir. Yazdırmadan önce `char` değişkene koy.

## Harfi kaydırmak

Sezar şifresinde her harf alfabede k ileri gider ve z’den sonra a’ya döner. Harfi önce 0–25 arası sayıya çevir, kaydır, 26’ya göre kalanını al, geri çevir:

```cpp
std::string s = "xyz abc";
int k = 3;
for (char& c : s)
    if (c != ' ') c = 'a' + (c - 'a' + k) % 26;
std::cout << s;
```

```cikti
abc def
```

Doğrudan `c + k` yazarsan z’den sonra `{` gibi işaretler gelir. Geriye kaydırırken eksiye düşmemek için `+ 26` ekle.

Aynı düşünce rakamlarda da var: `'9' - c` rakamı 9’a tamamlar, çünkü `'9' - '3'` 6’dır. Sonucu harf olarak istiyorsan başına `'0' +` ekle.

# Yeni metin kurmak
> Yeni metin | Temizleme | Sıkıştırma | Silme | Biçim | Ayraç | Döndürme | Hız

Harf silmeyi düşünmek yerine kalanları toplamayı düşün. Boş bir metin aç, istediklerini ekle:

```cpp
std::string s = "a1b22c", yeni;
for (char c : s)
    if (!std::isdigit(c)) yeni += c;
std::cout << yeni;
```

```cikti
abc
```

Gezdiğin metinden `erase` ile harf silersen arkadakiler bir sola kayar ve sıradaki harfi atlamış olursun.

## Araya ayraç koymak

Ayraç eleman sayısından bir eksik olur. En kolayı, ilk eleman dışında her elemandan önce koymaktır:

```cpp
std::vector<std::string> v = {"ali", "can", "ece"};
std::string r;
for (int i = 0; i < (int)v.size(); ++i) {
    if (i > 0) r += "-";
    r += v[i];
}
std::cout << r;
```

```cikti
ali-can-ece
```

## Sıkıştırma

`aaabb` metnini `a3b2` yapmak için aynı harfin bittiği yeri yakala. Harf değişince ya da metin bitince yaz ve sayacı sıfırla. Son grubu yazmayı unutmak bu sorunun klasik hatasıdır.

## Hız

`r += c` sona ekler ve ucuzdur. `r = c + r` her seferinde bütün metni kopyalar, 10⁵ harfte 10¹⁰ adıma varır. Ters metin istiyorsan sona ekleyip en sonda `std::reverse(r.begin(), r.end())` çağır.

# Parça almak ve aramak
> substr | Metinden parça | Alt metin | Arama | find | erase ve insert

`s.substr(başlangıç, uzunluk)` metinden bir parça kopyalar. İkinci sayı bitiş yeri değil uzunluktur, en çok karıştırılan şey bu.

```cpp
std::string s = "istanbul";
std::cout << s.substr(2, 3) << " " << s.substr(5);
```

```cikti
tan bul
```

İkinci sayı verilmezse sona kadar gider. i’den k’ye kadar (ikisi dahil) istiyorsan uzunluk `k - i + 1`’dir.

## find

`s.find("bul")` ilk geçtiği yerin numarasını verir. Bulamazsa `std::string::npos` döner:

```cpp
std::string s = "istanbul";
std::cout << s.find("bul") << " " << (s.find("ank") == std::string::npos) << " " << s.find('s', 2);
```

```cikti
5 1 18446744073709551615
```

Son sayı `npos`’un kendisidir, devasa bir işaretsiz sayı. Sonucu `int`’e koyup 0 ile karşılaştırmak yerine hep `npos` ile karşılaştır. `if (s.find(x))` yazmak da yanlıştır, 0. konumda bulunduğunda koşul yanlış olur.

`find`’ın ikinci parametresi aramanın nereden başlayacağıdır. Bütün geçişleri saymak için bulduğun yerin bir sağından yeniden ara.

## erase ve insert

`s.erase(1, 2)` 1. konumdan 2 harf siler, `s.insert(1, "xx")` 1. konuma ekler. İkisi de metnin kendisini değiştirir ve arkadaki harfleri kaydırır.

Bütün parçaları denemek gerekirse başlangıç ve bitiş için iki döngü kurulur, n harfte yaklaşık n² / 2 parça vardır.

# Sayı ile metin arasında
> stoi | to_string | Rakamlar | Büyük sayılar | Uzun sayı

`std::stoi("42")` metni int’e, `std::to_string(42)` sayıyı metne çevirir.

```cpp
std::string s = "42";
int x = std::stoi(s) + 1;
std::string t = std::to_string(x) + "0";
std::cout << x << " " << t << " " << t.size();
```

```cikti
43 430 3
```

Sayının basamak sayısı `to_string(n).size()` ile, rakamları tek tek gezmek de metin üzerinden kolayca yapılır. `stoi` rakam olmayan bir şeyle başlayan metinde hata fırlatır, int’e sığmayan sayıda da. Büyükler için `std::stoll` var.

## long long’a sığmayan sayılar

100 basamaklı bir sayı hiçbir türe sığmaz ama metin olarak okunur. Çoğu soru sayının kendisini istemez:

- 3’e bölünüyor mu: rakamları toplamı 3’e bölünüyor mu
- Çift mi: son harfe bak
- m’ye göre kalanı: soldan sağa `kalan = (kalan * 10 + rakam) % m`

## Elle toplama

İki uzun sayıyı ilkokulda öğrendiğin gibi toplarsın: sağdan başla, elde tut.

```cpp
std::string a = "958", b = "67", r;
int i = a.size() - 1, k = b.size() - 1, elde = 0;
while (i >= 0 || k >= 0 || elde > 0) {
    int t = elde;
    if (i >= 0) t += a[i--] - '0';
    if (k >= 0) t += b[k--] - '0';
    r += '0' + t % 10;
    elde = t / 10;
}
std::reverse(r.begin(), r.end());
std::cout << r;
```

```cikti
1025
```

Döngü koşulundaki `elde > 0` son basamaktan taşan 1’i kurtarır.

# Kelimelere ayırmak
> Kelimeler | getline

`cin >> s` boşlukta durduğu için kelime kelime okumak zaten hazırdır:

```cpp
std::string kelime, enUzun;
int adet = 0;
while (std::cin >> kelime) {
    ++adet;
    if (kelime.size() > enUzun.size()) enUzun = kelime;
}
std::cout << adet << " " << enUzun;
```

```girdi
bugun hava cok   sicakti
```

```cikti
4 sicakti
```

Aradaki fazladan boşluklar sorun olmadı.

## Satır elindeyse

Metin bir `string` içinde geldiyse `std::istringstream` onu yeni bir girdi gibi okutur. `<sstream>` ister:

```cpp
std::string satir = "ali veli can";
std::istringstream in(satir);
std::string k;
while (in >> k) std::cout << k[0];
```

```cikti
avc
```

Bu yol, birkaç satır varsa ve her satırdaki kelime sayısı değişiyorsa en rahat olandır: önce `getline` ile satırı al, sonra içini `istringstream` ile parçala.

`getline`’ın üçüncü parametresi ayırıcıdır: `std::getline(in, k, ',')` virgüle kadar okur. Virgüllü listeler böyle ayrılır.

Elle ayırırken son kelimeyi unutmak kolaydır, çünkü arkasında boşluk yoktur. Sayısal bir satırda da aynı yöntem çalışır, `k` yerine `int` okursun.

# İki uçtan ve sayarak
> İki uçtan | İki işaretçi | LeetCode tarzı | Harf sayma

## Palindrom

Tersten de aynı okunan metin. Tersini kurup karşılaştırmak çalışır, ama iki uçtan ortaya yürümek hem kopya istemez hem ilk farkta durur:

```cpp
std::string s = "kabak";
int i = 0, k = s.size() - 1;
while (i < k && s[i] == s[k]) { ++i; --k; }
std::cout << (i >= k ? "evet" : "hayir");
```

```cikti
evet
```

Döngü ya bir farkta ya da iki uç buluşunca biter. Buluştularsa hepsi eşleşmiştir. Yalnızca harflere bakılacaksa gereksiz karakterlerde ilgili ucu bir ilerletip devam et.

## Harfleri saymak

Harflerin sırası önemsizse 26 kutuluk bir sayaç metni özetler:

```cpp
std::string a = "kalem", b = "kelam";
std::vector<int> adet(26);
for (char c : a) ++adet[c - 'a'];
for (char c : b) --adet[c - 'a'];
bool ayni = true;
for (int x : adet) if (x != 0) ayni = false;
std::cout << ayni;
```

```cikti
1
```

Biri artırıyor öteki azaltıyor, harfler aynıysa hepsi 0’da buluşur. İki metin birbirinin harflerinden mi oluşuyor, bu harflerle şu kelime yazılır mı, en çok geçen harf hangisi gibi sorular aynı sayaçla çözülür.

Metni sıralayıp karşılaştırmak da olur: `std::sort(a.begin(), a.end())`. Kısa yazılır, uzun metinlerde sayaç daha hızlıdır.
