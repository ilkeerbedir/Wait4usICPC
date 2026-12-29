# Wait4usICPC

[English](./README.md) · **Türkçe** · [Deutsch](./README.de.md)

C++'ı sıfırdan öğrenmek için kendime yaptığım uygulama.

Esas amacım Codeforces ve LeetCode'da soru çözmek ama C++'ta sıfırım, oradaki basit soruları bile çözecek seviyede değilim. En temelden başlayıp yavaş yavaş zorlaşan, arada konuyu da kısaca anlatan bir yere ihtiyacım vardı. O yüzden kendi uygulamamı geliştirdim. Soru solda, editör ve terminal sağda duruyor, yani soru çözerken pencereler arasında gidip gelmiyorum.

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

Şimdilik 40 konunun 25'inde toplam 233 soru ve 25 konu anlatımı var. Ekrana tek kelime yazdırmakla başlıyor, aşağı yukarı Codeforces'ta 800-1200 puanlık, LeetCode'da kolay ve orta soruların seviyesine kadar çıkıyor. Soru metinleri bu sitelerden kopyalanmadı. Bir soru çözülünce, aynı fikri isteyen gerçek bir soru varsa bağlantısı çıkıyor.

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
| `npm test` | Birim testlerini çalıştırır, her soruyu gerçek derleyiciyle çözer (birkaç dakika sürer) |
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

- Gerçek bir Windows bilgisayarda henüz denemedim. Kurulum dosyası ve Windows sürümü yalnızca Wine'da, pencere gizliyken denendi. Bellek sınırı ve düşük bütünlük düzeyi Wine'da çalışmıyor, o yüzden bu ikisi hâlâ test edilmedi.
- Çalıştırdığın program sınırlı bir ortamda çalışıyor ama ağa erişebiliyor. Güvenmediğin kodu çalıştırma.

## Lisans

[GPLv3](./LICENSE)
