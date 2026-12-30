# Wait4usICPC

**English** · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md)

I built Wait4usICPC for learning C++ from the basics, preparing for Codeforces and LeetCode problems, and solving questions without switching between windows.

The question is on the left, the editor and the terminal are on the right. The questions start with the simplest things and get harder step by step, and there is a short lesson for each topic. The app itself is in Turkish.

![Question screen](docs/screenshot.png)

## Features

- Compiles with a real GCC that comes with the app, and works offline
- Checks code with visible and hidden tests, with time and memory limits
- Explains common compiler errors in Turkish and also shows the original message
- Completes code and marks errors while typing (clangd)
- Opens hints one by one, and the reference solution only after the question is solved
- Brings wrong answers back after 1, 3, 7 and 21 days
- Has a contest mode with ICPC scoring
- Keeps notes, bookmarks, drafts and statistics on the computer, with export and import

There are 2200 questions in 40 topics. Every topic has an overview and shorter lessons for its subtopics, 211 in total, and the lesson that belongs to a question can be opened next to the code. 349 of the questions form the main path, the other 1851 are extra practice and can be skipped. They start with printing a single word and go up to about the level of Codeforces problems rated 800-1400 and LeetCode easy and medium, plus a few harder ones. The question texts aren't copied from these sites. After a solved question, the app links to a real problem with the same idea, if there is one.

## Installation

You need Windows 10 or 11 (64-bit). Download `Wait4usICPC-setup.exe` from [Releases](https://github.com/ilkeerbedir/Wait4usICPC/releases) and run it. If you don't want to install anything, unzip `Wait4usICPC-windows.zip` and open `Wait4usICPC.exe`. The app isn't signed, so Windows may show a warning. Choose "More info", then "Run anyway".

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

## Adding questions

Questions are JSON files. The format is described in [docs/question-format.md](docs/question-format.md) (Turkish), and [docs/ornek-paket.json](docs/ornek-paket.json) has one example for each of the 12 question types.

## Project structure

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

Built with Electron, React, TypeScript, Vite, Monaco Editor, xterm.js, SQLite (`node:sqlite`), clangd and clang-format. GCC, MinGW-w64 and clangd keep their own licenses, see `NOTICE.txt` in the `toolchain` folder.

## Known issues

- The app works on Windows, but I haven't tested the memory limit and the low integrity level for running programs separately yet.
- The program you run is limited, but it still has network access. Don't run code you don't trust.

## License

[GPLv3](./LICENSE)
