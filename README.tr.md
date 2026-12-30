# <img src="build/icon.svg" width="32" align="absmiddle" alt=""> Wait4usICPC

[English](./README.md) · **Türkçe** · [Deutsch](./README.de.md)

[![sürüm](https://img.shields.io/github/v/release/ilkeerbedir/Wait4usICPC?label=s%C3%BCr%C3%BCm&color=3a3c42&labelColor=202124)](https://github.com/ilkeerbedir/Wait4usICPC/releases/latest) [![lisans](https://img.shields.io/github/license/ilkeerbedir/Wait4usICPC?label=lisans&color=3a3c42&labelColor=202124)](./LICENSE)

Wait4usICPC'yi C++'ı en temelden öğrenmek, Codeforces ve LeetCode sorularına hazırlanmak ve pencereler arasında gidip gelmeden soru çözmek için geliştirdim.

Soru solda, editör ve terminal sağda duruyor. Sorular en basitinden başlayıp yavaş yavaş zorlaşıyor, her konunun kısa bir anlatımı da var.

![Bir soru çözülüyor: ilk cevap yanlış çıkıyor, uygulama neyin eksik olduğunu yazıyor, ikincisi kabul ediliyor](docs/images/demo.gif)

## Özellikler

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/lesson.gif" alt="Anlatımın kodun yanında açılması"><br>Sorunun anlatımı kodun yanında açılıyor</td>
    <td width="50%" valign="top"><img src="docs/images/hints.gif" alt="Üç ipucunun arka arkaya açılması"><br>İpuçları tek tek açılıyor</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/completion.gif" alt="push_back tamamlanıyor ve program çalıştırılıyor"><br>Yazarken kod tamamlanıyor, hatalar işaretleniyor (clangd)</td>
    <td width="50%" valign="top"><img src="docs/images/error.gif" alt="Eksik noktalı virgül Türkçe açıklanıyor ve düzeltiliyor"><br>Sık görülen derleyici hataları Türkçe açıklanıyor, asıl mesaj da altında duruyor</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/terminal.gif" alt="Program terminalde sayı istiyor"><br>Program terminalde çalışıyor, girdiyi de orada bekliyor</td>
    <td width="50%" valign="top"><img src="docs/images/contest.gif" alt="Yarışma başlatılıyor ve ilk sorusu çözülüyor"><br>Yarışma modunda süre işliyor, puanlama ICPC kurallarıyla yapılıyor</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/curriculum.png" alt="40 konuluk müfredat"><br>Müfredatta konular sırayla ve her birinin ilerlemesiyle görünüyor</td>
    <td width="50%" valign="top"><img src="docs/images/stats.png" alt="Aktivite takvimi olan istatistik sayfası"><br>İstatistiklerde aktivite takvimi ve her konunun doğru oranı var</td>
  </tr>
</table>

Müfredat ve istatistikler örnek verilerle gösteriliyor.

- Uygulamayla gelen gerçek GCC ile derler, internetsiz çalışır
- Kodu görünür ve gizli testlerle, süre ve bellek sınırı içinde dener
- Referans çözümü ancak soru çözülünce açar
- Yanlış yapılan soruları 1, 3, 7 ve 21 gün sonra yeniden getirir
- Notları, yer imlerini, taslakları ve istatistikleri bilgisayarda tutar, dışa ve içe aktarabilir

## Sorular

40 konuda toplam 2200 soru var. Bunların 349 tanesi ana yolu oluşturuyor, kalan 1851 soru ek alıştırma, istenirse atlanabilir.

| Kurs | Konular | Ana yol | Ek |
| --- | --- | ---: | ---: |
| C++ temelleri | değişkenler, girdi ve çıktı, koşullar, döngüler, fonksiyonlar, diziler, metinler, işaretçiler, yapılar | 164 | 795 |
| Modern C++ | sınıflar, kalıtım, şablonlar, istisnalar, dosyalar, STL, lambda, akıllı işaretçiler, C++17/20/23 | 114 | 400 |
| Algoritmalar | karmaşıklık, özyineleme, sıralama, ikili arama, iki işaretçi, önek toplamı, açgözlü, dinamik programlama, çizgeler, ağaçlar | 58 | 470 |
| Yarışma programlama | sayma, kurma, benzetim ve oyun sorularından karışık, süreli olanlar da var | 13 | 186 |

Her konunun genel bir anlatımı, bir de alt başlıkları için daha kısa anlatımları var, bunlar toplam 211 tane. Sorular ekrana tek kelime yazdırmakla başlıyor, aşağı yukarı Codeforces'ta 800-1400 puanlık, LeetCode'da kolay ve orta soruların seviyesine kadar çıkıyor, birkaç tane daha zoru da var. Soru metinleri bu sitelerden kopyalanmadı. Bir soru çözülünce, aynı fikri isteyen gerçek bir soru varsa bağlantısı çıkıyor.

### Kodu kontrol edince ne oluyor

```mermaid
flowchart TD
    code["Yazdığın kod"] --> gcc["GCC derliyor"]
    gcc -- "derlenmiyor" --> error["Satır işaretleniyor,<br/>sık görülen hatalar Türkçe açıklanıyor"]
    gcc -- "derleniyor" --> run["Her testle ayrı bir işlemde çalışıyor,<br/>süre ve bellek sınırı var"]
    run -- "bütün testler geçiyor" --> accepted["Accepted<br/>açıklama, referans çözüm<br/>ve varsa benzer bir gerçek soru"]
    run -- "bir testten kalıyor" --> wrong["Wrong Answer, Time Limit Exceeded ...<br/>soru yarın yeniden geliyor"]
    error -. "yeniden dene" .-> code
    wrong -. "yeniden dene" .-> code
```

## Kurulum

Windows 10 veya 11 (64 bit) gerekiyor. [Son sürümden](https://github.com/ilkeerbedir/Wait4usICPC/releases/latest) kurulum dosyasını (`.exe`) indir ve çalıştır. Yeni sürümü eskisinin üstüne kurabilirsin, ilerlemen silinmez.

> [!NOTE]
> Uygulama imzalı olmadığı için Windows uyarı gösterebilir. "Ek bilgi", sonra "Yine de çalıştır" seç.

### Kaynak koddan

[Node.js](https://nodejs.org) 22.12 veya üstü gerekiyor. `npm run toolchain` GCC ve clangd'yi indirir (yaklaşık 300 MB).

```bash
git clone https://github.com/ilkeerbedir/Wait4usICPC.git
cd Wait4usICPC
npm install
npx install-electron
npm run toolchain
npm run build
npm start
```

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Uygulamayı geliştirme modunda açar |
| `npm run typecheck` | TypeScript türlerini denetler |
| `npm test` | Birim testlerini çalıştırır, her soruyu gerçek derleyiciyle çözer (yaklaşık 40 dakika sürer) |
| `npm run test:ui` | Uygulamayı açıp özellikleri tek tek dener |
| `npm run package` | `dist` klasörüne kurulum dosyasını ve zip'i çıkarır |

## Kısayollar

| Tuşlar | Ne yapar |
| --- | --- |
| <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | Kodu çalıştırır |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd> | Kodu testlerle kontrol eder |
| <kbd>Shift</kbd> + <kbd>F5</kbd> | Çalışan programı durdurur |
| <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>F</kbd> | Kodu biçimlendirir |
| <kbd>Ctrl</kbd> + <kbd>B</kbd> | Soru panelini gizler, gösterir |
| <kbd>Ctrl</kbd> + <kbd>J</kbd> | Terminali gizler, gösterir |
| <kbd>Alt</kbd> + <kbd>←</kbd> | Önceki soru |
| <kbd>Alt</kbd> + <kbd>→</kbd> | Sonraki soru |

## Soru eklemek

Sorular JSON dosyalarında. Format [docs/question-format.md](docs/question-format.md) içinde anlatılıyor, [docs/ornek-paket.json](docs/ornek-paket.json) da 12 soru türünün her birinden bir örnek içeriyor.

## Klasör yapısı

<details>
<summary>Klasörleri göster</summary>

```text
src/shared/      types, output comparison, compiler messages, pack schema
src/main/        Electron main process: window, SQLite, packs, clangd, IPC
src/judge/       separate process that compiles, runs and tests code
src/preload/     bridge between interface and main process
src/renderer/    React interface (components, pages, theme.ts, store.ts)
native/          runner.cpp (resource limits), rt.cpp (unbuffered output, crash codes)
packs/           questions, curriculum and lessons
scripts/         builds the bundled GCC and clangd folder
test/            unit tests and end-to-end tests
```

</details>

Electron, React, TypeScript, Vite, Monaco Editor, xterm.js, SQLite (`node:sqlite`), clangd ve clang-format kullanıyor. GCC, MinGW-w64 ve clangd kendi lisanslarıyla geliyor, ayrıntısı `toolchain` klasöründeki `NOTICE.txt` dosyasında.

## Bilinen sorunlar

- Uygulama Windows'ta çalışıyor ama çalıştırılan programlar için olan bellek sınırını ve düşük bütünlük düzeyini henüz ayrıca test etmedim.

> [!WARNING]
> Çalıştırdığın program sınırlı bir ortamda çalışıyor ama ağa erişebiliyor. Güvenmediğin kodu çalıştırma.

## Lisans

[GPLv3](./LICENSE)
