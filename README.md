# Wait4usICPC

**English** · [Türkçe](./README.tr.md) · [Deutsch](./README.de.md)

An app I made for myself to learn C++ from zero.

What I really want is to solve problems on Codeforces and LeetCode, but I'm a complete beginner in C++ and can't even solve the easy ones there yet. I needed a place that starts with the simplest things, gets harder step by step and explains a little along the way. So I built one. The question is on the left, the editor and the terminal are on the right, and I don't have to switch between windows while solving.

The app itself is in Turkish.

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

There are 233 questions and 25 lessons so far, in 25 of the 40 planned topics. They start with printing a single word and go up to about the level of Codeforces problems rated 800-1200 and LeetCode easy and medium. The question texts aren't copied from these sites. After a solved question, the app links to a real problem with the same idea, if there is one.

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
| `npm test` | Runs the unit tests and solves every question with the real compiler (takes a few minutes) |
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

- I haven't tested it on a real Windows PC yet. The installer and the Windows build were only tried under Wine, with a hidden window. The memory limit and the low integrity level don't work under Wine, so both are still untested.
- The program you run is limited, but it still has network access. Don't run code you don't trust.

## License

[GPLv3](./LICENSE)
