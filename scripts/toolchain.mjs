// Builds toolchain/: a trimmed copy of WinLibs GCC plus clangd, so the app needs no separate compiler setup.
// Usage: npm run toolchain   (Windows). On other systems set EXEC_PREFIX, for example "wine64", to run the .exe files.
import { execFileSync, execSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, cpSync, createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), out = join(root, 'toolchain'), cache = join(root, '.cache')
const GCC = '16.2.0', T = 'x86_64-w64-mingw32'
const FILES = [
  { name: 'winlibs.zip', sha256: '3c69305081e4a647144339a936244fcf7d3d9e558319e1ad7be2cd2886d4b6a1', url: 'https://github.com/brechtsanders/winlibs_mingw/releases/download/16.2.0posix-23.1.3-14.0.0-ucrt-r3/winlibs-x86_64-posix-seh-gcc-16.2.0-mingw-w64ucrt-14.0.0-r3.zip' },
  { name: 'clangd.zip', sha256: '88f3a1b28cba6a714e97cf74ae749eb2f965bfd24e69fa17e8f0b6dba67cfee6', url: 'https://files.pythonhosted.org/packages/6e/1a/2a3ad71897b255238022305168e472c2187850dd61163efc1620cbd936e4/clangd-22.1.1-py2.py3-none-win_amd64.whl' }
]
const sha = file => new Promise((ok, no) => { const h = createHash('sha256'); createReadStream(file).on('data', d => h.update(d)).on('end', () => ok(h.digest('hex'))).on('error', no) })

mkdirSync(cache, { recursive: true })
for (const f of FILES) {
  const path = join(cache, f.name)
  if (!existsSync(path) || (await sha(path)) !== f.sha256) {
    console.log('Downloading', f.name)
    execFileSync('curl', ['-L', '--fail', '--retry', '3', '-o', path, f.url], { stdio: 'inherit' })
    if ((await sha(path)) !== f.sha256) { rmSync(path); throw new Error(f.name + ': checksum mismatch') }
  }
  const dir = join(cache, f.name.replace('.zip', ''))
  if (!existsSync(dir)) {
    console.log('Extracting', f.name)
    mkdirSync(dir)
    if (process.platform === 'win32') execFileSync(join(process.env.SystemRoot, 'System32', 'tar.exe'), ['-xf', path, '-C', dir], { stdio: 'inherit' })
    else execFileSync('unzip', ['-q', path, '-d', dir], { stdio: 'inherit' })
  }
}

rmSync(out, { recursive: true, force: true })
const src = join(cache, 'winlibs', 'mingw64'), dst = join(out, 'mingw64')
const copy = (dir, files, to = dir) => { mkdirSync(join(dst, to), { recursive: true }); for (const f of files) copyFileSync(join(src, dir, f), join(dst, to, f)) }
const DLL = ['libgcc_s_seh-1.dll', 'libwinpthread-1.dll', 'libiconv-2.dll', 'libintl-8.dll', 'libzstd.dll', 'zlib1.dll']
const has = (dir, l) => l.filter(f => existsSync(join(src, dir, f)))

copy('bin', ['g++.exe', 'libstdc++-6.dll', ...has('bin', DLL)])
copy(`${T}/bin`, ['as.exe', 'ld.exe', ...has(`${T}/bin`, DLL)])
const exec = `libexec/gcc/${T}/${GCC}`
copy(exec, ['cc1plus.exe', 'collect2.exe', 'liblto_plugin.dll', ...readdirSync(join(src, exec)).filter(f => f.endsWith('.dll') && f !== 'liblto_plugin.dll')])
const gcc = `lib/gcc/${T}/${GCC}`
copy(gcc, readdirSync(join(src, gcc)).filter(f => /^(crt.*\.o|libgcc.*\.a)$/.test(f)))
for (const d of ['include', 'include-fixed']) cpSync(join(src, gcc, d), join(dst, gcc, d), { recursive: true })
cpSync(join(src, 'include', 'c++'), join(dst, 'include', 'c++'), { recursive: true })
copy('lib', has('lib', ['libstdc++.a', 'libstdc++.dll.a', 'libstdc++exp.a', 'libsupc++.a', 'libgcc_s.a', 'libatomic.a', 'libatomic.dll.a', 'libatomic_asneeded.a', 'libquadmath.a']))
const sys = `${T}/lib`
copy(sys, readdirSync(join(src, sys)).filter(f => /\.o$/.test(f) || /^lib(mingw32|mingwex|moldname|msvcrt|ucrt|ucrtbase|ucrtapp|m|pthread|winpthread|kernel32|user32|gdi32|advapi32|shell32|ws2_32|ntdll|synchronization|bcrypt|ole32|gcc_s|gcc|stdc\+\+)(\.dll)?\.a$/.test(f)))
for (const h of readFileSync(join(root, 'scripts', 'toolchain-headers.txt'), 'utf8').split('\n').filter(Boolean)) {
  const to = join(dst, T, 'include', h)
  mkdirSync(dirname(to), { recursive: true }); copyFileSync(join(src, T, 'include', h), to)
}

const wheel = join(cache, 'clangd', 'clangd', 'data')
cpSync(join(wheel, 'bin'), join(out, 'clangd', 'bin'), { recursive: true })
cpSync(join(wheel, 'lib'), join(out, 'clangd', 'lib'), { recursive: true })
copyFileSync(join(cache, 'clangd', 'clangd-22.1.1.dist-info', 'licenses', 'LICENSE.md'), join(out, 'clangd', 'LICENSE.md'))
writeFileSync(join(out, 'NOTICE.txt'), `This folder contains unmodified files from:

GCC ${GCC}, binutils and MinGW-w64 as built by WinLibs. GCC and binutils are licensed under GPLv3 or later,
the GCC runtime libraries under GPLv3 with the GCC Runtime Library Exception. Unused parts were left out.
  Binaries and build information: ${FILES[0].url}
  Sources: https://gcc.gnu.org, https://www.gnu.org/software/binutils, https://www.mingw-w64.org
  License text: https://www.gnu.org/licenses/gpl-3.0.html

clangd 22.1.1 (LLVM project), Apache License 2.0 with LLVM exceptions, see clangd/LICENSE.md.
  ${FILES[1].url}
`)

// The resource limiter is compiled here once, so the first start of the app is fast.
const gxx = join(dst, 'bin', 'g++.exe'), args = ['-O2', '-static', 'native/runner.cpp', '-o', 'toolchain/runner.exe', '-ladvapi32']
const prefix = process.env.EXEC_PREFIX
if (prefix) execSync(`${prefix} toolchain/mingw64/bin/g++.exe ${args.join(' ')}`, { cwd: root, stdio: 'inherit' })
else execFileSync(gxx, args, { cwd: root, stdio: 'inherit' })
console.log('toolchain/ is ready')
