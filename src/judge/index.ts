// Compiles and runs code in a process of its own, so nothing that hangs here can freeze the window.
import './stdio'
import { effectiveStd, isFastType, type CppStd, type Question, type RunEvent } from '@shared/types'
import { check } from './check'
import { Compiler, type Paths } from './compiler'
import { crashReason, run, type Handle } from './run'

export type JudgeRequest =
  | { op: 'detect'; path: string; again: boolean }
  | { op: 'check'; question: Question; code: string; std: CppStd; warnings: boolean }
  | { op: 'run'; runId: number; question: Question | null; code: string; std: CppStd; warnings: boolean; stdin?: string }
  | { op: 'input'; runId: number; text: string }
  | { op: 'eof' | 'stop'; runId: number }

const port = process.parentPort
const compiler = new Compiler(JSON.parse(process.argv[2]) as Paths)
const live = new Map<number, Handle>(), cancelled = new Set<number>()
const emit = (event: RunEvent): void => port.postMessage({ event })

async function handle(m: JudgeRequest): Promise<unknown> {
  switch (m.op) {
    case 'detect': return compiler.detect(m.path, m.again)
    case 'check': return check(compiler, m.question, m.code, m)
    case 'run': {
      const b = await compiler.compile(m.code, { std: effectiveStd(m.std, m.question?.std), warnings: m.warnings, fast: !!m.question && isFastType(m.question.type), harness: m.question?.harness })
      emit({ runId: m.runId, type: 'compiled', result: b.result })
      if (!b.result.ok || cancelled.delete(m.runId)) return null
      const h = run(compiler, b, { stdin: m.stdin, wallMs: 0, cpuMs: 60000, memoryMb: 512, interactive: true, maxOutput: 1 << 20, onData: (text, err) => emit({ runId: m.runId, type: 'data', text, err }) })
      live.set(m.runId, h)
      const r = await h.done
      live.delete(m.runId)
      const c = r.stopped || r.timedOut ? null : crashReason(r)
      emit({
        runId: m.runId, type: 'exit', code: r.code, timeMs: r.timeMs, memoryKb: r.memoryKb, tr: c?.tr ?? null,
        reason: r.truncated ? 'çok fazla çıktı ürettiği için durduruldu' : r.stopped ? 'durduruldu' : r.timedOut ? '60 saniye işlemci süresini aştığı için durduruldu' : c?.reason ?? ''
      })
      return null
    }
    case 'input': live.get(m.runId)?.write(m.text); return null
    case 'eof': live.get(m.runId)?.end(); return null
    case 'stop': { const h = live.get(m.runId); if (h) h.stop(); else cancelled.add(m.runId); return null }
  }
}

port.on('message', async e => {
  const { id, req } = e.data as { id: number; req: JudgeRequest }
  try { port.postMessage({ id, result: await handle(req) }) }
  catch (err) { port.postMessage({ id, error: (err as Error).message }) }
})
