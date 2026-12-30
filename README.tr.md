# Wait4usICPC

[English](./README.md) · **Türkçe** · [Deutsch](./README.de.md)

Wait4usICPC'yi C++'ı en temelden öğrenmek, Codeforces ve LeetCode sorularına hazırlanmak ve pencereler arasında gidip gelmeden soru çözmek için geliştirdim.

Soru solda, editör ve terminal sağda duruyor. Sorular en basitinden başlayıp yavaş yavaş zorlaşıyor, her konunun kısa bir anlatımı da var.

![Soru ekranı](docs/screenshot.png)

## Özellikler

- Uygulamayla gelen gerçek GCC ile derler, internetsiz çalışır
- Kodu görünür ve gizli testlerle, süre ve bellek sınırı içinde dener
- Sık görülen derleyici hatalarını Türkçe açıklar, asıl mesajı da gösterir
- Yazarken kod tamamlar ve hataları işaretler (clangd)
- İpuçlarını tek tek, referans çözümü ancak soru çözülünce açar
- Yanlış yapılan soruları 1, 3, 7 ve 21 gün sonra yeniden getirir
- ICPC puanlamalı bir yarışma modu var
- Notları, yer imlerini, taslakları ve istatistikleri bilgisayarda tutar, dışa ve içe aktarabilir

40 konuda toplam 2200 soru var. Her konunun genel bir anlatımı, bir de alt başlıkları için daha kısa anlatımları var, bunlar toplam 211 tane. Bir sorunun anlatımı kodun yanında açılabiliyor. Soruların 349 tanesi ana yolu oluşturuyor, kalan 1851 soru ek alıştırma, istenirse atlanabilir. Ekrana tek kelime yazdırmakla başlıyor, aşağı yukarı Codeforces'ta 800-1400 puanlık, LeetCode'da kolay ve orta soruların seviyesine kadar çıkıyor, birkaç tane daha zoru da var. Soru metinleri bu sitelerden kopyalanmadı. Bir soru çözülünce, aynı fikri isteyen gerçek bir soru varsa bağlantısı çıkıyor.

## Kurulum

Windows 10 veya 11 (64 bit) gerekiyor. [Releases](https://github.com/ilkeerbedir/Wait4usICPC/releases) sayfasından `Wait4usICPC-setup.exe` dosyasını indir ve çalıştır. Kurmak istemezsen `Wait4usICPC-windows.zip` dosyasını bir klasöre çıkar ve `Wait4usICPC.exe` dosyasını aç. Uygulama imzalı olmadığı için Windows uyarı gösterebilir. "Ek bilgi", sonra "Yine de çalıştır" seç.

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

## Soru eklemek

Sorular JSON dosyalarında. Format [docs/question-format.md](docs/question-format.md) içinde anlatılıyor, [docs/ornek-paket.json](docs/ornek-paket.json) da 12 soru türünün her birinden bir örnek içeriyor.

## Klasör yapısı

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

Electron, React, TypeScript, Vite, Monaco Editor, xterm.js, SQLite (`node:sqlite`), clangd ve clang-format kullanıyor. GCC, MinGW-w64 ve clangd kendi lisanslarıyla geliyor, ayrıntısı `toolchain` klasöründeki `NOTICE.txt` dosyasında.

## Bilinen sorunlar

- Uygulama Windows'ta çalışıyor ama çalıştırılan programlar için olan bellek sınırını ve düşük bütünlük düzeyini henüz ayrıca test etmedim.
- Çalıştırdığın program sınırlı bir ortamda çalışıyor ama ağa erişebiliyor. Güvenmediğin kodu çalıştırma.

## Lisans

[GPLv3](./LICENSE)
