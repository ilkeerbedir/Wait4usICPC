Ekrana yazmayı biliyorsan dosyaya yazmayı da biliyorsun. Oklar aynı, yalnızca hedef değişiyor.

```cpp
{
    ofstream yaz("sayilar.txt");
    yaz << 10 << " " << 20;
}
ifstream oku("sayilar.txt");
int toplam = 0;
int y;
while (oku >> y) toplam += y;
cout << toplam;
```

- `ofstream` yazar, `ifstream` okur. İkisi de `<fstream>` içinde.
- Dosya, nesne kapsamdan çıkınca kapanır. Blok parantezi bu yüzden var: okumadan önce yazma bitmiş olsun.
- `ofstream` var olan dosyayı baştan siler. Sona eklemek için ikinci parametre: `ios::app`.

## Açıldı mı?

Dosya yoksa program çökmez, yalnızca bütün okumalar başarısız olur. Her açıştan sonra sor:

```cpp
ifstream d("yok.txt");
if (!d) cout << "acilamadi";
```

## Satır satır okumak

`getline(dosya, satir)` bir satırı bütün olarak alır. Satırı parçalamak için `istringstream`, metni `cin` gibi okutur:

```cpp
istringstream akis("Ada 80 90");
string ad;
int a1, a2;
akis >> ad >> a1 >> a2;
cout << ad << " " << (a1 + a2) / 2;
```

`ostringstream` ise tersini yapar: yazılanları bir metinde biriktirir, `str()` ile alırsın.

## Yarışmada

Uzun girdiyi elle yazmamak için: `freopen("input.txt", "r", stdin);`. Bundan sonra `cin` dosyadan okur. Göndermeden önce bu satırı silmeyi unutma.
