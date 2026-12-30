import { spawn, type ChildProcess } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { constants, setPriority } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { CompilerInfo } from '@shared/types'

/** Runs clangd and passes JSON-RPC messages between it and the editor. */
export class LanguageServer {
  private proc: ChildProcess | null = null
  private buffer = Buffer.alloc(0)
  constructor(private dir: string, private send: (message: string | null) => void) {}

  /** Returns the document's address and compile command, or null when clangd is not available. */
  start(c: CompilerInfo): { uri: string; path: string; dir: string } | null {
    this.stop()
    if (!c.found || !c.clangd) return null
    mkdirSync(this.dir, { recursive: true })
    const p = (this.proc = spawn(c.clangd, ['--background-index=false', '--clang-tidy=false', '--header-insertion=never', '--limit-results=60', '--completion-parse=always', '--pch-storage=memory', '-j=2', '--log=error', `--query-driver=${c.path.replace(/\\/g, '/')}`],
      { cwd: this.dir, windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }))
    // completion may wait a little, the window and the terminal may not
    try { if (p.pid) setPriority(p.pid, constants.priority.PRIORITY_BELOW_NORMAL) } catch { /* not allowed here */ }
    this.buffer = Buffer.alloc(0)
    p.stdout!.on('data', (d: Buffer) => { if (p === this.proc) this.read(d) })
    p.stdin!.on('error', () => {})
    const gone = (): void => { if (p === this.proc) { this.proc = null; this.send(null) } }
    p.on('error', gone); p.on('exit', gone)
    const path = join(this.dir, 'main.cpp')
    return { uri: pathToFileURL(path).toString(), path, dir: this.dir }
  }
  private read(d: Buffer): void {
    this.buffer = Buffer.concat([this.buffer, d])
    for (;;) {
      const head = this.buffer.indexOf('\r\n\r\n')
      if (head < 0) return
      const size = Number(/Content-Length: (\d+)/i.exec(this.buffer.toString('latin1', 0, head))?.[1] ?? 0), end = head + 4 + size
      if (this.buffer.length < end) return
      this.send(this.buffer.toString('utf8', head + 4, end))
      this.buffer = this.buffer.subarray(end)
    }
  }
  write(json: string): void { this.proc?.stdin?.write(`Content-Length: ${Buffer.byteLength(json)}\r\n\r\n${json}`) }
  stop(): void { const p = this.proc; this.proc = null; p?.kill() }
}
