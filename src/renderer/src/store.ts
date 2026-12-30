import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'
import {
  contestWorkspace, effectiveStd, isAnswerType, QUESTION_TYPES, stdName,
  type Boot, type CheckResult, type CompileResult, type CompilerInfo, type Contest, type PublicQuestion, type QuestionState, type Reveal, type RunEvent, type Settings
} from '@shared/types'
import { paint, shell } from './lib/shell'
import { mb } from './lib/text'

const api = window.api
export type BottomTab = 'terminal' | 'input' | 'tests' | 'errors'
export type View = 'work' | 'home' | 'curriculum' | 'lessons' | 'saved' | 'wrong' | 'notes' | 'stats' | 'contest' | 'settings'

export interface State extends Boot {
  view: View; qid: string; lesson: string; lessonPart: number; fromQuestion: boolean; leftTab: 'task' | 'notes'; bottomTab: BottomTab; bottomMax: boolean
  compiler: CompilerInfo | null
  run: { id: number; phase: 'compile' | 'run' } | null
  checking: boolean
  /** Goes up after an import, so the editor reloads its drafts. */
  epoch: number
  /** Per question: last check, last build, opened hints, explanation and answer in progress. */
  results: Record<string, CheckResult>
  builds: Record<string, CompileResult>
  hints: Record<string, string[]>
  reveals: Record<string, Reveal>
  answers: Record<string, string>
  answerResult: Record<string, 'ok' | 'no'>
  deadline: Record<string, number>
  stdin: string; useStdin: boolean
  notice: string
}
export const useStore = create<State>(() => ({}) as State)
export const get = useStore.getState
const set = useStore.setState
/** Renders again only when one of the named parts changes. Reading the whole store would redraw the screen on every small update. */
export function useParts(...keys: (keyof State)[]): State { useStore(useShallow(s => keys.map(k => s[k]))); return get() }
/** Kept apart, because it changes with every key press and only the status bar needs it. */
export const useCursor = create<{ line: number; column: number }>(() => ({ line: 1, column: 1 }))

/** The Monaco component plugs itself in here. */
export const editor = {
  value: (): string => '', flush: async (): Promise<void> => {}, reset: (): void => {}, focus: (): void => {}, drop: (): void => {},
  goto: (_l: number, _c: number): void => {}, action: async (_id: string): Promise<void> => {}
}
/** The editor's language server client, loaded together with the editor. */
export const language = { yieldToCompiler: (): void => {} }
export const formatCode = (): Promise<void> => editor.action('editor.action.formatDocument')

// --- selectors ---
interface Shelf { byId: Map<string, PublicQuestion>; topics: Map<string, { all: PublicQuestion[]; path: PublicQuestion[]; extra: PublicQuestion[] }>; path: PublicQuestion[] }
const shelves = new WeakMap<PublicQuestion[], Shelf>()
/** The question list sorted into topics, built once per list. */
function shelf(l: PublicQuestion[]): Shelf {
  let r = shelves.get(l)
  if (r) return r
  shelves.set(l, (r = { byId: new Map(), topics: new Map(), path: [] }))
  for (const q of l) {
    let t = r.topics.get(q.topicId)
    if (!t) r.topics.set(q.topicId, (t = { all: [], path: [], extra: [] }))
    r.byId.set(q.id, q); t.all.push(q); (q.extra ? t.extra : t.path).push(q)
    if (!q.extra) r.path.push(q)
  }
  return r
}
const NO_QUESTIONS: PublicQuestion[] = []
export const findQuestion = (s: State, id: string): PublicQuestion | undefined => shelf(s.questions).byId.get(id)
export const question = (s: State = get()): PublicQuestion => findQuestion(s, s.qid)!
export const topicQuestions = (s: State, topicId: string): PublicQuestion[] => shelf(s.questions).topics.get(topicId)?.all ?? NO_QUESTIONS
/** Path questions or extra practice of a topic. */
export const track = (s: State, topicId: string, extra: boolean): PublicQuestion[] => shelf(s.questions).topics.get(topicId)?.[extra ? 'extra' : 'path'] ?? NO_QUESTIONS
export const topicOf = (s: State, id: string) => s.curriculum.find(t => t.id === id)!
export const EMPTY: QuestionState = { solvedAt: null, firstTry: false, wrong: 0, hints: 0, bookmarked: false, due: null, answer: null, lastVerdict: null }
export const stateOf = (s: State, id: string): QuestionState => s.states[id] ?? EMPTY
export const solved = (s: State, id: string): boolean => !!stateOf(s, id).solvedAt
export const activeContest = (s: State = get()): Contest | null => s.contests.find(c => c.endedAt === null) ?? null
/** The running contest, if the question on screen belongs to it. */
export const contestOf = (s: State = get()): Contest | null => { const c = activeContest(s); return c?.entries.some(e => e.question === s.qid) ? c : null }
/** The questions the user is moving through: the contest, the path of the topic or its extra practice. */
export const currentList = (s: State = get()): PublicQuestion[] => { const c = contestOf(s); return c ? c.entries.map(e => findQuestion(s, e.question)!).filter(Boolean) : track(s, question(s).topicId, !!question(s).extra) }
export const isDone = (s: State, id: string): boolean => { const c = contestOf(s); return c ? c.entries.some(e => e.question === id && e.solvedAt !== null) : solved(s, id) }
export const workspaceOf = (s: State = get()): string => { const c = contestOf(s); return c ? contestWorkspace(c.id) : s.settings.workspace }
/** In answer questions the code stays locked until the answer is right, otherwise running it would give the answer away. */
export const locked = (s: State, q: PublicQuestion): boolean => isAnswerType(q.type) && !solved(s, q.id)
export const currentStd = (s: State = get()): string => stdName(effectiveStd(s.settings.std, question(s).std))

