import { describe, expect, it } from 'vitest'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Db, dayKey } from '../../src/main/db'
import { contestScore } from '@shared/types'
import { readFileSync } from 'node:fs'
import { explainMismatch, sameOutput } from '@shared/compare'
import { parseDiagnostics } from '@shared/diagnostics'
import { parsePack } from '@shared/schema'

describe('output comparison', () => {
  it('ignores line endings and trailing spaces', () => {
    expect(sameOutput('a \r\nb\n\n', 'a\nb')).toBe(true)
    expect(sameOutput('a\n b', 'a\nb')).toBe(false)
  })
  it('names the kind of mistake', () => {
    expect(explainMismatch('', '5')).toMatch(/hiçbir şey/)
    expect(explainMismatch('a b', 'a\nb')).toMatch(/boşluk veya satır/)
    expect(explainMismatch('Merhaba', 'merhaba')).toMatch(/büyük\/küçük/)
    expect(explainMismatch('Toplam: 30', '30')).toMatch(/fazladan metin/)
    expect(explainMismatch('31', '30')).toMatch(/yalnızca 1 farklı/)
    expect(explainMismatch('9', '30')).toBeNull()
    expect(explainMismatch('130', '30')).toBeNull() // part of a longer number is not "extra text"
  })
})

describe('compiler messages', () => {
  it('extracts line, column and the Turkish explanation', () => {
    const d = parseDiagnostics("main.cpp: In function 'int main()':\nmain.cpp:5:27: error: expected ';' before 'return'\n")
    expect(d).toEqual([{ line: 5, column: 27, severity: 'error', message: "expected ';' before 'return'", tr: 'return ifadesinden önce ; eksik. Satırın sonunu kontrol et.' }])
  })
  it('understands Windows paths and curly quotes', () => {
    const d = parseDiagnostics('C:\\kod\\main.cpp:3:1: error: ‘cout’ was not declared in this scope; did you mean ‘std::cout’?\r\n')
    expect(d[0].tr).toBe('cout standart kütüphanededir, std::cout yaz.')
  })
})

describe('question packs', () => {
  it('the built-in pack is valid and has enough of each kind', () => {
    const r = parsePack(readFileSync('packs/cpp-temelleri.json', 'utf8'))
    if ('error' in r) throw new Error(r.error)
    const n = (t: string): number => r.pack.topics.flatMap(t => t.questions).filter(q => q.type === t).length
    for (const [t, min] of [['mcq', 5], ['output', 5], ['program', 10]] as const) expect(n(t)).toBeGreaterThanOrEqual(min)
    expect(parsePack(readFileSync('docs/ornek-paket.json', 'utf8'))).toHaveProperty('pack')
  })
  it('a broken pack is rejected with a readable reason', () => {
    expect(parsePack('{')).toHaveProperty('error')
    const bad = { id: 'x', title: 'x', topics: [{ id: 'donguler', questions: [{ id: 'q', type: 'mcq', title: 't', difficulty: 'Kolay', body: 'b', why: 'w', code: '', hints: ['h'] }] }] }
    expect(JSON.stringify(parsePack(JSON.stringify(bad)))).toMatch(/options gerekir/)
  })
})

describe('database', () => {
  const fresh = (): Db => new Db(join(mkdtempSync(join(tmpdir(), 'w4u-db-')), 'a.db'))
  it('schedules reviews after wrong answers and hints, not after compilation errors', () => {
    const d = fresh()
    expect(d.attempt('a', 't', 'Compilation Error', 0, 0, null)).toMatchObject({ wrong: 0, due: null, lastVerdict: 'Compilation Error' })
    expect(d.attempt('a', 't', 'Accepted', 1, 1, null)).toMatchObject({ firstTry: true, due: null })
    d.attempt('b', 't', 'Wrong Answer', 1, 1, null)
    expect(d.attempt('b', 't', 'Accepted', 1, 1, null)).toMatchObject({ firstTry: false, wrong: 1, due: dayKey(new Date(), 1) })
    d.useHint('c', 1)
    expect(d.attempt('c', 't', 'Accepted', 1, 1, null)).toMatchObject({ firstTry: false, due: dayKey(new Date(), 1) })
  })
  it('counts study time per day and per question', () => {
    const d = fresh(); d.addStudy(60, 'a'); d.addStudy(30, null); d.attempt('a', 't', 'Accepted', 1, 1, null)
    expect(d.stats(new Set(['a']))).toMatchObject({ todaySeconds: 90, weekSeconds: 90, averageSolveSeconds: 60, attempts: 1, accepted: 1, firstTry: 1 })
  })
  it('contest: penalty, automatic end, no counting after the end', () => {
    const d = fresh(); d.startContest(60, ['a', 'b'])
    d.contestAttempt('a', 'Wrong Answer'); d.contestAttempt('a', 'Compilation Error'); d.contestAttempt('a', 'Accepted'); d.contestAttempt('b', 'Wrong Answer')
    expect(contestScore(d.contests()[0])).toEqual({ solved: 1, penalty: 20 })
    d.contestAttempt('b', 'Accepted')
    expect(d.activeContest()).toBeNull(); expect(contestScore(d.contests()[0])).toEqual({ solved: 2, penalty: 40 })
  })
  it('export and import carry everything over, a bad file changes nothing', () => {
    const a = fresh(); a.saveDraft('main', 'q', 'int x;'); a.saveNote('q', 'not'); a.toggleBookmark('q'); a.setSettings({ fontSize: 19, compilerPath: 'A' }); a.startContest(30, ['q'])
    const b = fresh(); b.setSettings({ compilerPath: 'B' }); b.saveNote('eski', 'x')
    expect(b.importJson('{}')).toMatch(/yedeği değil/); expect(b.importJson('x')).toMatch(/JSON/); expect(b.note('eski')).toBe('x')
    expect(b.importJson(JSON.stringify({ ...JSON.parse(a.exportJson()), tables: { notes: [{ question: null, body: null }] } }))).toMatch(/değiştirilmedi/); expect(b.note('eski')).toBe('x')
    expect(b.importJson(a.exportJson())).toBeNull()
    expect([b.draft('main', 'q'), b.note('q'), b.note('eski'), b.state('q').bookmarked, b.settings().fontSize, b.settings().compilerPath, b.contests().length]).toEqual(['int x;', 'not', '', true, 19, 'B', 1])
  })
})
