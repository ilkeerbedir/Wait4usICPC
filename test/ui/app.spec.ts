import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { _electron, expect, test, type ElectronApplication, type Page } from '@playwright/test'

let app: ElectronApplication, w: Page
const data = mkdtempSync(join(tmpdir(), 'w4u-ui-')), errors: string[] = []
const SHOTS = process.env.SHOTS
const packs = ['cpp-temelleri', 'stl', 'algoritmalar', 'yarisma'].flatMap(f => JSON.parse(readFileSync(`packs/${f}.json`, 'utf8')).topics) as { id: string; questions: { id: string; title: string; solution: string; extra?: boolean }[] }[]
const pack = packs.flatMap(t => t.questions), path = (id: string) => packs.find(t => t.id === id)!.questions.filter(q => !q.extra), loops = path('donguler')
const solution = (id: string): string => pack.find(q => q.id === id)!.solution

async function launch(): Promise<void> {
  const env = { ...process.env, W4U_DATA: data } as Record<string, string>
  delete env.NODE_OPTIONS
  app = await _electron.launch({ args: [resolve('.'), '--no-sandbox', ...(SHOTS ? ['--force-device-scale-factor=1.35'] : [])], env })
  w = await app.firstWindow()
  w.on('pageerror', e => errors.push(e.message))
  w.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await size(1175, 735)
  await expect(w.locator('.resume')).toBeVisible()
  await expect(w.locator('.status')).not.toContainText('hazırlanıyor', { timeout: 60_000 })
}
const size = (x: number, y: number): Promise<void> => app.evaluate(({ BrowserWindow }, [x, y]) => { const b = BrowserWindow.getAllWindows()[0]; b.unmaximize(); b.setMinimumSize(640, 400); b.setContentSize(x, y) }, [x, y])
const shot = async (n: string): Promise<void> => { if (SHOTS) { await w.mouse.move(5, 5); await w.waitForTimeout(300); await w.screenshot({ path: join(SHOTS, n + '.png') }) } }
const term = (): ReturnType<Page['locator']> => w.locator('.xterm-rows')
const code = (): ReturnType<Page['locator']> => w.locator('.monaco .view-lines')
const paste = async (text: string): Promise<void> => {
  await code().click(); await w.keyboard.press('Control+A')
  await app.evaluate(({ clipboard }, t) => clipboard.writeText(t), text)
  await w.keyboard.press('Control+V'); await w.keyboard.press('Control+Home')
}
const page = async (name: string): Promise<void> => { if (await w.locator('.work').isVisible()) await w.locator('.brand').click(); await w.locator('.side').getByRole('button', { name }).click() }
const topic = async (t: string): Promise<void> => { await page('Müfredat'); await w.locator('tr', { hasText: t }).getByRole('button', { name: /Başla|Devam et|Ek alıştırma|Tekrar aç/ }).click(); await expect(code()).toBeVisible() }
const pick = async (t: string): Promise<void> => { await w.getByRole('button', { name: 'Soru listesi' }).click(); await w.locator('.top .pick button', { hasText: t }).click() }

test.describe.configure({ mode: 'serial' })
test.beforeAll(launch)
test.afterAll(async () => { await app.close() })

test('question screen carries the parts of the reference', async () => {
  await shot('home-empty')
  expect(await w.title()).toBe('Wait4usICPC')
  await topic('Döngüler'); await expect(w.locator('.meta')).toHaveText(`01 / ${loops.length}•Kolay`)
  await pick('Çift sayıların toplamı')
  await expect(w.locator('.task h1')).toHaveText('Çift sayıların toplamı')
  await expect(w.locator('.status')).toHaveText('Satır 10, Sütun 5Boşluklar: 4UTF-8C++17')
  await expect(w.locator('.top')).toContainText('C++ Temelleri/Döngüler')
  await expect(term()).toContainText('C++17 hazır.')
  await expect(term()).toContainText('❯  ~/Wait4usICPC')
  await expect(w.locator('.bottom [role=tab]')).toHaveText(['Terminal', 'Girdi'])
  await w.waitForTimeout(500); await shot('main')
})

