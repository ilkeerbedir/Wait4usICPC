// Shared vocabulary of the main process, the judge process and the interface.

export const QUESTION_TYPES = {
  mcq: 'Çoktan seçmeli',
  truefalse: 'Doğru yanlış',
  output: 'Çıktı tahmini',
  fill: 'Eksik kodu tamamla',
  fix: 'Hatalı kodu düzelt',
  program: 'Program yaz',
  function: 'Fonksiyon yaz',
  read: 'Kod analizi',
  algorithm: 'Algoritma problemi',
  optimize: 'Kod optimizasyonu',
  timed: 'Süreli yarışma',
  complexity: 'Karmaşıklık analizi'
} as const
export type QuestionType = keyof typeof QUESTION_TYPES

const ANSWER_TYPES: QuestionType[] = ['mcq', 'truefalse', 'output', 'read', 'complexity']
/** Types that are answered by picking an option or typing text instead of writing code. */
export const isAnswerType = (t: QuestionType): boolean => ANSWER_TYPES.includes(t)
/** Types where speed matters are compiled with -O2. */
export const isFastType = (t: QuestionType): boolean => t === 'algorithm' || t === 'optimize' || t === 'timed'

export type Difficulty = 'Kolay' | 'Orta' | 'Zor'
export const STANDARDS = ['c++17', 'c++20', 'c++23'] as const
export type CppStd = (typeof STANDARDS)[number]
export const stdName = (s: string): string => s.toUpperCase()
/** A question may need a newer standard than the one chosen in the settings. */
export const effectiveStd = (chosen: CppStd, needed?: CppStd): CppStd => (needed && STANDARDS.indexOf(needed) > STANDARDS.indexOf(chosen) ? needed : chosen)

export interface Example { in: string; out: string }
export interface TestCase { in: string; out: string; hidden?: boolean; note?: string }
export interface Limits { timeMs: number; memoryMb: number }

/** A real problem on another site that trains the same idea. */
export interface Target { site: 'Codeforces' | 'LeetCode'; name: string; level: string; url: string }
export const TARGET_URL = /^https:\/\/(codeforces\.com\/problemset\/problem\/\d+\/[A-Z]\d?|leetcode\.com\/problems\/[a-z0-9-]+\/)$/

export interface Question {
  id: string
  type: QuestionType
  title: string
  difficulty: Difficulty
  subtopic?: string
  body: string
  input?: string
  output?: string
  constraints?: string[]
  examples?: Example[]
  hints: string[]
  /** Explanation, shown only after the question is solved. */
  why: string
  /** Reference solution, shown only after the question is solved. */
  solution?: string
  /** Starter code for code questions, the code under study for answer questions. */
  code: string
  cursor?: { line: number; column: number }
  options?: string[]
  answer?: number | string
  tests?: TestCase[]
  /** Hidden main() that calls the user's function. */
  harness?: string
  limits?: Partial<Limits>
  std?: CppStd
  minutes?: number
  targets?: Target[]
  /** Extra practice: listed in its topic but not part of the path through the course. */
  extra?: boolean
}
export interface Topic { id: string; questions: Question[] }
export interface Pack { id: string; title: string; topics: Topic[] }
export interface CurriculumTopic { id: string; no: number; tr: string; en: string; course: string }
export interface Course { id: string; title: string }
/** One part of a lesson, `covers` are the subtopics whose questions it explains. */
export interface LessonPart { title: string; covers: string[]; body: string }
export interface Lesson { id: string; title: string; body: string; parts: LessonPart[] }

/** What the interface gets: answers, solutions and hidden tests are removed. */
export type PublicQuestion = Omit<Question, 'answer' | 'tests' | 'why' | 'solution' | 'harness' | 'hints'> & {
  topicId: string; packId: string; hintCount: number; testCount: number; hiddenCount: number; limits: Limits
}

export type Verdict = 'Accepted' | 'Wrong Answer' | 'Compilation Error' | 'Runtime Error' | 'Time Limit Exceeded' | 'Memory Limit Exceeded'