let noticeTimer = 0
export function notify(notice: string): void { set({ notice }); clearTimeout(noticeTimer); noticeTimer = window.setTimeout(() => set({ notice: '' }), 7000) }
const setState = (id: string, st: QuestionState): void => set(s => ({ states: { ...s.states, [id]: st } }))

export async function start(): Promise<void> {
  const [b, compiler] = await Promise.all([api.boot(), api.compiler()])
  const qid = b.questions.some(q => q.id === b.settings.lastQuestion) ? b.settings.lastQuestion : b.questions[0].id
  set({
    ...b, compiler, qid, view: 'home', lesson: b.lessons[0]?.id ?? '', lessonPart: 0, fromQuestion: false, leftTab: 'task', bottomTab: 'terminal', bottomMax: false, run: null, checking: false, epoch: 0,
    results: {}, builds: {}, hints: {}, reveals: {}, answers: {}, answerResult: {}, deadline: {}, stdin: '', useStdin: false, notice: b.packErrors.length ? 'Yüklenemeyen soru paketi var: ' + b.packErrors[0] : ''
  })
  shell.host = { command, input: t => { const r = get().run; if (r) void api.input(r.id, t) }, eof: () => { const r = get().run; if (r) void api.eof(r.id) }, stop: stopRun }
  shell.term.options.fontSize = b.settings.terminalFontSize
  let greeted = false
  const ready = (c: CompilerInfo | null): void => {
    if (!c || greeted) return
    greeted = true
    shell.print(c.found ? `${stdName(get().settings.std)} hazır.` : paint('yellow', 'C++ derleyicisi bulunamadı. ') + 'Ayarlar sayfasındaki Derleyici bölümünden g++.exe dosyasını seç.')
  }
  ready(compiler)
  api.onCompiler(c => { set({ compiler: c }); ready(c) })
  api.onRun(onRun)
  void loadExtras(qid)

  let active = Date.now()
  for (const e of ['keydown', 'pointerdown', 'wheel'] as const) window.addEventListener(e, () => { active = Date.now() }, { capture: true, passive: true })
  window.setInterval(() => { if (document.hasFocus() && Date.now() - active < 120_000) void api.study(15, get().view === 'work' ? get().qid : null) }, 15_000)
}

async function loadExtras(id: string): Promise<void> {
  const [hints, r] = await Promise.all([api.hints(id), api.reveal(id)])
  const s = get(), patch: Partial<State> = {}
  if (hints.length !== (s.hints[id]?.length ?? 0)) patch.hints = { ...s.hints, [id]: hints }
  if (!r !== !s.reveals[id]) { patch.reveals = { ...s.reveals }; if (r) patch.reveals[id] = r; else delete patch.reveals[id] }
  if (patch.hints || patch.reveals) set(patch)
}

