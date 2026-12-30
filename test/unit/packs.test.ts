import { beforeAll, describe, expect, it } from 'vitest'
import { mkdtempSync, readdirSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { check } from '../../src/judge/check'
import { Compiler } from '../../src/judge/compiler'
import { run } from '../../src/judge/run'
import { sameOutput } from '@shared/compare'
import { parseParts } from '@shared/lessons'
import { parsePack } from '@shared/schema'
import { effectiveStd, isAnswerType, QUESTION_TYPES, type Question, type Topic } from '@shared/types'

const load = (f: string): Question[] => { const r = parsePack(readFileSync(f, 'utf8')); if ('error' in r) throw new Error(f + ': ' + r.error); return r.pack.topics.flatMap(t => t.questions) }
const files = readdirSync('packs').filter(f => f.endsWith('.json') && f !== 'curriculum.json')
const all = files.flatMap(f => load('packs/' + f)), samples = load('docs/ornek-paket.json'), every = [...all, ...samples]
const wrong = JSON.parse(readFileSync('test/unit/wrong-solutions.json', 'utf8')) as Record<string, string[]>
const c = new Compiler({ build: mkdtempSync(join(tmpdir(), 'w4u-')), native: resolve('native'), toolchain: resolve('toolchain'), toolchainLink: '' })
const o = { std: 'c++17' as const, warnings: true }

beforeAll(async () => { expect((await c.detect('')).found).toBe(true) })

it('ids and titles are unique, topics with questions have a lesson, the template shows every type', () => {
  expect(new Set(every.map(x => x.id)).size).toBe(every.length)
  expect(new Set(every.map(x => x.title)).size).toBe(every.length)
  for (const f of files) for (const t of JSON.parse(readFileSync('packs/' + f, 'utf8')).topics) expect(readdirSync('packs/lessons')).toContain(t.id + '.md')
  expect(new Set(samples.map(x => x.type))).toEqual(new Set(Object.keys(QUESTION_TYPES)))
})

it('every planned topic has path questions, and extra practice comes after them', () => {
  const topics = files.flatMap(f => JSON.parse(readFileSync('packs/' + f, 'utf8')).topics as Topic[])
  for (const t of JSON.parse(readFileSync('packs/curriculum.json', 'utf8')).topics as { id: string }[]) {
    const order = topics.filter(x => x.id === t.id).flatMap(x => x.questions).map(x => !!x.extra)
    expect(order[0], t.id).toBe(false)
    expect(order, t.id).toEqual([...order].sort((a, b) => +a - +b))
  }
})

describe.concurrent('questions against the real compiler', () => {
  for (const x of every.filter(x => !isAnswerType(x.type))) it(`${x.id}: the reference solution passes, the starter code does not`, async () => {
    const r = await check(c, x, x.solution!, o)
    expect(r).toMatchObject({ verdict: 'Accepted', passed: x.tests!.length })
    expect(r.compile!.diagnostics).toEqual([])
    expect((await check(c, x, x.code, o)).verdict).not.toBe('Accepted')
    for (const e of all.includes(x) ? x.examples ?? [] : []) expect(x.tests!.some(t => t.in === e.in && t.out === e.out)).toBe(true)
  })
  for (const [id, list] of Object.entries(wrong)) it(`${id}: a typical mistake is caught`, async () => {
    const x = all.find(q => q.id === id)!
    for (const code of list) { const v = (await check(c, x, code, o)).verdict; expect(v).not.toBe('Accepted'); expect(v).not.toBe('Compilation Error') }
  })
  for (const x of every.filter(x => x.type === 'output' || (x.type === 'mcq' && x.code.includes('main') && x.options!.every(a => /^`[^`]*`$/.test(a))))) it(`${x.id}: the answer is what the program really prints`, async () => {
    const b = await c.compile(x.code, { ...o, std: effectiveStd(o.std, x.std), fast: false })
    expect(b.result.ok).toBe(true)
    const { stdout } = await run(c, b, { stdin: x.input?.replaceAll('`', '') ?? '', wallMs: 5000, cpuMs: 2000, memoryMb: 256, maxOutput: 1e5 }).done
    if (x.type === 'output') expect(sameOutput(stdout, x.answer as string)).toBe(true)
    else expect('`' + stdout.trim() + '`').toBe(x.options![x.answer as number])
  })
  it('dongu-kac-kez: the loop runs as often as the answer says', async () => {
    const x = all.find(q => q.id === 'dongu-kac-kez')!, b = await c.compile(x.code, { ...o, fast: false })
    const { stdout } = await run(c, b, { stdin: '', wallMs: 5000, cpuMs: 2000, memoryMb: 256, maxOutput: 1e5 }).done
    expect(stdout.trim().split(' ')).toHaveLength(+x.options![x.answer as number])
  })
})

const parts = readdirSync('packs/lessons/parts').map(f => ({ id: f.replace('.md', ''), parts: parseParts(readFileSync('packs/lessons/parts/' + f, 'utf8')) }))

it('every subtopic belongs to exactly one lesson part', () => {
  const wanted = new Map<string, Set<string>>()
  for (const f of files) for (const t of JSON.parse(readFileSync('packs/' + f, 'utf8')).topics as Topic[]) wanted.set(t.id, new Set([...(wanted.get(t.id) ?? []), ...t.questions.map(x => x.subtopic ?? '')]))
  expect(parts.map(p => p.id).sort()).toEqual([...wanted.keys()].sort())
  for (const p of parts) expect(p.parts.flatMap(x => x.covers).sort(), p.id).toEqual([...wanted.get(p.id)!].sort())
})

describe.concurrent('programs in the lesson parts print what the text says', () => {
  const head = '#include <bits/stdc++.h>\nusing namespace std;\n'
  for (const l of parts) for (const p of l.parts) {
    const blocks = [...p.body.matchAll(/^```(\w+)\n([\s\S]*?)^```$/gm)].map(m => ({ lang: m[1], text: m[2] }))
    blocks.forEach((b, i) => { if (b.lang.startsWith('cpp')) it(`${l.id}, ${p.title} ${i + 1}`, async () => {
      const input = blocks[i + 1]?.lang === 'girdi' ? blocks[i + 1].text : '', out = blocks[i + (input ? 2 : 1)]
      const code = !b.text.includes('int main') ? `${head}int main() {\n${out?.lang === 'cikti' ? b.text + '\n' : '}\nnamespace part {\n' + b.text}}\n` : b.text.includes('#include') ? b.text : head + b.text
      const r = await c.compile(code, { std: b.lang === 'cpp20' ? 'c++20' : 'c++17', warnings: false, fast: false })
      expect(r.result.ok, r.result.raw).toBe(true)
      if (out?.lang !== 'cikti') return
      const { stdout } = await run(c, r, { stdin: input, wallMs: 10000, cpuMs: 5000, memoryMb: 256, maxOutput: 1e5 }).done
      const lines = (t: string): string[] => t.trimEnd().split('\n').map(x => x.trimEnd())
      expect(lines(stdout)).toEqual(lines(out.text))
    }) })
  }
})

describe.concurrent('code in the lessons compiles', () => {
  const head = '#include <bits/stdc++.h>\nusing namespace std;\n'
  const names = 'int puan = 1, n = 5, a = 1, b = 2, x = 3; vector<int> v{1, 2, 3}; string s = "kod"; (void)puan; (void)n; (void)a; (void)b; (void)x;'
  for (const f of readdirSync('packs/lessons').filter(f => f.endsWith('.md'))) for (const [i, m] of [...readFileSync('packs/lessons/' + f, 'utf8').matchAll(/^```cpp\n([\s\S]*?)^```$/gm)].entries()) if (!/\{\s*$/.test(m[1])) it(`${f} ${i + 1}`, async () => {
    // a snippet is a whole program, a definition, or lines from the body of main
    const before = [...readFileSync('packs/lessons/' + f, 'utf8').matchAll(/^```cpp\n(struct [\s\S]*?)^```$/gm)].map(x => x[1]).filter(t => t !== m[1]).join('')
    const forms = m[1].includes('int main') ? [m[1]] : [`${head}${before}int main() {\n${names}\n{\n${m[1]}\n}\n}\n`, `${head}${before}${m[1]}\nint main() {}\n`]
    const r = []
    for (const code of forms) { r.push((await c.compile(code, { ...o, warnings: false, fast: false })).result); if (r.at(-1)!.ok) break }
    expect(r.some(t => t.ok), m[1] + '\n' + r.map(t => t.raw).join('\n')).toBe(true)
  })
})
