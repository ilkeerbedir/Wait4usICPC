import { spawn, type ChildProcess } from 'node:child_process'
import { readFile, rm } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { cleanEnv, type Built, type Compiler } from './compiler'

export interface RunOptions { stdin?: string; wallMs: number; cpuMs: number; memoryMb: number; interactive?: boolean; maxOutput: number; onData?: (s: string, err: boolean) => void }
export interface RunReport { code: number; signal: number; timeMs: number; wallMs: number; memoryKb: number; timedOut: boolean; stopped: boolean; stdout: string; stderr: string; truncated: boolean }
export interface Handle { done: Promise<RunReport>; write(s: string): void; end(): void; stop(): void }

let isolate = true, seq = 0
// Windows codes of processes that could not start at low integrity. If this happens, that layer is turned off.
const START_FAILED = new Set([0xc0000022, 0xc0000142])

export function run(c: Compiler, b: Built, o: RunOptions): Handle {
  let child: ChildProcess, stopped = false
  const begin = async (): Promise<RunReport> => {
    const report = `report-${++seq}.json`, used = isolate
    const env = cleanEnv(c.info.path, o.interactive ? { W4U_UNBUFFERED: '1' } : {})
    const [cmd, args] = c.runner
      ? [c.runner, [report, String(o.wallMs), String(o.cpuMs), String(o.memoryMb), used ? '1' : '0', './' + basename(b.exe)]] // relative, so the path stays ASCII
      : [b.exe, []]
    const t0 = performance.now()
    child = spawn(cmd, args, { cwd: b.dir, env, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] })
    const out: Buffer[] = [], err: Buffer[] = []
    let size = 0, truncated = false, late = false
    const dec = [new TextDecoder(), new TextDecoder()]
    const take = (i: 0 | 1) => (d: Buffer): void => {
      size += d.length
      if (size > o.maxOutput) { truncated = true; if (o.interactive) stop(); return } // the rest is dropped, the time limit takes over
      ;(i ? err : out).push(d)
      o.onData?.(dec[i].decode(d, { stream: true }), i === 1)
    }
    child.stdout!.on('data', take(0)); child.stderr!.on('data', take(1))
    child.stdin!.on('error', () => {}) // the program may end without reading its input
    if (o.stdin !== undefined) child.stdin!.end(o.stdin)
    // second safety net, in case the runner hangs or is missing
    const guard = o.wallMs ? setTimeout(() => { late = true; child.kill('SIGKILL') }, o.wallMs + (c.runner ? 3000 : 0)) : null
    const [code, sig] = await new Promise<[number | null, NodeJS.Signals | null]>(res => {
      child.on('error', () => res([-1, null])); child.on('close', (x, s) => res([x, s]))
    })
    if (guard) clearTimeout(guard)
    const wall = Math.round(performance.now() - t0)
    const text = (l: Buffer[]): string => Buffer.concat(l).toString('utf8')
    let j: { exit: number; signal: number; wallMs: number; cpuMs: number; memKb: number; killed: string; error: string } | null = null
    if (c.runner) { try { j = JSON.parse(await readFile(join(b.dir, report), 'utf8')) } catch { /* it may have been stopped */ } rm(join(b.dir, report), { force: true }).catch(() => {}) }
    if (j && used && process.platform === 'win32' && (START_FAILED.has(j.exit) || j.error === 'spawn') && !size) { isolate = false; return begin() }
    return {
      code: j ? j.exit : code ?? -1, signal: j ? j.signal : sig ? 9 : 0, timeMs: j ? (j.killed === 'time' && j.cpuMs < o.cpuMs ? j.wallMs : j.cpuMs) : wall, wallMs: j ? j.wallMs : wall, memoryKb: j?.memKb ?? 0,
      timedOut: j ? j.killed === 'time' : late, stopped, stdout: text(out), stderr: text(err), truncated
    }
  }
  const stop = (): void => { stopped = true; child?.kill('SIGKILL') } // the program dies with the runner
  return { done: begin(), write: s => { child?.stdin?.write(s) }, end: () => { child?.stdin?.end() }, stop }
}

/** Turns an exit code into words. */
export function crashReason(r: RunReport): { reason: string; tr: string } | null {
  const c = r.code >>> 0
  if (r.signal === 11 || c === 0xc0000005) return { reason: 'Segmentation fault', tr: 'Program kendine ait olmayan belleğe erişti. Dizi sınırını aşan ya da geçersiz bir işaretçi olabilir.' }
  if (r.signal === 8 || c === 0xc0000094) return { reason: 'Division by zero', tr: 'Program bir tam sayıyı sıfıra böldü (/ veya %). Bölenin 0 olabileceği durumu düşün.' }
  if (c === 0xc00000fd) return { reason: 'Stack overflow', tr: 'Yığın taştı. Durma koşulu olmayan bir özyineleme (recursion) olabilir.' }
  if (/bad_alloc/.test(r.stderr)) return { reason: 'Out of memory', tr: 'Program izin verilenden fazla bellek istedi.' }
  // abort ends with 0xC0000409 in the current C runtime of Windows and with 3 in the old one, where 3 can also come from the program itself
  if (r.signal === 6 || c === 0xc0000409 || (c === 3 && /terminate called|Assertion|unusual way/.test(r.stderr))) return { reason: 'Aborted', tr: 'Program kendini sonlandırdı. Yakalanmamış bir exception olabilir.' }
  if (r.signal) return { reason: 'Signal ' + r.signal, tr: 'Program beklenmedik biçimde sonlandı.' }
  if (r.code !== 0) return { reason: 'Exit code ' + (c > 0x7fffffff ? '0x' + c.toString(16).toUpperCase() : r.code), tr: 'main 0 dışında bir değer döndürdü. Başarılı bitiş için return 0; gerekir.' }
  return null
}
