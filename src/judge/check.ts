import { explainMismatch, sameOutput } from '@shared/compare'
import { effectiveStd, isFastType, type CheckResult, type CppStd, type Limits, type Question, type TestResult, type Verdict } from '@shared/types'
import type { Compiler } from './compiler'
import { crashReason, run } from './run'

export const DEFAULT_LIMITS: Limits = { timeMs: 2000, memoryMb: 256 }

const clip = (s: string, n = 4000): string => (s.length > n ? s.slice(0, n) + '\n… (kısaltıldı)' : s)

export async function check(c: Compiler, q: Question, code: string, o: { std: CppStd; warnings: boolean }): Promise<CheckResult> {
  const tests = q.tests ?? [], lim = { ...DEFAULT_LIMITS, ...q.limits }
  const base = { total: tests.length, passed: 0, tests: [] as TestResult[], timeMs: 0, memoryKb: 0 }
  const built = await c.compile(code, { ...o, std: effectiveStd(o.std, q.std), fast: isFastType(q.type), harness: q.harness })
  if (!built.result.ok) return { ...base, verdict: 'Compilation Error', compile: built.result }

  let verdict: Verdict = 'Accepted', explain: string | undefined
  for (const [i, t] of tests.entries()) {
    const r = await run(c, built, { stdin: t.in + '\n', wallMs: lim.timeMs * 2 + 1000, cpuMs: lim.timeMs, memoryMb: lim.memoryMb, maxOutput: 4 << 20 }).done
    const crash = crashReason(r)
    let v: Verdict = 'Accepted', why: string | undefined
    if (/bad_alloc/.test(r.stderr) || (crash && r.memoryKb >= lim.memoryMb * 1024 * 0.95)) { v = 'Memory Limit Exceeded'; why = `Program ${lim.memoryMb} MB sınırını aştı. Gerçekten bu kadar veriyi saklaman gerekiyor mu?` }
    else if (r.timedOut) { v = 'Time Limit Exceeded'; why = r.truncated ? 'Program durmadan yazdırıyor. Döngünün koşulu hiç yanlış olmuyor olabilir.' : `Program ${lim.timeMs / 1000} saniyede bitmedi. Ya bir döngü hiç durmuyor ya da bu girdi için çok fazla adım atıyorsun.` }
    else if (crash) { v = 'Runtime Error'; why = crash.reason + ': ' + crash.tr }
    else if (!sameOutput(r.stdout, t.out)) { v = 'Wrong Answer'; why = explainMismatch(r.stdout, t.out) ?? undefined }
    // a test's note is about wrong answers, it would mislead when the program hangs or crashes on the first test
    if (t.note && (v === 'Wrong Answer' || (v !== 'Accepted' && base.passed > 0))) why = [t.note, why].filter(Boolean).join(' ')
    base.tests.push({
      index: i + 1, hidden: !!t.hidden, verdict: v, timeMs: r.timeMs, memoryKb: r.memoryKb, explain: why,
      ...(t.hidden ? {} : { input: t.in, expected: t.out, actual: clip(r.stdout) })
    })
    base.timeMs = Math.max(base.timeMs, r.timeMs); base.memoryKb = Math.max(base.memoryKb, r.memoryKb)
    if (v === 'Accepted') { base.passed++; continue }
    if (verdict === 'Accepted') { verdict = v; explain = why }
    if (v === 'Time Limit Exceeded') break // the remaining tests would most likely just wait as well
  }
  return { ...base, verdict, explain, compile: built.result }
}