test('wrong answer explains without giving the solution', async () => {
  await paste(solution('dongu-cift-toplam').replace('i <= n', 'i < n'))
  await w.getByRole('button', { name: 'Kontrol et' }).click()
  await expect(term()).toContainText('Passed 3/6 tests', { timeout: 30_000 })
  await expect(term()).toContainText('n çift olduğunda')
  await shot('wrong-answer')
  await w.getByRole('tab', { name: 'Test sonuçları' }).click()
  await expect(w.locator('.test').first()).toContainText('Beklenen')
  await expect(w.locator('.test', { hasText: 'gizli' }).first()).not.toContainText('Beklenen')
  await shot('tests')
  await expect(w.locator('.task')).not.toContainText('Referans çözüm')
})

test('compilation error marks the line and is explained in Turkish', async () => {
  await paste(solution('dongu-cift-toplam').replace('int toplam = 0;', 'int toplam = 0'))
  await w.keyboard.press('Control+Shift+Enter')
  await expect(w.locator('.diag').first()).toContainText('; eksik', { timeout: 30_000 })
  await expect(w.locator('.diag').first()).toContainText('7. satır')
  await expect(w.locator('.monaco .squiggly-error').first()).toBeVisible()
  await shot('compile-error')
  await w.locator('.diag').first().click()
  await expect(w.locator('.status')).toContainText('Satır 7')
})

test('clangd: live errors and member completion', async () => {
  await paste('#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v;\n    \n    sayac = 3;\n}\n')
  await expect(w.locator('.monaco .squiggly-error').first()).toBeVisible({ timeout: 30_000 })
  await w.keyboard.press('Control+Home'); for (let i = 0; i < 4; i++) await w.keyboard.press('ArrowDown'); await w.keyboard.press('End')
  await w.keyboard.type('v.push', { delay: 60 })
  await expect(w.locator('.suggest-widget .monaco-list-row').first()).toContainText('push_back', { timeout: 20_000 })
  await shot('completion')
  await w.keyboard.press('Escape')
})

test('interactive run, stderr, exit code', async () => {
  await paste('#include <iostream>\nint main() {\n    int n;\n    std::cout << "n: ";\n    std::cin >> n;\n    std::cout << n * 2 << "\\n";\n    std::cerr << "uyari\\n";\n    return 3;\n}\n')
  await w.keyboard.press('Control+Enter')
  await expect(term()).toContainText('n: ', { timeout: 20_000 })
  await w.keyboard.type('21'); await w.keyboard.press('Enter')
  await expect(term()).toContainText('Çıkış kodu: 3', { timeout: 20_000 })
  await expect(term()).toContainText('42'); await expect(term()).toContainText('uyari')
  await shot('run')
})

test('prepared input and stopping an endless loop with Shift+F5', async () => {
  await paste(solution('dongu-cift-toplam'))
  await w.getByRole('tab', { name: 'Girdi' }).click()
  await w.getByLabel('Program girdisi').fill('7')
  await w.getByRole('button', { name: 'Çalıştır' }).click()
  await expect(term()).toContainText('12', { timeout: 20_000 })
  await w.getByRole('tab', { name: 'Girdi' }).click(); await w.locator('.input input').uncheck()
  await paste('int main() { while (true) { } }')
  await w.keyboard.press('Control+Enter')
  await expect(w.getByRole('button', { name: 'Durdur' })).toBeVisible(); await w.waitForTimeout(1500)
  await w.keyboard.press('Shift+F5')
  await expect(term()).toContainText('durduruldu', { timeout: 10_000 })
})

