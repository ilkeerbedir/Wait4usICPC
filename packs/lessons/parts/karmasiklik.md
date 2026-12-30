# Büyük O nedir?
> Büyük O | Doğrusal | Karesel | Sabit | İki değişken | İç içe çağrı | Toplama | Sayma

Programın ne kadar sürdüğünü saniyeyle değil, girdi büyüdükçe adım sayısının nasıl büyüdüğüyle anlatırız. n iki katına çıkınca iş de iki katına çıkıyorsa O(n), dört katına çıkıyorsa O(n²).

```cpp
int n = 100;
long long a = 0, b = 0, c = 0;
for (int i = 0; i < n; ++i) ++a;
for (int i = 0; i < n; ++i)
    for (int k = 0; k < n; ++k) ++b;
for (int i = 0; i < n; ++i)
    for (int k = i + 1; k < n; ++k) ++c;
cout << a << " " << b << " " << c;
```

```cikti
100 10000 4950
```

Üçüncüsü n(n - 1)/2 adım. Yine O(n²) denir, çünkü sabit çarpanlar ve küçük terimler atılır: n büyüdükçe belirleyici olan n²’dir.

## Nasıl hesaplanır?

- Art arda duran döngüler toplanır: O(n) + O(n²) = O(n²), büyük olan kalır
- İç içe döngüler çarpılır
- İki ayrı büyüklük varsa ikisi de yazılır: O(n · m)
- Döngü içinde fonksiyon çağrılıyorsa fonksiyonun maliyeti de çarpılır

Kaç tane döngü olduğunu değil, içtekinin toplam kaç kez döndüğünü say. İki iç içe döngü bazen O(n)’dir: içteki sayaç hiç sıfırlanmıyorsa toplamda en fazla n kez ilerler.

O(1), adım sayısının n’den bağımsız olduğu anlamına gelir. 100 adım da O(1)’dir.

# Kısıtlardan çözümü tahmin etmek
> Kısıt | Kısıt okuma | Toplam kısıt | Hız tahmini | Ölçme

Bilgisayar bir saniyede kabaca 10⁸ basit adım atar. Sorudaki n’yi görünce hangi çözümün yeteceğini kod yazmadan bilirsin:

- n ≤ 10: bütün dizilişler, O(n!)
- n ≤ 20: bütün alt kümeler, O(2ⁿ)
- n ≤ 500: O(n³)
- n ≤ 5000: O(n²)
- n ≤ 10⁵ ya da 10⁶: O(n log n) ya da O(n)
- n ≤ 10⁹ ve üstü: O(√n), O(log n) ya da formül

Bu liste ters yönde de çalışır. n ≤ 100 ise yazar senden kaba kuvvet bekliyor olabilir, karmaşık bir şey arama.

```cpp
for (long long n : {1000LL, 100000LL}) {
    double sn = n * n / 1e8;
    cout << n << ": " << sn << " sn\n";
}
```

```cikti
1000: 0.01 sn
100000: 100 sn
```

## Birden çok test

t = 10⁴ test ve her birinde n ≤ 10⁵ yazıyorsa çarpımı 10⁹ eder, korkutur. Hemen altında çoğu zaman "bütün testlerde n toplamı 2 × 10⁵’i geçmez" cümlesi vardır. O zaman toplam iş tek bir 2 × 10⁵’lik test gibidir. Ama her testte 10⁵ boyunda bir diziyi sıfırlarsan 10⁹’u sen kendin yaratırsın.

## Emin değilsen ölç

En büyük girdiyi üretip çalıştır. n’yi iki katına çıkar: süre iki katına çıktıysa doğrusal, dört katına çıktıysa kareseldir.

# Logaritma, karekök ve harmonik toplam
> Logaritma | Karekök | Kök | Bölenler | Elek | Harmonik | Özyineleme

## log n

Her adımda iş yarıya iniyorsa adım sayısı log₂ n’dir. Bir milyar yaklaşık 30 adımda 1’e iner:

```cpp
int n = 1000000000, adim = 0;
while (n > 1) {
    n /= 2;
    ++adim;
}
cout << adim;
```

```cikti
29
```

İkili arama, `set` ve `map` işlemleri böyledir. `sort` n log n, yani n = 10⁵ için yaklaşık 1,7 milyon.

## √n

