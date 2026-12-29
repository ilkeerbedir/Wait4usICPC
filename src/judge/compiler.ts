import { execFile, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { copyFile, cp, mkdir, readdir, readFile, rename, rm, stat, symlink, writeFile } from 'node:fs/promises'
import { constants, setPriority } from 'node:os'
import { delimiter, dirname, join } from 'node:path'
import { parseDiagnostics, relocate } from '@shared/diagnostics'
import { STANDARDS, type CompileResult, type CompilerInfo, type CppStd } from '@shared/types'

const WIN = process.platform === 'win32'
const EXE = WIN ? '.exe' : ''

export interface Paths { build: string; native: string; toolchain: string; toolchainLink: string }

export const findClangd = (toolchain: string): string => {
  const own = join(toolchain, 'clangd', 'bin', 'clangd' + EXE)
  if (existsSync(own)) return own
  for (const d of (process.env.PATH ?? process.env.Path ?? '').split(delimiter)) for (const n of ['clangd', 'clangd-18']) if (d && existsSync(join(d, n + EXE))) return join(d, n + EXE)
  return ''
}
export interface Built { result: CompileResult; exe: string; dir: string }

/** Environment for the compiler and the program. The user's own variables are not passed on. */
export function cleanEnv(compiler: string, extra: Record<string, string> = {}): NodeJS.ProcessEnv {
  const keep: NodeJS.ProcessEnv = {}
  for (const k of ['SystemRoot', 'SYSTEMROOT', 'windir', 'ComSpec', 'NUMBER_OF_PROCESSORS', 'WINEPREFIX', 'HOME']) if (process.env[k]) keep[k] = process.env[k]
  const sys = WIN ? [join(process.env.SystemRoot ?? 'C:\\Windows', 'System32')] : ['/usr/bin', '/bin']
  // TMP=. keeps temporary files in the working folder, away from user names with non-ASCII letters
  return { ...keep, PATH: [dirname(compiler), ...sys].join(delimiter), TMP: '.', TEMP: '.', TMPDIR: '.', LC_ALL: 'C', LANG: 'C', ...extra }
}

const versionOf = (path: string): Promise<string> => new Promise(res => {
  execFile(path, ['--version'], { timeout: 15000, windowsHide: true, env: cleanEnv(path) }, (e, out) => res(e ? '' : out.split('\n')[0].trim()))
})

const ascii = (p: string): boolean => /^[\x20-\x7e]*$/.test(p)

/** GCC can fail when its own path has letters outside the system code page, so such a path is replaced by an ASCII one: a junction, or a copy where junctions do not work. */
async function* bundledDirs(dir: string, link: string): AsyncGenerator<string> {
  if (!existsSync(dir)) return
  if (!WIN || ascii(dir)) { yield dir; return }
  try {
    await mkdir(dirname(link), { recursive: true })
    await rm(link, { force: true, recursive: false }).catch(() => {})
    await symlink(dir, link, 'junction')
    if (existsSync(join(link, 'mingw64'))) yield link
  } catch { /* the copy follows */ }
  const copy = link + '-copy', stamp = join(copy, 'stamp.txt')
  try {
    const want = await readFile(join(dir, 'NOTICE.txt'), 'utf8')
    if (await readFile(stamp, 'utf8').catch(() => '') !== want) {
      await rm(copy, { recursive: true, force: true })
      await cp(join(dir, 'mingw64'), join(copy, 'mingw64'), { recursive: true })
      await writeFile(stamp, want) // written last, so a half finished copy is never used
    }
    yield copy
  } catch { /* no space or no right to write, other compilers follow */ }
}

async function* candidates(custom: string, bundled: string, link: string): AsyncGenerator<string> {
  const seen = new Set<string>()
  const fresh = (list: string[]): string[] => list.filter(p => !seen.has(p) && existsSync(p) && seen.add(p))
  const both = (dir: string): string[] => ['g++' + EXE, 'clang++' + EXE].map(n => join(dir, n))
  if (custom) yield* fresh([custom])
  for await (const d of bundledDirs(bundled, link)) yield* fresh(both(join(d, 'mingw64', 'bin')))
  for (const d of (process.env.PATH ?? process.env.Path ?? '').split(delimiter)) if (d) yield* fresh(both(d))
  if (!WIN) return
  for (const d of ['C:\\msys64\\ucrt64\\bin', 'C:\\msys64\\mingw64\\bin', 'C:\\mingw64\\bin', 'C:\\MinGW\\bin', 'C:\\w64devkit\\bin', 'C:\\Program Files\\LLVM\\bin']) yield* fresh(both(d))
  const wg = join(process.env.LOCALAPPDATA ?? '', 'Microsoft', 'WinGet', 'Packages')
  for (const d of await readdir(wg).catch(() => [])) if (/winlibs/i.test(d)) yield* fresh(both(join(wg, d, 'mingw64', 'bin')))
}

const NONE: CompilerInfo = { found: false, path: '', name: '', version: '', std: [], sandbox: false, clangd: '' }

export class Compiler {
  info: CompilerInfo = NONE
  runner = ''
  private rt = ''
  private cache = new Map<string, Built>()
  /** Precompiled bits/stdc++.h, one for each set of flags. */
  private pch = new Map<string, 'busy' | 'ready' | 'failed'>()
  private seq = 0
  constructor(private paths: Paths) {}

  /** Everything the prepared helper files depend on. */
  private async stamp(custom: string, path: string): Promise<string> {
    const n = this.paths.native, s = await stat(path)
    return createHash('sha1').update(JSON.stringify([custom, this.paths.toolchain, path, s.size, s.mtimeMs, await readFile(join(n, 'rt.cpp'), 'utf8'), await readFile(join(n, 'runner.cpp'), 'utf8')])).digest('hex')
  }
  /** Uses the result of an earlier start if the compiler has not changed. */
  private async remembered(custom: string): Promise<boolean> {
    try {
      const m = JSON.parse(await readFile(join(this.paths.build, 'ready.json'), 'utf8')) as { stamp: string; info: CompilerInfo; runner: string }
      if (m.stamp !== await this.stamp(custom, m.info.path) || !existsSync(join(this.paths.build, 'tools', 'rt.o')) || (m.info.sandbox && !existsSync(m.runner))) return false
      for (const d of await readdir(this.paths.build)) if (d.startsWith('job-')) await rm(join(this.paths.build, d), { recursive: true, force: true }).catch(() => {})
      this.info = m.info; this.runner = m.runner; this.rt = '../tools/rt.o'
      return true
    } catch { return false }
  }
  forget(): void { rm(join(this.paths.build, 'ready.json'), { force: true }).catch(() => {}) }

  async detect(custom: string, again = false): Promise<CompilerInfo> {
    this.cache.clear(); this.pch.clear(); this.runner = ''; this.rt = ''; this.info = NONE
    if (!again && await this.remembered(custom)) return this.info
    await rm(this.paths.build, { recursive: true, force: true }).catch(() => {})
    await mkdir(join(this.paths.build, 'tools'), { recursive: true })
    let error: string | undefined
    for await (const path of candidates(custom, this.paths.toolchain, this.paths.toolchainLink)) {
      const v = await versionOf(path)
      if (!v) continue
      const clang = /clang/i.test(v), version = /(\d+\.\d+\.\d+)/.exec(v.replace(/\([^)]*\)/g, ''))?.[1] ?? /(\d+\.\d+)/.exec(v)?.[1] ?? '?'
      this.info = { ...NONE, found: true, path, name: clang ? 'clang++' : 'g++', version, clangd: findClangd(this.paths.toolchain) }
      const failed = await this.prepare()
      if (failed === null) {
        await writeFile(join(this.paths.build, 'ready.json'), JSON.stringify({ stamp: await this.stamp(custom, path), info: this.info, runner: this.runner })).catch(() => {})
        return this.info
      }
      error ??= failed
    }
    return (this.info = { ...NONE, error })
  }

  /** Builds the helper objects and links a small program, which proves that the compiler really works. */
  private async prepare(): Promise<string | null> {
    const dir = join(this.paths.build, 'tools'), n = this.paths.native
    await copyFile(join(n, 'rt.cpp'), join(dir, 'rt.cpp'))
    await writeFile(join(dir, 'empty.cpp'), 'int main(){}\n')
    const rt = await this.exec(['-O1', '-c', 'rt.cpp', '-o', 'rt.o'], dir)
    if (rt.code !== 0) return rt.text || 'Derleyici çalıştırılamadı.'
    const link = await this.exec(['empty.cpp', 'rt.o', '-o', 'empty' + EXE], dir)
    if (link.code !== 0) return link.text || 'Derleyici program oluşturamadı.'
    this.rt = '../tools/rt.o'
    const ready = join(this.paths.toolchain, 'runner.exe')
    if (WIN && existsSync(ready)) this.runner = ready
    else {
      await copyFile(join(n, 'runner.cpp'), join(dir, 'runner.cpp'))
      const run = await this.exec(['-O2', 'runner.cpp', '-o', 'runner' + EXE, ...(WIN ? ['-static', '-ladvapi32'] : [])], dir)
      if (run.code === 0) this.runner = join(dir, 'runner' + EXE)
    }
    this.info.sandbox = !!this.runner
    const ok = await Promise.all(STANDARDS.map(s => this.exec(['-std=' + s, '-fsyntax-only', 'empty.cpp'], dir).then(r => r.code === 0)))
    this.info.std = STANDARDS.filter((_, i) => ok[i])
    return null
  }

  private pchDir(o: { std: CppStd; fast: boolean }): string { return `pch/${o.std}-${o.fast ? 'O2' : 'O0'}` }
  /** Reading bits/stdc++.h is most of the work in a compilation, so after its first use a precompiled copy is made in the background. */
  private async precompile(o: { std: CppStd; fast: boolean }, flags: string[]): Promise<void> {
    const name = this.pchDir(o)
    if (this.info.name !== 'g++' || this.pch.has(name)) return
    this.pch.set(name, 'busy')
    const dir = join(this.paths.build, name, 'bits'), file = join(dir, 'stdc++.h.gch')
    if (existsSync(file)) { this.pch.set(name, 'ready'); return }
    try {
      await mkdir(dir, { recursive: true })
      await writeFile(join(dir, 'all.h'), '#include <bits/stdc++.h>\n')
      const r = await this.exec([...flags, '-w', '-x', 'c++-header', 'all.h', '-o', 'part.gch'], dir, 180000, true)
      if (r.code !== 0) throw new Error(r.text)
      await rename(join(dir, 'part.gch'), file) // a half written file is never used
      this.pch.set(name, 'ready')
    } catch { this.pch.set(name, 'failed'); rm(dir, { recursive: true, force: true }).catch(() => {}) }
  }

  private exec(args: string[], cwd: string, timeout = 60000, quiet = false): Promise<{ code: number | null; text: string }> {
    return new Promise(res => {
      const p = spawn(this.info.path, args, { cwd, env: cleanEnv(this.info.path), windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
      if (quiet && p.pid) try { setPriority(p.pid, constants.priority.PRIORITY_LOW) } catch { /* not allowed here */ }
      let text = ''
      const add = (d: Buffer): void => { if (text.length < 400000) text += d.toString('utf8') }
      p.stdout.on('data', add); p.stderr.on('data', add)
      const t = setTimeout(() => { p.kill('SIGKILL'); text += '\nDerleme çok uzun sürdü ve durduruldu.' }, timeout)
      p.on('error', e => { clearTimeout(t); res({ code: -1, text: e.message }) })
      p.on('close', code => { clearTimeout(t); res({ code, text }) })
    })
  }

  async compile(code: string, o: { std: CppStd; warnings: boolean; fast: boolean; harness?: string }): Promise<Built> {
    const key = createHash('sha1').update(JSON.stringify([code, o])).digest('hex')
    const hit = this.cache.get(key)
    if (hit && existsSync(hit.exe)) return hit
    const dir = join(this.paths.build, 'job-' + ++this.seq)
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'main.cpp'), code.endsWith('\n') ? code : code + '\n')
    if (o.harness) await writeFile(join(dir, 'harness.cpp'), '#include "main.cpp"\n' + o.harness)
    const flags = ['-std=' + o.std, ...(o.fast ? ['-O2', '-fno-finite-loops'] : ['-O0'])], bits = /^[ \t]*#[ \t]*include[ \t]*<bits\/stdc\+\+\.h>/m.test(code)
    const args = [...flags, ...(o.warnings ? ['-Wall', '-Wextra'] : ['-w']),
      '-fdiagnostics-color=never', o.harness ? 'harness.cpp' : 'main.cpp', this.rt, '-o', 'program' + EXE,
      // std::print lives in a separate library in MinGW builds of GCC
      ...(WIN && o.std === 'c++23' && this.info.name === 'g++' ? ['-lstdc++exp'] : [])]
    const name = this.pchDir(o), quick = bits && this.pch.get(name) === 'ready'
    const t0 = performance.now()
    let r = await this.exec(quick ? ['-I../' + name, ...args] : args, dir)
    if (quick && r.code !== 0 && /pch|precompiled|\.gch/i.test(r.text)) { this.pch.set(name, 'failed'); r = await this.exec(args, dir) } // some systems cannot map the file
    else if (bits) void this.precompile(o, flags)
    if (r.code === -1) this.forget() // the compiler did not even start, so look for it again next time
    const ms = Math.round(performance.now() - t0)
    const diagnostics = relocate(parseDiagnostics(r.text), code)
    if (r.code !== 0 && !diagnostics.some(d => d.severity === 'error')) diagnostics.unshift({ line: 1, column: 1, severity: 'error', message: r.text.split('\n').find(Boolean)?.slice(0, 300) ?? 'Derleme başarısız', tr: null })
    const b: Built = { result: { ok: r.code === 0, ms, diagnostics, raw: r.text.slice(0, 20000) }, exe: join(dir, 'program' + EXE), dir }
    if (b.result.ok) {
      this.cache.set(key, b)
      if (this.cache.size > 12) { const [k, old] = this.cache.entries().next().value!; this.cache.delete(k); rm(old.dir, { recursive: true, force: true }).catch(() => {}) }
    } else rm(dir, { recursive: true, force: true }).catch(() => {})
    return b
  }
}
