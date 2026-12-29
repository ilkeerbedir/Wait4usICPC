// Monaco with C++ only, other languages are left out of the bundle. Its own texts are in Turkish.
import 'monaco-editor/nls/lang/tr'
import * as monaco from 'monaco-editor/editor/editor.api'
import 'monaco-editor/features/register.all'
import { conf, language } from 'monaco-editor/languages/definitions/cpp/cpp'
import EditorWorker from 'monaco-editor/editor/editor.worker?worker'
import initFormat, { format } from '@wasm-fmt/clang-format/vite'
import { code, color } from '../theme'
import { COMPLETIONS } from './completions'

self.MonacoEnvironment = { getWorker: () => new EditorWorker() }

const TYPES = ['int', 'double', 'float', 'bool', 'char', 'long', 'short', 'unsigned', 'signed', 'void', 'auto', 'const', 'constexpr', 'class', 'struct', 'enum', 'template', 'typename', 'static', 'wchar_t', 'char8_t', 'char16_t', 'char32_t', 'true', 'false', 'nullptr']
const grammar = structuredClone(language) as any
grammar.types = TYPES
grammar.tokenizer.root.unshift(
  [/\bstd\b/, 'namespace'],
  [/\b(cin|cout|cerr|clog|endl)\b/, 'object'],
  [/[a-zA-Z_]\w*(?=\s*\()/, { cases: { '@types': 'type', '@keywords': 'keyword', '@default': 'function' } }],
  [/[a-zA-Z_]\w*/, { cases: { '@types': 'type', '@keywords': 'keyword', '@default': 'identifier' } }]
)
monaco.languages.register({ id: 'cpp', extensions: ['.cpp'] })
monaco.languages.setLanguageConfiguration('cpp', conf as monaco.languages.LanguageConfiguration)
monaco.languages.setMonarchTokensProvider('cpp', grammar)

const c = (h: string): string => h.slice(1)
/** Display name: Wait4usICPC Dark. Monaco only allows letters, digits and dashes in the id. */
export const THEME = 'wait4usicpc-dark'
monaco.editor.defineTheme(THEME, {
  base: 'vs-dark', inherit: true,
  rules: [
    { token: 'type', foreground: c(code.type), fontStyle: 'bold' }, { token: 'keyword', foreground: c(code.keyword), fontStyle: 'bold' },
    { token: 'keyword.directive', foreground: c(code.keyword), fontStyle: 'bold' },
    { token: 'keyword.directive.include.begin', foreground: c(code.header), fontStyle: '' }, { token: 'keyword.directive.include.end', foreground: c(code.header), fontStyle: '' },
    { token: 'string.include', foreground: c(code.header) }, { token: 'function', foreground: c(code.function), fontStyle: 'bold' },
    { token: 'namespace', foreground: c(code.namespace), fontStyle: 'bold' }, { token: 'object', foreground: c(code.object) },
    { token: 'number', foreground: c(code.number) }, { token: 'string', foreground: c(code.string) }, { token: 'string.escape', foreground: c(code.header) },
    { token: 'comment', foreground: c(code.comment), fontStyle: 'italic' }, { token: 'identifier', foreground: c(code.variable) }, { token: 'delimiter', foreground: c(code.operator) }
  ],
  colors: {
    'editor.background': color.editor, 'editor.foreground': code.variable, 'editorGutter.background': color.editor,
    'editorLineNumber.foreground': color.lineNumber, 'editorLineNumber.activeForeground': color.lineNumber,
    'editor.lineHighlightBackground': color.activeLine, 'editor.lineHighlightBorder': '#00000000', 'editorCursor.foreground': '#ffffff',
    'editor.selectionBackground': '#4a5a6e', 'editor.inactiveSelectionBackground': '#3d4753', 'editor.findMatchBackground': '#6b5f35', 'editor.findMatchHighlightBackground': '#4d482f',
    'editorBracketMatch.background': '#4a4d54', 'editorBracketMatch.border': '#00000000',
    'editorWidget.background': color.top, 'editorWidget.border': color.line, 'widget.shadow': '#00000000', 'input.background': color.editor, 'input.border': color.thin,
    'editorSuggestWidget.background': color.top, 'editorSuggestWidget.border': color.line, 'editorSuggestWidget.selectedBackground': color.selected, 'editorSuggestWidget.highlightForeground': color.accent, 'editorSuggestWidget.focusHighlightForeground': color.accent,
    'editorHoverWidget.background': color.top, 'editorHoverWidget.border': color.line, 'menu.background': color.top, 'menu.border': color.line, 'menu.selectionBackground': color.selected,
    'editorError.foreground': color.bad, 'editorWarning.foreground': color.warn, 'focusBorder': color.accent, 'textLink.foreground': color.accent, 'textCodeBlock.background': color.editor,
    'scrollbarSlider.background': '#5a5d6366', 'scrollbarSlider.hoverBackground': '#6a6d7399', 'scrollbarSlider.activeBackground': '#7a7d83aa', 'editorOverviewRuler.border': '#00000000'
  }
})

/** Set by the clangd client while it is connected. The static list below is the fallback. */
export const language_server = { on: false }
export const completion = { enabled: true }
const K = monaco.languages.CompletionItemKind, SNIPPET = monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
monaco.languages.registerCompletionItemProvider('cpp', {
  triggerCharacters: [':', '<', '#'],
  provideCompletionItems(model, pos) {
    if (!completion.enabled) return { suggestions: [] }
    const w = model.getWordUntilPosition(pos), before = model.getLineContent(pos.lineNumber).slice(0, w.startColumn - 1)
    const range = new monaco.Range(pos.lineNumber, w.startColumn, pos.lineNumber, w.endColumn)
    const kind = { header: K.File, std: K.Function, type: K.Class, keyword: K.Keyword, snippet: K.Snippet }
    const inInclude = /#\s*include\s*<$/.test(before), afterStd = /std::$/.test(before)
    if (!afterStd && !inInclude && /(::|\.|->|[<>"])$/.test(before)) return { suggestions: [] }
    const list = COMPLETIONS.filter(c => (inInclude ? c.kind === 'header' : c.kind !== 'header') && (!afterStd || c.std) && (!language_server.on || c.kind === 'snippet'))
    return {
      suggestions: list.map(c => ({
        label: c.label, kind: kind[c.kind], detail: c.detail, range, insertTextRules: SNIPPET, sortText: (c.kind === 'snippet' ? '0' : '1') + c.label,
        insertText: inInclude ? c.label + (model.getLineContent(pos.lineNumber).includes('>') ? '' : '>') : c.std && !afterStd ? 'std::' + (c.insert ?? c.label) : c.insert ?? c.label
      }))
    }
  }
})

let ready: Promise<unknown> | null = null
monaco.languages.registerDocumentFormattingEditProvider('cpp', {
  async provideDocumentFormattingEdits(model, o) {
    await (ready ??= initFormat())
    const style = JSON.stringify({ BasedOnStyle: 'Google', IndentWidth: o.tabSize, AccessModifierOffset: -o.tabSize, ColumnLimit: 100, DerivePointerAlignment: false, SortIncludes: 'Never', AllowShortFunctionsOnASingleLine: 'Empty', InsertNewlineAtEOF: true })
    return [{ range: model.getFullModelRange(), text: format(model.getValue(), 'main.cpp', style as never) }]
  }
})

export { monaco }
