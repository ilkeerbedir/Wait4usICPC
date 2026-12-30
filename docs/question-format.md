# Soru paketi formatı

Paket tek bir JSON dosyasıdır. Ayarlar sayfasındaki Soru paketleri bölümünden yüklenir. Hatalıysa uygulama hangi alanın yanlış olduğunu söyler.

```json
{
  "id": "dongu-ek",
  "title": "Döngü Alıştırmaları",
  "topics": [{ "id": "donguler", "questions": [ ... ] }]
}
```

Konu `id` değeri `packs/curriculum.json` içindeki 40 konudan biri olmalı, bölüm (kurs) da oradan gelir. Soru `id` değeri bütün paketlerde tek olmalı ve sonradan değişmemeli, ilerlemen ona bağlıdır.

## Ortak alanlar

| Alan | Zorunlu | Açıklama |
| --- | --- | --- |
| `id`, `title`, `body` | evet | `body` içinde boş satır paragraf ayırır, `` `kod` `` ve `**kalın**` kullanılabilir |
| `type` | evet | Aşağıdaki 12 türden biri |
| `difficulty` | evet | `Kolay`, `Orta` veya `Zor` |
| `subtopic` | hayır | Alt konu, örneğin `for döngüsü` |
| `hints` | evet | Sırayla açılan ipuçları. İlki soru sorsun, sonuncusu yönü göstersin, hiçbiri çözümü vermesin |
| `why` | evet | Çözüm açıklaması. Yalnızca çözüldükten sonra gösterilir |
| `solution` | hayır | Referans çözüm. Yalnızca çözüldükten sonra gösterilir, testlerde de kullanılır |
| `code` | evet | Kod sorularında başlangıç kodu, diğerlerinde incelenecek kod |
| `cursor` | hayır | `{ "line": 10, "column": 5 }` imlecin başlangıç yeri |
| `input`, `output`, `constraints`, `examples` | hayır | Soru panelinde görünür |
| `tests` | kod sorularında | `{ "in": "10", "out": "30", "hidden": true, "note": "n çift olduğunda ne oluyor?" }` |
| `limits` | hayır | `{ "timeMs": 1000, "memoryMb": 64 }`. Yazılmazsa 2 saniye ve 256 MB |
| `targets` | hayır | Aynı fikri isteyen gerçek sorular: `[{ "site": "Codeforces", "name": "4A Watermelon", "level": "800", "url": "https://codeforces.com/problemset/problem/4/A" }]`. Yalnızca Codeforces ve LeetCode adresleri kabul edilir. Soru çözülünce ve konu anlatımının sonunda görünür |
| `extra` | hayır | `true` ise soru ek alıştırmadır: konunun soru listesinde ayrı bölümde durur, ana yola girmez. Paket içinde ana sorulardan sonra yaz |
| `std` | hayır | Sorunun istediği en eski standart: `c++17`, `c++20` veya `c++23` |

Paketteki her çözümün geçtiğini ve `test/unit/wrong-solutions.json` içindeki sık yanlışların yakalandığını `npm test` kontrol eder.

`note`, o test yanlış çıktığında gösterilir. Çözümü değil, bakılacak yeri söylemeli.

## Türler

| `type` | Ek kural |
| --- | --- |
| `mcq` | `options` listesi ve `answer` (doğru seçeneğin 0’dan başlayan sırası) |
| `truefalse` | `answer` 0 ise Doğru, 1 ise Yanlış |
| `output` | `answer` beklenen çıktının kendisi |
| `read`, `complexity` | `options` varsa seçmeli, yoksa `answer` metin |
| `fill`, `fix`, `program` | `tests` |
| `function` | `tests` ve `harness`: kullanıcının fonksiyonunu çağıran `main` |
| `algorithm`, `optimize` | `tests`, `-O2` ile derlenir. Yavaş çözümü elemek için `limits.timeMs` ve büyük bir gizli test ekle |
| `timed` | `tests` ve `minutes` |

## Konu anlatımı eklemek

Anlatımlar `packs/lessons` klasöründe, konu kimliğiyle adlandırılmış Markdown dosyalarıdır, örneğin `diziler.md`. Paragraf, `## başlık`, `- liste`, `` `kod` ``, `**kalın**` ve kod bloğu desteklenir. Dosya eklenince uygulamayı yeniden paketlemen gerekir.

Alt konuların anlatımları `packs/lessons/parts` klasöründe, yine konu kimliğiyle adlandırılmış dosyalarda durur. Her bölüm `# başlık` satırıyla başlar, hemen altındaki `> alt konu | alt konu` satırı hangi `subtopic` değerlerini anlattığını söyler. Soru ekranındaki Anlatım bölümü sorunun `subtopic` değerine bakar. Kod bloğunun arkasına `girdi` ve `cikti` adlı bloklar eklenirse testler programı çalıştırıp çıktıyı karşılaştırır.
