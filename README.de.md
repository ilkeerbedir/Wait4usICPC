# <img src="build/icon.svg" width="32" align="absmiddle" alt=""> Wait4usICPC

[English](./README.md) · [Türkçe](./README.tr.md) · **Deutsch**

[![Version](https://img.shields.io/github/v/release/ilkeerbedir/Wait4usICPC?label=Version&color=3a3c42&labelColor=202124)](https://github.com/ilkeerbedir/Wait4usICPC/releases/latest) [![Lizenz](https://img.shields.io/github/license/ilkeerbedir/Wait4usICPC?label=Lizenz&color=3a3c42&labelColor=202124)](./LICENSE)

Ich habe Wait4usICPC entwickelt, damit man C++ von den Grundlagen an lernen und sich auf Aufgaben von Codeforces und LeetCode vorbereiten kann. Beim Lösen muss man nicht zwischen Fenstern wechseln.

Links steht die Aufgabe, rechts sind der Editor und das Terminal. Die Aufgaben beginnen mit den einfachsten Dingen und werden langsam schwieriger. Zu jedem Thema gibt es eine kurze Erklärung. Die App selbst ist auf Türkisch.

![Eine Aufgabe wird gelöst: Die erste Antwort ist falsch, die App zeigt den Fehler, die zweite Antwort wird akzeptiert](docs/images/demo.gif)

## Funktionen

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/lesson.gif" alt="Die Lektion wird neben dem Code geöffnet"><br>Die passende Lektion kann man neben dem Code öffnen</td>
    <td width="50%" valign="top"><img src="docs/images/hints.gif" alt="Drei Hinweise werden nacheinander geöffnet"><br>Hinweise öffnet man einzeln</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/completion.gif" alt="push_back wird ergänzt und das Programm gestartet"><br>Beim Schreiben wird Code ergänzt, Fehler werden markiert (clangd)</td>
    <td width="50%" valign="top"><img src="docs/images/error.gif" alt="Ein fehlendes Semikolon wird auf Türkisch erklärt und ergänzt"><br>Häufige Compilerfehler werden auf Türkisch erklärt, die originale Meldung steht darunter</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/terminal.gif" alt="Ein Programm fragt im Terminal nach Zahlen"><br>Programme laufen im Terminal und warten dort auf die Eingabe</td>
    <td width="50%" valign="top"><img src="docs/images/contest.gif" alt="Ein Wettbewerb startet, die erste Aufgabe wird gelöst"><br>Im Wettbewerbsmodus läuft die Zeit, die Punkte werden wie beim ICPC gezählt</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/curriculum.png" alt="Lehrplan mit 40 Themen"><br>Der Lehrplan zeigt die Themen in ihrer Reihenfolge und den Fortschritt bei jedem Thema</td>
    <td width="50%" valign="top"><img src="docs/images/stats.png" alt="Statistik mit Aktivitätskalender"><br>Die Statistik hat einen Aktivitätskalender und die Erfolgsquote für jedes Thema</td>
  </tr>
</table>

Der Lehrplan und die Statistik sind hier mit Beispieldaten zu sehen.

- Kompiliert mit einem echten GCC, das in der App enthalten ist, und funktioniert offline
- Prüft den Code mit sichtbaren und versteckten Tests, mit Zeit- und Speicherlimit
- Öffnet die Musterlösung erst, wenn die Aufgabe gelöst ist
- Zeigt falsch gelöste Aufgaben nach 1, 3, 7 und 21 Tagen noch einmal
- Speichert Notizen, Lesezeichen, Entwürfe und Statistiken auf dem Computer, mit Export und Import

## Aufgaben

Es gibt 2200 Aufgaben in 40 Themen. 349 davon bilden den Hauptweg, die anderen 1851 sind Zusatzübungen, die man auch überspringen kann.

| Kurs | Themen | Hauptweg | Extra |
| --- | --- | ---: | ---: |
| C++-Grundlagen | Variablen, Ein- und Ausgabe, Bedingungen, Schleifen, Funktionen, Arrays, Strings, Zeiger, Structs | 164 | 795 |
| Modernes C++ | Klassen, Vererbung, Templates, Exceptions, Dateien, STL, Lambdas, Smart Pointer, C++17/20/23 | 114 | 400 |
| Algorithmen | Komplexität, Rekursion, Sortieren, binäre Suche, Two Pointers, Präfixsummen, Greedy, dynamische Programmierung, Graphen, Bäume | 58 | 470 |
| Competitive Programming | gemischte Aufgaben zu Zählen, Konstruktion, Simulation und Spielen, manche mit Zeitlimit zum Lösen | 13 | 186 |

Zu jedem Thema gibt es eine Übersicht und kürzere Lektionen zu den Unterthemen, zusammen 211. Am Anfang gibt man nur ein einziges Wort aus. Die schwersten Aufgaben haben ungefähr das Niveau von Codeforces 800-1400 und von leichten und mittleren LeetCode-Aufgaben, ein paar sind auch schwerer. Die Texte sind nicht von diesen Seiten kopiert. Nach einer gelösten Aufgabe zeigt die App einen Link zu einer echten Aufgabe mit der gleichen Idee, wenn es eine gibt.

### Was beim Prüfen passiert

```mermaid
flowchart TD
    code["Dein Code"] --> gcc["GCC kompiliert ihn"]
    gcc -- "kompiliert nicht" --> error["Die Zeile wird markiert,<br/>häufige Fehler werden auf Türkisch erklärt"]
    gcc -- "kompiliert" --> run["Läuft mit jedem Test in einem eigenen Prozess,<br/>mit Zeit- und Speicherlimit"]
    run -- "alle Tests bestanden" --> accepted["Accepted<br/>Erklärung, Musterlösung<br/>und eine ähnliche echte Aufgabe, wenn es eine gibt"]
    run -- "ein Test schlägt fehl" --> wrong["Wrong Answer, Time Limit Exceeded ...<br/>die Aufgabe kommt morgen wieder"]
    error -. "noch einmal versuchen" .-> code
    wrong -. "noch einmal versuchen" .-> code
```

## Installation

Du brauchst Windows 10 oder 11 (64 Bit). Lade die Setup-Datei (`.exe`) vom [neuesten Release](https://github.com/ilkeerbedir/Wait4usICPC/releases/latest) herunter und starte sie. Eine neue Version kannst du über die alte installieren, dein Fortschritt bleibt erhalten.

> [!NOTE]
> Die App ist nicht signiert, deshalb zeigt Windows vielleicht eine Warnung. Klicke auf "Weitere Informationen" und dann auf "Trotzdem ausführen".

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
| `npm test` | Startet die Unit-Tests und löst jede Aufgabe mit dem echten Compiler (dauert ungefähr 40 Minuten) |
| `npm run test:ui` | Öffnet die App und testet die Funktionen nacheinander |
| `npm run package` | Erstellt den Installer und die Zip-Datei in `dist` |

## Tastenkürzel

| Tasten | Was sie machen |
| --- | --- |
| <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | Code ausführen |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd> | Code mit den Tests prüfen |
| <kbd>Shift</kbd> + <kbd>F5</kbd> | Laufendes Programm stoppen |
| <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>F</kbd> | Code formatieren |
| <kbd>Ctrl</kbd> + <kbd>B</kbd> | Aufgabenbereich ausblenden oder zeigen |
| <kbd>Ctrl</kbd> + <kbd>J</kbd> | Terminal ausblenden oder zeigen |
| <kbd>Alt</kbd> + <kbd>←</kbd> | Vorherige Aufgabe |
| <kbd>Alt</kbd> + <kbd>→</kbd> | Nächste Aufgabe |

## Aufgaben hinzufügen

Die Aufgaben sind JSON-Dateien. Das Format steht in [docs/question-format.md](docs/question-format.md) (auf Türkisch). In [docs/ornek-paket.json](docs/ornek-paket.json) gibt es für jeden der 12 Aufgabentypen ein Beispiel.

## Projektstruktur

<details>
<summary>Ordner anzeigen</summary>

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

Die App benutzt Electron, React, TypeScript, Vite, Monaco Editor, xterm.js, SQLite (`node:sqlite`), clangd und clang-format. GCC, MinGW-w64 und clangd haben eigene Lizenzen. Mehr dazu steht in `NOTICE.txt` im Ordner `toolchain`.

## Bekannte Probleme

- Die App funktioniert unter Windows. Das Speicherlimit und die niedrige Integritätsstufe für gestartete Programme habe ich aber noch nicht extra getestet.

> [!WARNING]
> Das gestartete Programm hat Limits, aber es kann das Netzwerk benutzen. Führe keinen Code aus, dem du nicht vertraust.

## Lizenz

[GPLv3](./LICENSE)
