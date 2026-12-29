Çizge (graph), düğümler ve onları bağlayan kenarlardır: kişiler ve arkadaşlıklar, şehirler ve yollar, labirent hücreleri.

## Komşuluk listesi

```cpp
int n = 4;
vector<vector<int>> g(n + 1);
auto ekle = [&](int a, int b) {
    g[a].push_back(b);
    g[b].push_back(a);
};
ekle(1, 2);
ekle(1, 3);
cout << g[1].size();
```

`g[x]`, x’in komşularını tutar.

## DFS: derine dal

Bir düğümden ulaşılabilen her yeri işaretler. "Bağlı mı", "kaç grup var", "kaç ada var" soruları için:

```cpp
void gez(int x, const vector<vector<int>>& g, vector<bool>& gorulen) {
    gorulen[x] = true;
    for (int y : g[x]) {
        if (!gorulen[y]) gez(y, g, gorulen);
    }
}
```

## BFS: dalga dalga yayıl

Kuyruk kullanır, düğümleri başlangıca uzaklık sırasıyla gezer. Bütün adımlar eşit maliyetliyse en kısa yolu verir. Düğümü kuyruğa **eklerken** işaretle.

## Izgara da çizgedir

Her hücre bir düğüm, dört komşusu kenar. Dört yön için küçük bir numara:

```cpp
int di[] = {1, -1, 0, 0}, dj[] = {0, 0, 1, -1};
for (int k = 0; k < 4; ++k) {
    cout << di[k] << "," << dj[k] << " ";
}
```

Komşuyu okumadan önce sınırın içinde mi diye bakmayı unutma.