test('accepted: progress, explanation and reference solution', async () => {
  await paste(solution('dongu-cift-toplam'))
  await w.getByRole('button', { name: 'Kontrol et' }).click()
  await expect(term()).toContainText('Accepted', { timeout: 30_000 })
  await expect(term()).toContainText('Passed 6/6 tests'); await expect(term()).toContainText('Memory:')
  await expect(w.locator('.count')).toHaveText(`1 / ${loops.length}`)
  await w.getByRole('button', { name: 'Referans çözüm' }).click()
  await expect(w.locator('.task pre.block')).toContainText('toplam += i;')
  await shot('accepted')
})

test('the lesson part of a question opens next to the code', async () => {
  const fold = w.locator('.task .read')
  await expect(fold).toContainText('Anlatım'); await fold.getByRole('button').first().click()
  await expect(fold.locator('pre').first()).toBeVisible(); await expect(code()).toBeVisible(); await shot('question-lesson')
  await fold.getByRole('button', { name: 'Konu anlatımlarında aç' }).click(); await expect(w.locator('.lesson nav .part[aria-current]')).toBeVisible()
  await w.getByRole('button', { name: /^Soruya dön/ }).click(); await expect(w.locator('.task h1')).toContainText('Çift sayıların toplamı')
})

test('shortcuts', async () => {
  await w.getByRole('button', { name: 'Sıfırla' }).click(); await expect(code()).toContainText('Kodunu buraya yaz')
  await w.keyboard.press('Control+Z'); await expect(code()).not.toContainText('Kodunu buraya yaz')
  await w.keyboard.press('Control+Y'); await expect(code()).toContainText('Kodunu buraya yaz')
  await paste('int main(){int a=1;return a;}'); await w.keyboard.press('Shift+Alt+F'); await expect(w.locator('.monaco .view-line').nth(1)).toContainText('int a = 1;')
  await w.keyboard.press('Control+/'); await expect(w.locator('.monaco .view-line').first()).toContainText('// int main')
  await w.keyboard.press('Control+/')
  await w.keyboard.press('Control+F'); await expect(w.locator('.find-widget')).toBeVisible(); await w.keyboard.press('Escape')
  await w.keyboard.press('Control+B'); await expect(w.locator('.task-panel')).toBeHidden(); await w.keyboard.press('Control+B'); await expect(w.locator('.task-panel h1')).toBeVisible()
  await w.keyboard.press('Control+J'); await expect(w.locator('.bottom .tabs')).toBeHidden(); await w.getByRole('button', { name: 'Terminali göster' }).click(); await expect(w.locator('.bottom .tabs')).toBeVisible()
  const line = async (): Promise<number> => (await w.locator('.monaco .view-line').first().boundingBox())?.height ?? 0
  await expect.poll(line).toBeGreaterThan(0)
  const h = await line(); await w.keyboard.press('Control++'); await expect.poll(line).toBeGreaterThan(h); await w.keyboard.press('Control+-'); await expect.poll(line).toBe(h)
  await w.keyboard.press('Alt+ArrowRight'); await expect(w.locator('.task h1')).toHaveText(loops[loops.findIndex(q => q.id === 'dongu-cift-toplam') + 1].title)
  await w.keyboard.press('Alt+ArrowLeft'); await expect(w.locator('.task h1')).toContainText('Çift sayıların toplamı')
  await w.keyboard.press('Control+,'); await expect(w.locator('.page h1')).toHaveText('Ayarlar')
  await page('Müfredat'); await shot('curriculum'); await topic('Döngüler')
})

test('answer questions keep the code locked until the answer is right', async () => {
  await pick('Gövde kaç kez')
  await expect(w.getByRole('button', { name: 'Çalıştır' })).toBeDisabled()
  await w.getByRole('radio').nth(0).click(); await w.getByRole('button', { name: 'Kontrol et' }).click()
  await expect(w.locator('.verdict')).toContainText('Yanlış')
  await w.getByRole('button', { name: /^İpucu/ }).click(); await expect(w.locator('.hint li')).toHaveCount(1)
  await shot('multiple-choice')
  await w.getByRole('button', { name: /Sonraki ipucu/ }).click(); await expect(w.locator('.hint li')).toHaveCount(2)
  await w.getByRole('radio').nth(1).click(); await w.getByRole('button', { name: 'Kontrol et' }).click()
  await expect(w.locator('.verdict')).toContainText('Doğru'); await expect(w.getByRole('button', { name: 'Çalıştır' })).toBeEnabled()
  await pick('Döngü içinde döngü')
  await w.getByLabel('Tahminin').fill('123\n23\n3'); await w.keyboard.press('Control+Shift+Enter')
  await expect(w.locator('.verdict')).toContainText('Doğru')
})

