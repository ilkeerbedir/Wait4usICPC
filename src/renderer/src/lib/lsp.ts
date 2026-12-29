// A small language server client: clangd gives completion, hover texts, parameter hints and live diagnostics.
import { translate } from '@shared/diagnostics'
import { effectiveStd, type CompilerInfo, type CppStd } from '@shared/types'
import { completion, language_server, monaco } from './monaco'

type Doc = { uri: string; path: string; dir: string }
let doc: Doc | null = null, info: CompilerInfo | null = null, model: monaco.editor.ITextModel | null = null, std: CppStd = 'c++17'
let seq = 0, version = 0, opened = false, openStd = '', timer = 0, stale = 0, sub: monaco.IDisposable | null = null
const wait = new Map<number, (v: any) => void>()

const send = (m: object): void => void window.api.lspSend(JSON.stringify({ jsonrpc: '2.0', ...m }))
const notify = (method: string, params: object): void => send({ method, params })
const request = <T>(method: string, params: object): Promise<T | null> => new Promise(ok => {
  const id = ++seq
  const t = setTimeout(() => { wait.delete(id); ok(null) }, 4000)
  wait.set(id, v => { clearTimeout(t); ok(v) })
  send({ id, method, params })
})
const at = (p: monaco.IPosition): object => ({ textDocument: { uri: doc!.uri }, position: { line: p.lineNumber - 1, character: p.column - 1 } })
const usable = (m: monaco.editor.ITextModel): boolean => language_server.on && opened && !timer && m === model
const range = (r: any): { -readonly [K in keyof monaco.IRange]: number } => ({ startLineNumber: r.start.line + 1, startColumn: r.start.character + 1, endLineNumber: r.end.line + 1, endColumn: r.end.character + 1 })

export async function connect(c: CompilerInfo | null): Promise<void> {
  language_server.on = false; opened = false; info = c; wait.clear(); clearTimeout(timer); timer = 0
  if (!c?.found || !(doc = await window.api.lspStart())) return
  const r = await request('initialize', {
    processId: null, rootUri: null,
    capabilities: { textDocument: { completion: { completionItem: { snippetSupport: true, documentationFormat: ['plaintext'] } }, hover: { contentFormat: ['markdown'] }, signatureHelp: { signatureInformation: { parameterInformation: { labelOffsetSupport: true } } }, publishDiagnostics: {} } }
  })
  if (!r) return
  notify('initialized', {})
  language_server.on = true
  open()
}

/** Points clangd at the code of the current question. The short wait keeps it quiet while the user leafs through questions. */
export function attach(m: monaco.editor.ITextModel | null, chosen: CppStd, needed?: CppStd): void {
  sub?.dispose(); sub = null
  if (model && !model.isDisposed()) monaco.editor.setModelMarkers(model, 'clangd', [])
  model = m; std = effectiveStd(chosen, needed); stale = 0
  if (m) sub = m.onDidChangeContent(() => { stale = 0; if (language_server.on && opened && !timer) change(m.getValue()) })
  clearTimeout(timer); timer = window.setTimeout(() => { timer = 0; open() }, 350)
}
const change = (text: string): void => notify('textDocument/didChange', { textDocument: { uri: doc!.uri, version: ++version }, contentChanges: [{ text }] })
function open(): void {
  if (!language_server.on || timer) return
  if (!model) { if (opened) { notify('textDocument/didClose', { textDocument: { uri: doc!.uri } }); opened = false } return }
  if (std !== openStd || !opened) {
    const cmd = [info!.path, ...(info!.name === 'clang++' ? [] : ['-xc++']), '-std=' + std, '-Wall', '-Wextra', '-c', doc!.path]
    notify('workspace/didChangeConfiguration', { settings: { compilationDatabaseChanges: { [doc!.path]: { workingDirectory: doc!.dir, compilationCommand: cmd } } } })
    openStd = std
  }
  // an open document only gets new text: clangd can then reuse the headers it has already read
  if (opened) change(model.getValue())
  else notify('textDocument/didOpen', { textDocument: { uri: doc!.uri, languageId: 'cpp', version: ++version, text: model.getValue() } })
  opened = true; stale = 0
}
/** After a real compilation g++ has the last word: clangd's marks are hidden until the code changes again. */
export function yieldToCompiler(): void { stale = version; if (model) monaco.editor.setModelMarkers(model, 'clangd', []) }