// --- moving around ---
export async function open(id: string): Promise<void> {
  if (get().run) stopRun()
  await editor.flush()
  // one update instead of several, so the screen is drawn once
  set(s => ({ qid: id, view: 'work', leftTab: 'task', bottomTab: s.bottomTab === 'input' ? 'input' : 'terminal', settings: { ...s.settings, lastQuestion: id } }))
  void api.setSettings({ lastQuestion: id }); void loadExtras(id)
}
export const go = (view: View): void => { void editor.flush(); set({ view, fromQuestion: false }) }
/** Part 0 is the overview of the topic, the parts after it explain its subtopics. */
export const openLesson = (id: string, part = 0, fromQuestion = false): void => { go('lessons'); set({ lesson: id, lessonPart: part, fromQuestion }) }
/** The number of the part that explains a question, 0 when there is none. */
export const partOf = (s: Pick<State, 'lessons'>, q: PublicQuestion): number => (s.lessons.find(l => l.id === q.topicId)?.parts.findIndex(p => p.covers.includes(q.subtopic ?? '')) ?? -1) + 1
/** The first unsolved question, extra practice only when the path is done. */
export const firstOpen = (s: State, list: PublicQuestion[]): string => { const left = list.filter(q => !solved(s, q.id)); return (left.find(q => !q.extra) ?? left[0] ?? list[0]).id }
/** The path runs through all topics. Extra practice stays in its topic and leads back to the path at both ends. */
export function neighbour(d: 1 | -1, s: State = get()): string | null {
  const near = (l: PublicQuestion[]): string | null => l[l.findIndex(q => q.id === s.qid) + d]?.id ?? null
  if (contestOf(s)) return near(currentList(s))
  const q = question(s), path = shelf(s.questions).path
  if (!q.extra) return near(path)
  const no = topicOf(s, q.topicId).no
  return near(currentList(s)) ?? (d < 0 ? track(s, q.topicId, false).at(-1) : path.find(x => topicOf(s, x.topicId).no > no))?.id ?? null
}
export const step = (d: 1 | -1): void => { const n = neighbour(d); if (n) void open(n) }
export async function updateSettings(p: Partial<Settings>): Promise<void> {
  set(s => ({ settings: { ...s.settings, ...p } }))
  if (p.terminalFontSize) { shell.term.options.fontSize = p.terminalFontSize; shell.fit() }
  await api.setSettings(p)
}
export const zoom = (d: 1 | -1): void => { const n = Math.min(28, Math.max(11, get().settings.fontSize + d)); void updateSettings({ fontSize: n }) }
export function applyBoot(b: Boot): void { set(s => ({ ...b, qid: shelf(b.questions).byId.has(s.qid) ? s.qid : b.questions[0].id })) }

// --- workspaces ---
export async function switchWorkspace(name: string): Promise<void> { await editor.flush(); await updateSettings({ workspace: name }) }
export async function addWorkspace(name: string): Promise<void> { const n = name.trim().slice(0, 24); if (!n) return; set({ workspaces: await api.addWorkspace(n) }); await switchWorkspace(n) }
export async function removeWorkspace(name: string): Promise<void> { if (get().settings.workspace === name) await switchWorkspace('main'); set({ workspaces: await api.removeWorkspace(name) }) }

// --- question actions ---
export async function toggleBookmark(id = get().qid): Promise<void> { setState(id, await api.bookmark(id)) }
export async function nextHint(): Promise<void> {
  const id = get().qid, have = get().hints[id] ?? [], r = await api.hint(id, have.length + 1)
  if (r.text) set(s => ({ hints: { ...s.hints, [id]: [...have, r.text!] } }))
  setState(id, r.state)
}
export function startTimer(q: PublicQuestion): void { set(s => ({ deadline: { ...s.deadline, [q.id]: Date.now() + q.minutes! * 60000 } })) }

// --- contests ---
export async function startContest(minutes: number, ids: string[]): Promise<void> {
  const contests = await api.startContest(minutes, ids), c = contests.find(c => c.endedAt === null)
  set({ contests })
  if (c) await open(c.entries[0].question)
}
export async function endContest(force: boolean): Promise<void> {
  await editor.flush()
  const contests = force ? await api.finishContest() : await api.contests()
  if (contests.some(c => c.endedAt === null)) { set({ contests }); return }
  set({ contests, view: 'contest' }); void loadExtras(get().qid)
}

