# <img src="build/icon.svg" width="32" align="absmiddle" alt=""> Wait4usICPC

**English** · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md)

[![version](https://img.shields.io/github/v/release/ilkeerbedir/Wait4usICPC?label=version&color=3a3c42&labelColor=202124)](https://github.com/ilkeerbedir/Wait4usICPC/releases/latest) [![license](https://img.shields.io/github/license/ilkeerbedir/Wait4usICPC?label=license&color=3a3c42&labelColor=202124)](./LICENSE)

I built Wait4usICPC for learning C++ from the basics, preparing for Codeforces and LeetCode problems, and solving questions without switching between windows.

The question is on the left, the editor and the terminal are on the right. The questions start with the simplest things and get harder step by step, and there is a short lesson for each topic. The app itself is in Turkish.

![A question is solved: the first answer is wrong, the app shows what is missing, the second one is accepted](docs/images/demo.gif)

## Features

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/lesson.gif" alt="Opening the lesson next to the code"><br>The lesson that belongs to a question opens next to the code</td>
    <td width="50%" valign="top"><img src="docs/images/hints.gif" alt="Opening three hints one after another"><br>Hints open one by one</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/completion.gif" alt="Completing push_back and running the program"><br>Code is completed and errors are marked while typing (clangd)</td>
    <td width="50%" valign="top"><img src="docs/images/error.gif" alt="A missing semicolon is explained in Turkish and fixed"><br>Common compiler errors are explained in Turkish, with the original message below</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/terminal.gif" alt="A program asks for numbers in the terminal"><br>Programs run in the terminal and wait for input there</td>
    <td width="50%" valign="top"><img src="docs/images/contest.gif" alt="Starting a contest and solving its first problem"><br>Contest mode runs against the clock and has ICPC scoring</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/images/curriculum.png" alt="Curriculum with 40 topics"><br>The curriculum shows the topics in order, with the progress for each one</td>
    <td width="50%" valign="top"><img src="docs/images/stats.png" alt="Statistics page with activity calendar"><br>Statistics have an activity calendar and the success rate for each topic</td>
  </tr>
</table>

The curriculum and the statistics are shown with example data.

- Compiles with a real GCC that comes with the app, and works offline
- Checks code with visible and hidden tests, with time and memory limits
- Opens the reference solution only after the question is solved
- Brings wrong answers back after 1, 3, 7 and 21 days
- Keeps notes, bookmarks, drafts and statistics on the computer, with export and import

## Questions

There are 2200 questions in 40 topics. 349 of them form the main path, the other 1851 are extra practice and can be skipped.

| Course | Topics | Main path | Extra |
| --- | --- | ---: | ---: |
| C++ basics | variables, input and output, conditions, loops, functions, arrays, strings, pointers, structs | 164 | 795 |
| Modern C++ | classes, inheritance, templates, exceptions, files, STL, lambdas, smart pointers, C++17/20/23 | 114 | 400 |
| Algorithms | complexity, recursion, sorting, binary search, two pointers, prefix sums, greedy, dynamic programming, graphs, trees | 58 | 470 |
| Competitive programming | mixed problems with counting, construction, simulation and games, and timed ones | 13 | 186 |

Every topic has an overview and shorter lessons for its subtopics, 211 in total. The questions start with printing a single word and go up to about the level of Codeforces problems rated 800-1400 and LeetCode easy and medium, plus a few harder ones. The question texts aren't copied from these sites. After a solved question, the app links to a real problem with the same idea, if there is one.

### What happens when you check your code

```mermaid
flowchart TD
    code["Your code"] --> gcc["GCC compiles it"]
    gcc -- "does not compile" --> error["The line is marked,<br/>common errors are explained in Turkish"]
    gcc -- "compiles" --> run["Runs with every test in its own process,<br/>with time and memory limits"]
    run -- "all tests pass" --> accepted["Accepted<br/>explanation, reference solution<br/>and a similar real problem if there is one"]
    run -- "a test fails" --> wrong["Wrong Answer, Time Limit Exceeded ...<br/>the question comes back tomorrow"]
    error -. "try again" .-> code
    wrong -. "try again" .-> code
```

## Installation

You need Windows 10 or 11 (64-bit). Download the setup file (`.exe`) from the [latest release](https://github.com/ilkeerbedir/Wait4usICPC/releases/latest) and run it. You can install a new version over the old one, your progress is kept.

> [!NOTE]
> The app isn't signed, so Windows may show a warning. Choose "More info", then "Run anyway".

### From source

You need [Node.js](https://nodejs.org) 22.12 or newer. `npm run toolchain` downloads GCC and clangd (about 300 MB).

```bash
git clone https://github.com/ilkeerbedir/Wait4usICPC.git
cd Wait4usICPC
npm install
npx install-electron
npm run toolchain
npm run build
npm start
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app in development mode |
| `npm run typecheck` | Checks the TypeScript types |
| `npm test` | Runs the unit tests and solves every question with the real compiler (takes about 40 minutes) |
| `npm run test:ui` | Opens the app and tries its features one by one |
| `npm run package` | Creates the installer and the zip in `dist` |

## Shortcuts

| Keys | What they do |
| --- | --- |
| <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | Run the code |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Enter</kbd> | Check the code with the tests |
| <kbd>Shift</kbd> + <kbd>F5</kbd> | Stop the running program |
| <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>F</kbd> | Format the code |
| <kbd>Ctrl</kbd> + <kbd>B</kbd> | Hide or show the question panel |
| <kbd>Ctrl</kbd> + <kbd>J</kbd> | Hide or show the terminal |
| <kbd>Alt</kbd> + <kbd>←</kbd> | Previous question |
| <kbd>Alt</kbd> + <kbd>→</kbd> | Next question |

## Adding questions

Questions are JSON files. The format is described in [docs/question-format.md](docs/question-format.md) (Turkish), and [docs/ornek-paket.json](docs/ornek-paket.json) has one example for each of the 12 question types.

## Project structure

<details>
<summary>Show folders</summary>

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

Built with Electron, React, TypeScript, Vite, Monaco Editor, xterm.js, SQLite (`node:sqlite`), clangd and clang-format. GCC, MinGW-w64 and clangd keep their own licenses, see `NOTICE.txt` in the `toolchain` folder.

## Known issues

- The app works on Windows, but I haven't tested the memory limit and the low integrity level for running programs separately yet.

> [!WARNING]
> The program you run is limited, but it still has network access. Don't run code you don't trust.

## License

[GPLv3](./LICENSE)