test('terminal commands', async () => {
  await w.locator('.term').click()
  for (const c of ['clear', 'help']) { await w.keyboard.type(c); await w.keyboard.press('Enter') }
  await expect(term()).toContainText('terminali temizler')
  await w.keyboard.type('next'); await w.keyboard.press('Enter')
  await expect(w.locator('.task h1')).toHaveText(loops[loops.findIndex(q => q.id === 'dongu-ucgen') + 1].title)
  await pick('Rakamların toplamı')
})

test('notes, bookmarks and workspaces', async () => {
  await w.getByRole('button', { name: 'Yer imi ekle' }).click()
  await w.getByRole('tab', { name: 'Notlarım' }).click()
  await w.getByLabel('Notların').fill('Son rakam: n % 10'); await w.waitForTimeout(700)
  await paste('// ana alan\nint main() {}\n'); await w.waitForTimeout(800)
  await page('Kaydedilen sorular'); await expect(w.locator('.rows')).toContainText('Rakamların toplamı')
  await page('Notlarım'); await w.getByLabel('Notlarda ara').fill('rakam'); await expect(w.locator('.note-item')).toContainText('n % 10')
  await page('Yanlış yapılan'); await expect(w.locator('.rows')).toContainText('Gövde kaç kez'); await shot('wrong-list')
  await page('Ayarlar')
  await w.getByLabel('Yeni alan adı').fill('deneme'); await w.keyboard.press('Enter'); await expect(w.getByRole('radio', { name: 'deneme' })).toBeChecked()
  await page('Kaydedilen sorular'); await w.locator('.row').click(); await expect(code()).toContainText('Kodunu buraya yaz')
  await page('Ayarlar'); await w.getByRole('radio', { name: 'main' }).click()
  await page('Kaydedilen sorular'); await w.locator('.row').click(); await expect(code()).toContainText('ana alan')
})

test('panel sizes: drag and maximize', async () => {
  const s = w.locator('.split-x'), a = (await s.boundingBox())!
  await w.mouse.move(a.x, a.y + 200); await w.mouse.down(); await w.mouse.move(a.x + 60, a.y + 200, { steps: 5 }); await w.mouse.up()
  expect(Math.round((await s.boundingBox())!.x - a.x)).toBeGreaterThan(50)
  await w.locator('.bottom').hover(); await w.getByRole('button', { name: 'Büyüt' }).click(); await expect(w.locator('.edit .tabs')).toBeHidden()
  await w.getByRole('button', { name: 'Küçült' }).click()
})

test('packs: a broken one is explained, the template brings all types', async () => {
  const bad = join(data, 'bad.json'); writeFileSync(bad, '{"id":"x"}')
  await page('Ayarlar')
  await answerDialog(bad); await w.locator('.set', { hasText: 'JSON paketi ekle' }).getByRole('button').click()
  await expect(w.locator('.notice')).toContainText('Paket eklenemedi')
  await answerDialog(resolve('docs/ornek-paket.json')); await w.locator('.set', { hasText: 'JSON paketi ekle' }).getByRole('button').click()
  await expect(w.locator('.page')).toContainText('Örnek Paket')
  await topic('Yarışma Programlama'); await expect(w.locator('.meta')).toContainText(`/ ${path('yarisma').length + 12}`)
  await pick('Örnek: doğru yanlış'); await w.getByRole('radio', { name: 'Doğru' }).click(); await w.keyboard.press('Control+Shift+Enter'); await expect(w.locator('.verdict')).toContainText('Doğru')
  await pick('Örnek: fonksiyon yaz'); await paste('int kare(int x) { return x * x; }'); await w.keyboard.press('Control+Shift+Enter'); await expect(term()).toContainText('Passed 2/2 tests', { timeout: 30_000 })
  await pick('Örnek: süreli yarışma'); await w.getByRole('button', { name: 'Süreyi başlat' }).click(); await expect(w.locator('.clock')).toContainText('4:5', { timeout: 15_000 })
  await page('Ayarlar'); await w.getByRole('button', { name: 'Kaldır' }).click(); await expect(w.locator('.page')).not.toContainText('Örnek Paket')
})
const answerDialog = (f: string): Promise<void> => app.evaluate(({ dialog }, f) => { dialog.showOpenDialog = (async () => ({ canceled: false, filePaths: [f] })) as never; dialog.showSaveDialog = (async () => ({ canceled: false, filePath: f })) as never }, f)

