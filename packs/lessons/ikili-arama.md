Sıralı dizide ararken ortaya bakarsan yarısını tek hamlede elersin. 1 milyar eleman için 30 adım yeter.

```cpp
int ara(const vector<int>& v, int x) {
    int sol = 0, sag = (int)v.size() - 1;
    while (sol <= sag) {
        int orta = sol + (sag - sol) / 2;
        if (v[orta] == x) return orta;
        if (v[orta] < x) sol = orta + 1;
        else sag = orta - 1;
    }
    return -1;
}
```

`orta` elendiği için yeni aralığa girmez. `sol = orta` yazarsan döngü bitmeyebilir.

## Hazırı

```cpp
vector<int> v = {1, 3, 3, 7};
cout << lower_bound(v.begin(), v.end(), 3) - v.begin() << " ";
cout << upper_bound(v.begin(), v.end(), 3) - v.begin();
```

`lower_bound` x’ten küçük kaç eleman olduğunu, `upper_bound` x’ten küçük ya da eşit kaç eleman olduğunu söyler.

## Cevapta ikili arama

Bazen aranan şey dizide değildir. "Hepsini zamanında bitiren en küçük hız kaç?" gibi sorularda:

- hız belliyse kontrol etmek kolaydır,
- hız arttıkça koşul bir kez sağlanır ve bir daha bozulmaz.

O zaman hızın kendisini ikili ararsın:

```cpp
long long sol = 1, sag = 1000000000, hedef = 12345;
while (sol < sag) {
    long long orta = (sol + sag) / 2;
    if (orta * 7 >= hedef) sag = orta;
    else sol = orta + 1;
}
cout << sol;
```

"En küçük ... öyle ki" ve "en büyük ... öyle ki" cümleleri bu yöntemi düşündürmeli.