export interface Diagnostic { line: number; column: number; endColumn?: number; severity: 'error' | 'warning'; message: string; tr: string | null }
export interface CompileResult { ok: boolean; ms: number; diagnostics: Diagnostic[]; raw: string }
export interface TestResult {
  index: number; hidden: boolean; verdict: Verdict; timeMs: number; memoryKb: number
  input?: string; expected?: string; actual?: string
  /** Points at the cause without giving the solution away. */
  explain?: string
}
export interface CheckResult {
  verdict: Verdict; compile: CompileResult | null; tests: TestResult[]; total: number; passed: number
  timeMs: number; memoryKb: number; explain?: string
}
export interface Reveal { why: string; solution: string | null }
export interface CompilerInfo { found: boolean; path: string; name: string; version: string; std: CppStd[]; sandbox: boolean; clangd: string; error?: string }

export interface QuestionState {
  solvedAt: number | null; firstTry: boolean; wrong: number; hints: number; bookmarked: boolean; due: string | null
  answer: string | null; lastVerdict: Verdict | null
}
export interface Settings {
  fontSize: number; terminalFontSize: number; tabSize: 2 | 4 | 8; wordWrap: boolean; minimap: boolean; completion: boolean
  formatOnSave: boolean; warnings: boolean; std: CppStd; compilerPath: string; workspace: string
  leftPct: number; bottomPct: number; leftOpen: boolean; bottomOpen: boolean; lastQuestion: string
  window: { width: number; height: number; x?: number; y?: number; maximized: boolean } | null
}
export const DEFAULT_SETTINGS: Settings = {
  fontSize: 16, terminalFontSize: 15, tabSize: 4, wordWrap: false, minimap: false, completion: true, formatOnSave: false, warnings: true,
  std: 'c++17', compilerPath: '', workspace: 'main', leftPct: 35.7, bottomPct: 33, leftOpen: true, bottomOpen: true, lastQuestion: '', window: null
}

export interface Note { question: string; body: string; updated: number }
export interface ContestEntry { question: string; wrong: number; solvedAt: number | null }
export interface Contest { id: number; startedAt: number; minutes: number; endedAt: number | null; entries: ContestEntry[] }
export const contestWorkspace = (id: number): string => 'yarisma-' + id
/** ICPC rules: solved count first, then minutes until each accepted answer plus 20 per wrong try on solved questions. */
export function contestScore(c: Contest): { solved: number; penalty: number } {
  const done = c.entries.filter(e => e.solvedAt !== null)
  return { solved: done.length, penalty: done.reduce((n, e) => n + Math.floor((e.solvedAt! - c.startedAt) / 60000) + 20 * e.wrong, 0) }
}
export const contestEnd = (c: Contest): number => c.endedAt ?? c.startedAt + c.minutes * 60000

export interface Boot {
  packs: { id: string; title: string; builtin: boolean; count: number }[]
  courses: Course[]
  curriculum: CurriculumTopic[]
  lessons: Lesson[]
  questions: PublicQuestion[]
  states: Record<string, QuestionState>
  settings: Settings
  workspaces: string[]
  contests: Contest[]
  packErrors: string[]
  dataDir: string
  version: string
}
export interface Stats {
  attempts: number; accepted: number; firstTry: number
  totalSeconds: number; todaySeconds: number; weekSeconds: number
  /** Average time spent on a question until it was solved, null while nothing is solved. */
  averageSolveSeconds: number | null
  days: Record<string, { seconds: number; solved: number; attempts: number }>
  topics: Record<string, { attempts: number; accepted: number }>
}

export type RunEvent =
  | { runId: number; type: 'compiled'; result: CompileResult }
  | { runId: number; type: 'data'; text: string; err: boolean }
  | { runId: number; type: 'exit'; code: number | null; reason: string; tr: string | null; timeMs: number; memoryKb: number }
