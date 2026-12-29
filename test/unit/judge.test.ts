import { beforeAll, describe, expect, it } from 'vitest'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { check } from '../../src/judge/check'
import { Compiler } from '../../src/judge/compiler'
import { crashReason, run, type RunReport } from '../../src/judge/run'
import { parsePack } from '@shared/schema'
import type { Question } from '@shared/types'

const load = (f: string): Question[] => { const r = parsePack(readFileSync(f, 'utf8')); if ('error' in r) throw new Error(r.error); return r.pack.topics.flatMap(t => t.questions) }
const all = load('packs/cpp-temelleri.json'), samples = load('docs/ornek-paket.json')
const c = new Compiler({ build: mkdtempSync(join(tmpdir(), 'w4u-')), native: resolve('native'), toolchain: resolve('toolchain'), toolchainLink: '' })
const o = { std: 'c++17' as const, warnings: true }
const q = (id: string): Question => [...all, ...samples].find(x => x.id === id)!
const body = (b: string): string => `#include <iostream>\n#include <vector>\nint main() {\n${b}\n}\n`

beforeAll(async () => { const i = await c.detect(''); expect(i.found).toBe(true); expect(i.sandbox).toBe(true); expect(i.std).toEqual(['c++17', 'c++20', 'c++23']) })

it('a compiler that can not link is skipped', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'w4u-')), fake = join(dir, 'g++')
  writeFileSync(fake, '#!/bin/sh\ncase " $* " in *" -c "*|*--version*|*-fsyntax-only*) exec /usr/bin/g++ "$@";; esac\necho "collect2: fatal error: cannot find ld" >&2; exit 1\n', { mode: 0o755 })
  const i = await new Compiler({ build: join(dir, 'build'), native: resolve('native'), toolchain: '', toolchainLink: '' }).detect(fake)
  expect(i.found).toBe(true)
  expect(i.path).not.toBe(fake)
})

describe('verdicts', () => {
  const base = q('dongu-cift-toplam')
  it('Compilation Error names the line that lacks the semicolon', async () => {
    const r = await check(c, base, body('int a = 5\nstd::cout << a;'), o)
    expect(r.verdict).toBe('Compilation Error'); expect(r.compile!.diagnostics[0].line).toBe(4); expect(r.compile!.diagnostics[0].tr).toMatch(/; eksik/)
  })
  it('Wrong Answer explains, but does not reveal hidden input', async () => {
    const r = await check(c, base, body('int n; std::cin >> n; int t = 0; for (int i = 2; i < n; i += 2) t += i; std::cout << t;'), o)
    expect(r.verdict).toBe('Wrong Answer'); expect(r.explain).toMatch(/n’in kendisi/)
    const h = r.tests.find(t => t.hidden && t.verdict === 'Wrong Answer')!
    expect(h.input).toBeUndefined(); expect(h.expected).toBeUndefined()
  })
  it('Time Limit Exceeded for endless loops, with and without output', async () => {
    const r = await check(c, { ...base, limits: { timeMs: 400 } }, body('int i = 0; while (i < 3) { }'), o)
    expect(r.verdict).toBe('Time Limit Exceeded'); expect(r.timeMs).toBeGreaterThanOrEqual(400)
    const p = await check(c, { ...base, limits: { timeMs: 400 } }, body('while (true) std::cout << "a";'), o)
    expect(p.verdict).toBe('Time Limit Exceeded'); expect(p.explain).toMatch(/durmadan yazdırıyor/)
  })
  it('Runtime Error gives the reason', async () => {
    const z = await check(c, base, body('int a = 0; std::cout << 5 / a;'), { ...o, warnings: false })
    expect(z.verdict).toBe('Runtime Error'); expect(z.explain).toMatch(/sıfıra böldü/)
    const three = await check(c, base, body('return 3;'), o)
    expect(three.verdict).toBe('Runtime Error'); expect(three.explain).toMatch(/Exit code 3/)
  })
  it('exit codes of Windows are understood', () => {
    const of = (code: number, stderr = ''): string | undefined => crashReason({ code, stderr, signal: 0 } as RunReport)?.reason
    expect(of(0xc0000005)).toBe('Segmentation fault'); expect(of(0xc0000094)).toBe('Division by zero'); expect(of(0xc00000fd)).toBe('Stack overflow')
    expect(of(0xc0000409)).toBe('Aborted'); expect(of(3, "terminate called after throwing an instance of 'int'")).toBe('Aborted'); expect(of(3)).toBe('Exit code 3'); expect(of(0)).toBeUndefined()
  })
  it('Memory Limit Exceeded', async () => {
    const r = await check(c, { ...base, limits: { memoryMb: 64 } }, body('std::vector<int> v; while (true) v.push_back(1);'), o)
    expect(r.verdict).toBe('Memory Limit Exceeded')
  })
  it('the slow prime solution runs out of time', async () => {
    const r = await check(c, q('dongu-asal'), body('int n; std::cin >> n; bool a = n > 1; for (int i = 2; i < n; ++i) if (n % i == 0) { a = false; break; } std::cout << (a ? "asal" : "degil");'), o)
    expect(r.verdict).toBe('Time Limit Exceeded')
  })
  it('a question can ask for a newer standard', async () => {
    const code = '#include <iostream>\n#include <span>\nint main() { int a[]{1, 2}; std::cout << std::span(a).size(); }\n', x = { ...base, tests: [{ in: '', out: '2' }] }
    expect((await check(c, x, code, o)).verdict).toBe('Compilation Error')
    expect((await check(c, { ...x, std: 'c++20' }, code, o)).verdict).toBe('Accepted')
  })
})

it('interactive run: waits for input, shows output at once, can be stopped', async () => {
  const b = await c.compile(body('int n; printf("n: "); std::cin >> n; printf("%d", n * 2); std::cerr << "!"; while (true) { }'), { ...o, fast: false })
  let seen = '', err = ''
  const h = run(c, b, { wallMs: 0, cpuMs: 60000, memoryMb: 256, interactive: true, maxOutput: 1e6, onData: (s, e) => { if (e) err += s; else seen += s } })
  const until = async (t: string): Promise<void> => { for (let i = 0; i < 100 && seen !== t; i++) await new Promise(r => setTimeout(r, 20)); expect(seen).toBe(t) }
  await until('n: '); h.write('21\n'); await until('n: 42'); h.stop()
  expect((await h.done).stopped).toBe(true); expect(err).toBe('!')
})
