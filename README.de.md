# Wait4usICPC

[English](./README.md) · [Türkçe](./README.tr.md) · **Deutsch**

Eine App, die ich für mich selbst gemacht habe, um C++ von null an zu lernen.

Eigentlich will ich Aufgaben auf Codeforces und LeetCode lösen. In C++ bin ich aber noch ganz am Anfang und schaffe dort nicht einmal die leichten Aufgaben. Ich brauchte einen Ort, der mit den einfachsten Dingen beginnt und langsam schwieriger wird. Er sollte mir zwischendurch auch ein bisschen erklären. Deshalb habe ich selbst eine App entwickelt. Links steht die Aufgabe, rechts sind der Editor und das Terminal, und ich muss beim Lösen nicht zwischen Fenstern wechseln.

Die App selbst ist auf Türkisch.

![Aufgabenansicht](docs/screenshot.png)

## Funktionen

- Kompiliert mit einem echten GCC, das in der App enthalten ist, und funktioniert offline
- Prüft den Code mit sichtbaren und versteckten Tests, mit Zeit- und Speicherlimit
- Erklärt häufige Compilerfehler auf Türkisch und zeigt auch die originale Meldung
- Ergänzt Code und markiert Fehler beim Schreiben (clangd)
- Öffnet Hinweise einzeln und die Musterlösung erst, wenn die Aufgabe gelöst ist
- Zeigt falsch gelöste Aufgaben nach 1, 3, 7 und 21 Tagen noch einmal
- Hat einen Wettbewerbsmodus mit ICPC-Punkten
- Speichert Notizen, Lesezeichen, Entwürfe und Statistiken auf dem Computer, mit Export und Import

Im Moment gibt es 233 Aufgaben und 25 Lektionen in 25 von 40 geplanten Themen. Am Anfang gibt man nur ein einziges Wort aus. Die schwersten Aufgaben haben ungefähr das Niveau von Codeforces 800-1200 und von leichten und mittleren LeetCode-Aufgaben. Die Texte sind nicht von diesen Seiten kopiert. Nach einer gelösten Aufgabe zeigt die App einen Link zu einer echten Aufgabe mit der gleichen Idee, wenn es eine gibt.

## Installation

Du brauchst Windows 10 oder 11 (64 Bit). Lade `Wait4usICPC-setup.exe` unter [Releases](https://github.com/ilkeerbedir/Wait4usICPC/releases) herunter und starte die Datei. Wenn du nichts installieren willst, entpacke `Wait4usICPC-windows.zip` und öffne `Wait4usICPC.exe`. Die App ist nicht signiert, deshalb zeigt Windows vielleicht eine Warnung. Klicke auf "Weitere Informationen" und dann auf "Trotzdem ausführen".

### Aus dem Quellcode

Du brauchst [Node.js](https://nodejs.org) 22.12 oder neuer. `npm run toolchain` lädt GCC und clangd herunter (ungefähr 300 MB).

```bash
git clone https://github.com/ilkeerbedir/Wait4usICPC.git
cd Wait4usICPC
npm install
npx install-electron
npm run toolchain
npm run build
npm start
```

| Befehl | Was er macht |
| --- | --- |
| `npm run dev` | Startet die App im Entwicklungsmodus |
| `npm run typecheck` | Prüft die TypeScript-Typen |
| `npm test` | Startet die Unit-Tests und löst jede Aufgabe mit dem echten Compiler (dauert ein paar Minuten) |
| `npm run test:ui` | Öffnet die App und testet die Funktionen nacheinander |
| `npm run package` | Erstellt den Installer und die Zip-Datei in `dist` |

## Aufgaben hinzufügen

Die Aufgaben sind JSON-Dateien. Das Format steht in [docs/question-format.md](docs/question-format.md) (auf Türkisch). In [docs/ornek-paket.json](docs/ornek-paket.json) gibt es für jeden der 12 Aufgabentypen ein Beispiel.

## Projektstruktur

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

Die App benutzt Electron, React, TypeScript, Vite, Monaco Editor, xterm.js, SQLite (`node:sqlite`), clangd und clang-format. GCC, MinGW-w64 und clangd haben eigene Lizenzen. Mehr dazu steht in `NOTICE.txt` im Ordner `toolchain`.

## Bekannte Probleme

- Ich habe die App noch nicht auf einem echten Windows-PC getestet. Der Installer und die Windows-Version wurden nur mit Wine und mit verstecktem Fenster ausprobiert. Das Speicherlimit und die niedrige Integritätsstufe funktionieren mit Wine nicht, deshalb sind beide noch nicht getestet.
- Das gestartete Programm hat Limits, aber es kann das Netzwerk benutzen. Führe keinen Code aus, dem du nicht vertraust.

## Lizenz

[GPLv3](./LICENSE)