test('contest: empty code, no hints, ICPC score, history', async () => {
  await size(1280, 900)
  await page('Yarışma modu'); await w.getByRole('radio', { name: 'Hepsi' }).click(); await shot('contest-setup')
  await w.getByRole('button', { name: 'Yarışmayı başlat' }).click()
  await expect(w.locator('.top')).toContainText('Yarışma'); await expect(w.locator('.count')).toHaveText('0 / 3'); await expect(w.locator('.top .left')).toContainText(/59:|1:00:/)
  await expect(w.locator('.hint')).toHaveCount(0); await expect(w.locator('.task')).not.toContainText('Neden?')
  await expect(code()).toContainText('Kodunu buraya yaz')
  const title = (await w.locator('.task h1').innerText()).trim(), q = pack.find(x => x.title === title)!
  await w.getByRole('button', { name: 'Kontrol et' }).click(); await expect(term()).toContainText('Wrong Answer', { timeout: 30_000 })
  await expect(w.getByRole('button', { name: 'Kontrol et' })).toBeEnabled()
  await paste(q.solution); await w.getByRole('button', { name: 'Kontrol et' }).click(); await expect(w.locator('.count')).toHaveText('1 / 3', { timeout: 30_000 })
  await w.locator('.top .left').click(); await expect(w.locator('.figures')).toContainText('1/ 3'); await expect(w.locator('.figures')).toContainText('20dk'); await shot('contest-running')
  await w.getByRole('button', { name: 'Yarışmayı bitir' }).click(); await w.getByRole('button', { name: 'Evet, bitir' }).click()
  await expect(w.locator('.page')).toContainText('1/3 çözüldü')
})

test('extra practice stays apart from the path', async () => {
  const loop = packs.find(t => t.id === 'donguler')!.questions, extra = loop.filter(q => q.extra)
  await page('Müfredat'); await expect(w.locator('tr', { hasText: 'Döngüler' })).toContainText(new RegExp(`ek \\d+/${extra.length}`))
  await topic('Döngüler'); await w.getByRole('button', { name: 'Soru listesi' }).click()
  await expect(w.locator('.top .pick .part')).toHaveText('Ek alıştırma'); await expect(w.locator('.top .pick button')).toHaveCount(loop.length)
  await w.locator('.top .pick .part').scrollIntoViewIfNeeded(); await shot('extra-list')
  await w.locator('.top .pick button', { hasText: extra[0].title }).click(); await expect(w.locator('.meta')).toContainText(`01 / ${extra.length}`)
  await w.getByRole('button', { name: 'Önceki' }).click(); await expect(w.locator('.task h1')).toContainText(loops.at(-1)!.title)
  await w.getByRole('button', { name: 'Sonraki' }).click(); await expect(w.locator('.task h1')).toHaveText(path('fonksiyonlar')[0].title)
  await topic('Döngüler'); await w.getByRole('button', { name: 'Soru listesi' }).click(); await w.locator('.top .pick button', { hasText: extra.at(-1)!.title }).click()
  await w.getByRole('button', { name: 'Sonraki' }).click(); await expect(w.locator('.task h1')).toHaveText(path('fonksiyonlar')[0].title)
  await topic('Döngüler'); await pick('Rakamların toplamı')
})

