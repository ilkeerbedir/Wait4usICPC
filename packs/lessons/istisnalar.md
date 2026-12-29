Bir fonksiyon işini yapamıyorsa bunu çağırana söylemeli. -1 döndürmek, -1 geçerli bir sonuçsa işe yaramaz. İstisna (exception) tam bunun için var.

```cpp
int bol(int a, int b) {
    if (b == 0) throw invalid_argument("sifira bolme");
    return a / b;
}
```

`throw` fonksiyonu o anda bitirir. Hata, onu yakalayan bir `catch` bulana kadar yukarı çıkar:

```cpp
try {
    vector<int> d = {1, 2};
    cout << d.at(10);
    cout << "burasi calismaz";
} catch (const out_of_range& e) {
    cout << "sinir disi";
}
cout << "devam";
```

- `try` içinde hata olursa kalan satırlar atlanır.
- `catch`’ten sonra program normal devam eder.
- Hatayı `const &` ile yakala. `e.what()` açıklamasını verir.

## Yakalama sırası

`catch` blokları yukarıdan aşağı denenir. Özel hatalar üstte, `const exception&` en altta dursun. Tıpkı `else if` zincirinde dar koşulun üstte durması gibi.

## Temizlik unutulmaz

Hata fırlatılınca, çıkılan her kapsamdaki nesnelerin yıkıcıları çalışır. RAII bu yüzden değerli: hata olsa bile bellek ve dosya geri verilir.

## Yakalanmazsa

Hiçbir `catch` yakalamazsa program sonlanır. Yarışmada bu Runtime Error demektir. En sık sebepler `v.at(...)` ile sınır dışına çıkmak ve `stoi("abc")`.

Yarışmada `try` yazman gerekmez, girdi her zaman kurallara uygundur. Dosya okuyan, kullanıcıyla konuşan programlarda ise her gün lazım olur.