window.api.onLsp(text => {
  if (text === null) { language_server.on = false; opened = false; return }
  const m = JSON.parse(text)
  if (m.id !== undefined && !m.method) { wait.get(m.id)?.(m.result ?? null); wait.delete(m.id); return }
  if (m.id !== undefined) { send({ id: m.id, result: null }); return }
  if (m.method !== 'textDocument/publishDiagnostics' || !model || m.params.version !== version || stale === version) return
  monaco.editor.setModelMarkers(model, 'clangd', m.params.diagnostics.filter((d: any) => d.severity <= 2 && d.code !== 'unused-includes').map((d: any) => {
    const r = range(d.range), message = String(d.message).split('\n')[0].replace(/ \(fix(es)? available\)$/, ''), tr = translate(message)
    if (r.startLineNumber === r.endLineNumber && r.startColumn === r.endColumn) r.endColumn++
    return { ...r, severity: d.severity === 1 ? monaco.MarkerSeverity.Error : monaco.MarkerSeverity.Warning, message: (tr ? tr + '\n' : '') + message, source: 'clangd' }
  }))
})

const K = monaco.languages.CompletionItemKind
const KIND: Record<number, number> = { 2: K.Method, 3: K.Function, 4: K.Constructor, 5: K.Field, 6: K.Variable, 7: K.Class, 8: K.Interface, 9: K.Module, 10: K.Property, 13: K.Enum, 14: K.Keyword, 15: K.Snippet, 17: K.File, 20: K.EnumMember, 21: K.Constant, 22: K.Struct, 23: K.Event, 24: K.Operator, 25: K.TypeParameter }
monaco.languages.registerCompletionItemProvider('cpp', {
  triggerCharacters: ['.', '<', '>', ':', '"', '/'],
  async provideCompletionItems(m, pos, ctx) {
    if (!completion.enabled || !usable(m)) return { suggestions: [] }
    const line = m.getLineContent(pos.lineNumber).slice(0, pos.column - 1), ch = ctx.triggerCharacter
    if (ch && ((ch === '>' && !line.endsWith('->')) || (ch === ':' && !line.endsWith('::')) || (/[<"/]/.test(ch) && !/#\s*include/.test(line)))) return { suggestions: [] }
    const r = await request<any>('textDocument/completion', { ...at(pos), context: { triggerKind: ch ? 2 : 1, triggerCharacter: ch } })
    const items: any[] = r?.items ?? r ?? [], word = m.getWordUntilPosition(pos), plain = new monaco.Range(pos.lineNumber, word.startColumn, pos.lineNumber, pos.column)
    return {
      incomplete: !!r?.isIncomplete,
      suggestions: items.map(i => ({
        label: String(i.label).trim(), kind: KIND[i.kind] ?? K.Text, detail: i.detail, documentation: typeof i.documentation === 'string' ? i.documentation : i.documentation?.value,
        insertText: i.textEdit?.newText ?? i.insertText ?? i.label, insertTextRules: i.insertTextFormat === 2 ? monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet : undefined,
        filterText: i.filterText, sortText: '1' + (i.sortText ?? ''), range: i.textEdit?.range ? range(i.textEdit.range) : plain
      }))
    }
  }
})
monaco.languages.registerHoverProvider('cpp', {
  async provideHover(m, pos) {
    if (!usable(m)) return null
    const r = await request<any>('textDocument/hover', at(pos))
    return r?.contents ? { contents: [{ value: r.contents.value ?? String(r.contents) }], range: r.range && range(r.range) } : null
  }
})
monaco.languages.registerSignatureHelpProvider('cpp', {
  signatureHelpTriggerCharacters: ['(', ','],
  async provideSignatureHelp(m, pos) {
    if (!completion.enabled || !usable(m)) return null
    const r = await request<any>('textDocument/signatureHelp', at(pos))
    if (!r?.signatures?.length) return null
    return { value: { signatures: r.signatures.map((s: any) => ({ label: s.label, documentation: typeof s.documentation === 'string' ? s.documentation : s.documentation?.value, parameters: s.parameters ?? [] })), activeSignature: r.activeSignature ?? 0, activeParameter: r.activeParameter ?? 0 }, dispose() {} }
  }
})