test('lessons and statistics', async () => {
  await page('Konu anlatımları'); await w.locator('.lesson nav').getByRole('button', { name: 'Döngüler' }).click()
  await expect(w.locator('article')).toContainText('off-by-one'); await expect(w.locator('article pre span').first()).toBeVisible(); await shot('lesson')
  await w.locator('.lesson nav').getByRole('button', { name: 'for ile saymak' }).click()
  await expect(w.locator('article h1')).toHaveText('for ile saymak'); await expect(w.locator('article .io').first()).toContainText('1 4 9 16'); await shot('lesson-part')
  await w.locator('article').getByRole('button', { name: 'Döngüyle okumak' }).or(w.locator('article .next button')).first().click(); await expect(w.locator('article h1')).toHaveText('while ve do while')
  await w.locator('.lesson nav').getByRole('button', { name: 'Döngüler' }).click()
  await app.evaluate(({ shell }) => { shell.openExternal = (async (u: string) => { (globalThis as Record<string, unknown>).opened = u }) as never })
  await w.locator('article .targets').getByRole('button', { name: '231A Team' }).click()
  expect(await app.evaluate(() => (globalThis as Record<string, unknown>).opened)).toBe('https://codeforces.com/problemset/problem/231/A')
  await w.evaluate(() => (window as never as { api: { openTarget(u: string): Promise<void> } }).api.openTarget('https://example.com/'))
  expect(await app.evaluate(() => (globalThis as Record<string, unknown>).opened)).toContain('codeforces.com'); await w.locator('article .targets').scrollIntoViewIfNeeded(); await shot('targets')
  await page('İstatistikler'); await expect(w.locator('.figures').first()).toContainText(`/ ${pack.length}`); await expect(w.locator('.cal .grid i')).not.toHaveCount(0); await shot('stats')
  await w.locator('.brand').click(); await shot('home')
})

test('export, then import into the same app', async () => {
  const file = join(data, 'export.json')
  await answerDialog(file); await page('Ayarlar'); await shot('settings')
  await w.locator('.set', { hasText: 'Dışa aktar' }).getByRole('button').click(); await expect(w.locator('.notice')).toContainText('Yedek kaydedildi')
  await page('Kaydedilen sorular'); await w.locator('.row').click(); await paste('// sonradan yazıldı\n'); await w.waitForTimeout(800)
  await page('Ayarlar'); await w.locator('.set', { hasText: 'İçe aktar' }).getByRole('button').click(); await w.getByRole('button', { name: 'Evet, dosya seç' }).click(); await expect(w.locator('.notice')).toContainText('Veriler yüklendi')
  await page('Kaydedilen sorular'); await w.locator('.row').click(); await expect(code()).toContainText('ana alan')
})

test('fits common screen sizes without overflow', async () => {
  for (const [x, y] of [[1366, 728], [1536, 824], [1920, 1040], [2560, 1400], [1093, 582]]) {
    await size(x, y); await w.waitForTimeout(400)
    const o = await w.evaluate(() => [...document.querySelectorAll('.top, .status, .task-panel, .edit .tabs, .bottom .tabs')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.className))
    expect(o, `${x}x${y}`).toEqual([]); expect(await w.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await shot(`size-${x}`)
  }
  await size(1175, 735)
})

test('everything is still there after a restart', async () => {
  await app.close(); await launch()
  await expect(w.locator('.resume')).toContainText('Rakamların toplamı')
  await w.getByRole('button', { name: 'Çalışmaya devam et' }).click()
  await expect(code()).toContainText('ana alan'); await expect(w.getByRole('button', { name: 'Yer imini kaldır' })).toBeVisible()
  await w.getByRole('tab', { name: 'Notlarım' }).click(); await expect(w.getByLabel('Notların')).toHaveValue('Son rakam: n % 10')
  expect(errors).toEqual([])
})