// --- running ---
let runSeq = 0
const showTerminal = (): void => { set({ bottomTab: 'terminal' }); if (!get().settings.bottomOpen) void updateSettings({ bottomOpen: true }) }
function compilerReady(): boolean {
  const c = get().compiler
  if (c?.found) return true
  showTerminal(); shell.print(paint('yellow', c ? 'Derleyici bulunamadı. Ayarlar sayfasındaki Derleyici bölümüne bak.' : 'Derleyici hazırlanıyor, birkaç saniye bekle.'))
  return false
}
export async function runCode(): Promise<void> {
  const s = get(), q = question(s)
  if (s.run || s.checking || locked(s, q) || !compilerReady()) return
  const id = ++runSeq
  showTerminal(); set({ run: { id, phase: 'compile' } })
  shell.echo('run'); shell.setMode('busy')
  if (s.settings.formatOnSave) await formatCode()
  await editor.flush()
  try { await api.run(id, q.id, editor.value(), s.useStdin ? s.stdin : undefined) }
  catch (e) { set({ run: null }); shell.setMode('shell'); shell.print(paint('red', (e as Error).message)) }
}
const setBuild = (id: string, r: CompileResult): void => { set(s => ({ builds: { ...s.builds, [id]: r } })); language.yieldToCompiler() }
function onRun(e: RunEvent): void {
  const r = get().run
  if (!r || r.id !== e.runId) return
  if (e.type === 'compiled') {
    setBuild(get().qid, e.result)
    if (!e.result.ok) { set({ run: null }); compileFailed(e.result); shell.setMode('shell'); return }
    const w = e.result.diagnostics.length
    if (w) shell.print(paint('yellow', `${w} uyarı var. `) + paint('dim', 'Ayrıntı: Derleme hataları sekmesi.'))
    set({ run: { ...r, phase: 'run' } }); shell.setMode('program'); shell.term.focus()
    if (get().useStdin) shell.print(paint('dim', 'Girdi sekmesindeki metin kullanılıyor.'))
  } else if (e.type === 'data') shell.data(e.text, e.err)
  else {
    set({ run: null })
    if (e.reason) shell.print(paint('red', (e.tr ? 'Program çöktü: ' : 'Program ') + e.reason))
    if (e.tr) shell.print(paint('dim', e.tr))
    shell.print(paint('dim', `Çıkış kodu: ${e.code}   Süre: ${e.timeMs} ms${e.memoryKb ? '   Bellek: ' + mb(e.memoryKb) : ''}`))
    shell.setMode('shell')
  }
}
export function stopRun(): void { const r = get().run; if (r) void api.stop(r.id) }

function compileFailed(c: CompileResult): void {
  const errs = c.diagnostics.filter(d => d.severity === 'error')
  shell.print(paint('red', 'Compilation Error'))
  for (const d of errs.slice(0, 3)) shell.print(`  ${paint('yellow', d.line + '. satır')}  ${d.tr ?? d.message}`)
  set({ bottomTab: 'errors' })
}

// --- checking ---
export async function check(): Promise<void> {
  const s = get(), q = question(s)
  if (s.checking || s.run) return
  if (isAnswerType(q.type)) return checkAnswer(q)
  if (!compilerReady()) return
  showTerminal(); set({ checking: true })
  shell.echo('check'); shell.setMode('busy')
  shell.print(paint('dim', 'Derleniyor ve test ediliyor...'))
  if (s.settings.formatOnSave) await formatCode()
  await editor.flush()
  try {
    const { result: r, state, reveal, contests } = await api.check(q.id, editor.value())
    set(x => ({ results: { ...x.results, [q.id]: r }, states: { ...x.states, [q.id]: state }, contests, ...(reveal ? { reveals: { ...x.reveals, [q.id]: reveal } } : {}) }))
    if (r.compile) setBuild(q.id, r.compile)
    report(r)
    const end = get().deadline[q.id]
    if (r.verdict === 'Accepted' && end && Date.now() > end) shell.print(paint('yellow', 'Doğru, ama süre dolduktan sonra çözdün.'))
    if (s.contests.some(c => c.endedAt === null) && contests.every(c => c.endedAt !== null)) { set({ view: 'contest' }); void loadExtras(q.id) }
  } catch (e) { shell.print(paint('red', (e as Error).message)) }
  finally { set({ checking: false }); shell.setMode('shell') }
}