Bölenler çift çift geldiği için `i * i <= n` yeter. n = 10¹² için bir trilyon yerine bir milyon tur. `i * i` int ise taşar, `long long` kullan.

## Harmonik toplam

"Her i için i’nin katlarını gez" döngüsü n² gibi görünür ama değildir. Toplam n/1 + n/2 + n/3 + ... yaklaşık n ln n eder:

```cpp
int n = 1000000;
long long adim = 0;
for (int i = 1; i <= n; ++i)
    for (int k = i; k <= n; k += i) ++adim;
cout << adim / n;
```

```cikti
13
```

Her sayının bölen sayısını ya da bütün asalları bulmak bu yüzden hızlıdır. Asal eleği yalnızca asalların katlarını eler, n log log n, pratikte doğrusal.

## Özyinelemede

Her çağrı iki yeni çağrı yapıyor ve derinlik n ise yaklaşık 2ⁿ çağrı olur. Tek çağrı yapıp yarıya bölüyorsa log n.

# Hızlandırma yolları
> Hızlandır | Formül | Formüle dönüştür | Ön hesap | İki işaretçi

Yavaş bir çözüm çoğu zaman aynı şeyi tekrar tekrar hesaplıyordur. Önce tekrar edeni bul.

## Formül

1’den n’e toplam için döngü gerekmez: n(n + 1)/2. Katların toplamı, tek sayıların toplamı, kaç tane k’ye bölünen var (`n / k`) hep tek satırdır. n 10⁹’u geçiyorsa büyük ihtimalle formül bekleniyor.

## Önceden hesapla

Çok sayıda soru geliyorsa her birinde diziyi gezme. Bir kez hazırla, sonra bak:

```cpp
vector<int> v = {3, 1, 4, 1, 5};
vector<int> p(6);
for (int i = 0; i < 5; ++i) p[i + 1] = p[i] + v[i];
cout << p[4] - p[1] << " " << p[5] - p[0];
```

```cikti
6 14
```

n + q adım, n × q değil.

## Aramayı değiştir

İçteki döngü "şu değer var mı?" diye bakıyorsa yerini `unordered_set` alır, O(n) yerine O(1). Dizi sıralıysa ikili arama ya da iki işaretçi.

## Geri dönme

Pencereyi bir sağa kaydırınca toplamı baştan alma, gireni ekle çıkanı çıkar. İçteki döngüyü tamamen siler.

## Sıra

Önce doğru ve yavaş olanı yaz. Küçük girdilerde onunla karşılaştırabildiğin sürece hızlısını korkmadan denersin. Döngü içinde aynı sonucu veren her satırı (`s.size()` hariç, o zaten hazır) döngünün dışına al.

# Gizli maliyetler ve bellek
> Gizli maliyet | Metin | Amorti | Bellek

Bazı satırlar tek komut gibi görünür ama içinde döngü saklar:

- `s = s + c` bütün metni kopyalar, `s += c` kopyalamaz
- `v.erase(v.begin())` ve `v.insert(v.begin(), x)` herkesi kaydırır
- `find(v.begin(), v.end(), x)` baştan arar
- `s.substr(i)` parçayı kopyalar
- `vector`’ü `&` olmadan fonksiyona vermek hepsini kopyalar
- `strlen(s)` her çağrıda sayar, döngü koşulunda olmamalı

Bunlardan biri n turluk döngünün içindeyse gizli bir O(n²) yazmışsındır.

## Amorti maliyet

`push_back` bazen yer yetmediği için bütün diziyi taşır, yani tek bir çağrı n adım sürebilir. Ama boy ikiye katlandığı için bu nadiren olur. n eklemenin toplamı yaklaşık 2n’dir, eklemenin ortalaması sabittir. Buna amorti O(1) denir.

```cpp
vector<int> v;
size_t eski = 0;
int tasima = 0;
for (int i = 0; i < 1000000; ++i) {
    v.push_back(i);
    if (v.capacity() != eski) { eski = v.capacity(); ++tasima; }
}
cout << (tasima < 40);
```

```cikti
1
```

## Bellek de sınırlı

int 4, long long 8 bayt. 256 MB’a yaklaşık 64 milyon int sığar. 10⁵ × 10⁵ tablo açamazsın. Yalnızca önceki satıra bakıyorsan bütün tabloyu değil iki satırı tut. Derin özyinelemede her çağrı yığında yer kaplar, 10⁵–10⁶ derinlikte taşabilir.
