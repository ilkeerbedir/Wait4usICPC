import { utilityProcess, type UtilityProcess } from 'electron'
import type { RunEvent } from '@shared/types'
import type { JudgeRequest } from '../judge/index'
import type { Paths } from '../judge/compiler'

/** Starts the judge process and restarts it if it crashes. */
export class JudgeClient {
  private proc: UtilityProcess | null = null
  private seq = 0
  private wait = new Map<number, { ok: (v: any) => void; fail: (e: Error) => void }>()
  private closing = false
  private crashes: number[] = []
  constructor(private script: string, private paths: Paths, private onEvent: (e: RunEvent) => void, private onRestart: () => void) {}

  start(): void {
    const p = (this.proc = utilityProcess.fork(this.script, [JSON.stringify(this.paths)], { serviceName: 'Wait4usICPC Judge', stdio: 'ignore' }))
    p.on('message', (m: any) => {
      if (m.event) { this.onEvent(m.event); return }
      const w = this.wait.get(m.id)
      this.wait.delete(m.id)
      if (m.error) w?.fail(new Error(m.error)); else w?.ok(m.result)
    })
    p.on('exit', () => {
      for (const w of this.wait.values()) w.fail(new Error('Derleme süreci beklenmedik biçimde kapandı, yeniden başlatıldı.'))
      this.wait.clear()
      if (this.closing) return
      // no endless restarts if it keeps crashing
      this.crashes = [...this.crashes.filter(t => Date.now() - t < 60_000), Date.now()]
      this.proc = null
      if (this.crashes.length <= 4) setTimeout(() => { this.start(); this.onRestart() }, 500)
    })
  }
  ask<T>(req: JudgeRequest): Promise<T> {
    return new Promise((ok, fail) => {
      if (!this.proc) return fail(new Error('Derleme süreci çalışmıyor. Uygulamayı yeniden başlat.'))
      const id = ++this.seq
      this.wait.set(id, { ok, fail }); this.proc.postMessage({ id, req })
    })
  }
  close(): void { this.closing = true; this.proc?.kill() }
}
