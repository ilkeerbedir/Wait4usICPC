Ağaç, döngüsü olmayan bağlı bir çizgedir. n düğümü varsa tam n - 1 kenarı vardır. En üstteki düğüm kök, çocuğu olmayanlar yaprak.

İkili ağaçta her düğümün en fazla iki çocuğu olur:

```cpp
struct Dugum {
    int deger;
    Dugum* sol;
    Dugum* sag;
};
```

LeetCode’da aynı yapı `TreeNode` adıyla ve `val`, `left`, `right` üyeleriyle gelir.

## Tek soru yeter

Ağaç sorularının çoğu şu soruyla çözülür: "İki çocuğumun cevabını bilseydim, kendi cevabımı nasıl bulurdum?"

```cpp
int yukseklik(const Dugum* k) {
    if (k == nullptr) return 0;
    return 1 + max(yukseklik(k->sol), yukseklik(k->sag));
}
```

Boş ağacın cevabı ilk satırda. Gerisi iki çocuğun cevabını birleştirmek. Düğüm sayısı, toplam, denge, simetri: hepsi bu kalıptan çıkar.

## Dolaşma sıraları

- **Önden:** kendisi, sol, sağ.
- **Ortadan:** sol, kendisi, sağ. Arama ağacında sıralı liste verir.
- **Sondan:** sol, sağ, kendisi. Çocukların cevabı önce lazımsa.
- **Kat kat:** kuyrukla, BFS.

## Arama ağacı

Soldakiler küçük, sağdakiler büyüktür. Aramada her adımda bir kol elenir, ikili arama gibi. `set` ve `map` içeride kendini dengeleyen bir arama ağacıdır.

## Ebeveyn dizisiyle

Codeforces’ta ağaç genelde "i’nin ebeveyni p[i]" ya da kenar listesi olarak verilir. Ebeveyn numarası hep küçükse özyinelemeye gerek kalmaz: sondan başa giderek her düğümün cevabını ebeveynine ekle.