function report(r: CheckResult): void {
  if (r.verdict === 'Compilation Error') return compileFailed(r.compile!)
  const ok = r.verdict === 'Accepted'
  for (const t of r.tests) if (t.verdict !== 'Accepted') shell.print(`  Test ${t.index}${t.hidden ? paint('dim', ' (gizli)') : ''}  ${paint('red', t.verdict)}`)
  if (r.tests.length < r.total) shell.print(paint('dim', `  Kalan ${r.total - r.tests.length} test çalıştırılmadı.`))
  shell.print(paint(ok ? 'green' : 'red', r.verdict))
  shell.print(`Passed ${r.passed}/${r.total} tests`)
  shell.print(`Time: ${r.timeMs} ms`)
  if (r.memoryKb) shell.print(`Memory: ${mb(r.memoryKb)}`)
  if (!ok && r.explain) shell.print(paint('yellow', r.explain))
}

async function checkAnswer(q: PublicQuestion): Promise<void> {
  const text = get().answers[q.id] ?? ''
  if (solved(get(), q.id)) return
  if (!text.trim()) { notify(q.options ? 'Önce bir seçenek işaretle.' : 'Önce tahminini yaz.'); return }
  set({ checking: true, leftTab: 'task' })
  shell.echo('check')
  try {
    const r = await api.answer(q.id, text)
    set(s => ({ answerResult: { ...s.answerResult, [q.id]: r.ok ? 'ok' : 'no' }, states: { ...s.states, [q.id]: r.state }, ...(r.reveal ? { reveals: { ...s.reveals, [q.id]: r.reveal } } : {}) }))
    shell.print(r.ok ? paint('green', 'Accepted') + paint('dim', '  Kodun kilidi açıldı, değiştirip çalıştırabilirsin.') : paint('red', 'Wrong Answer'))
  } finally { set({ checking: false }) }
}

// --- terminal commands ---
function command(line: string): void {
  const [c, ...a] = line.split(/\s+/), s = get(), q = question(s)
  const p = (t: string): void => shell.print(t)
  switch (c.toLocaleLowerCase('en')) {
    case 'help': case 'yardim': case 'yardım': case '?':
      for (const [k, v] of [['run', 'kodu derler ve çalıştırır (Ctrl+Enter)'], ['check', 'bütün testleri çalıştırır (Ctrl+Shift+Enter)'], ['task', 'soruyu yazar'], ['hint', 'sıradaki ipucunu açar'], ['next, prev', 'sorular arasında gezer'], ['cat main.cpp', 'kodu yazar'], ['version', 'derleyici bilgisi'], ['clear', 'terminali temizler']]) p(`  ${paint('blue', k.padEnd(14))}${paint('dim', v)}`)
      p(paint('dim', '  Program çalışırken: Ctrl+C durdurur, Ctrl+Z girdiyi bitirir.')); return
    case 'run': case 'calistir': case 'çalıştır': if (locked(s, q)) p(paint('yellow', 'Önce soruyu cevapla, sonra kodu çalıştırabilirsin.')); else void runCode(); return
    case 'check': case 'kontrol': case 'test': void check(); return
    case 'clear': case 'cls': case 'temizle': shell.clear(); return
    case 'task': case 'soru': p(`${q.title} ${paint('dim', `(${QUESTION_TYPES[q.type]}, ${q.difficulty})`)}`); p(q.body.replace(/`/g, '')); return
    case 'hint': case 'ipucu': {
      if (contestOf(s)) return p(paint('yellow', 'Yarışma sürerken ipucu kapalı.'))
      if ((s.hints[q.id] ?? []).length >= q.hintCount) return p('Başka ipucu yok.')
      void nextHint().then(() => shell.print((get().hints[q.id] ?? []).at(-1)?.replace(/`/g, '') ?? '')); return
    }
    case 'next': case 'sonraki': step(1); return
    case 'prev': case 'onceki': case 'önceki': step(-1); return
    case 'ls': case 'dir': p('main.cpp'); return
    case 'cat': case 'type': if (a[0] === 'main.cpp') p(editor.value().trimEnd()); else p(`${a[0] ?? ''}: böyle bir dosya yok`); return
    case 'version': case 'surum': case 'sürüm': case 'g++': p(s.compiler?.found ? `${s.compiler.name} ${s.compiler.version}  ${paint('dim', s.compiler.path)}` : 'Derleyici yok.'); return
    default: p(`${c}: komut bulunamadı. ${paint('dim', 'Komutlar için help yaz.')}`)
  }
}
