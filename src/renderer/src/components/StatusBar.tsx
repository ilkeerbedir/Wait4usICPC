import { STANDARDS, stdName } from '@shared/types'
import { currentStd, go, updateSettings, useCursor, useParts } from '../store'
import { Menu } from './Menu'

/** The left side stays empty unless something needs attention. */
export function StatusBar() {
  const s = useParts('view', 'settings', 'compiler', 'qid'), work = s.view === 'work', v = s.settings
  return (
    <footer className="status">
      {s.compiler && !s.compiler.found && <button type="button" className="warn" onClick={() => go('settings')}>Derleyici bulunamadı</button>}
      {!s.compiler && <span className="passive">Derleyici hazırlanıyor</span>}
      {work && !v.leftOpen && <button type="button" title="Ctrl+B" onClick={() => void updateSettings({ leftOpen: true })}>Görev panelini göster</button>}
      {work && !v.bottomOpen && <button type="button" title="Ctrl+J" onClick={() => void updateSettings({ bottomOpen: true })}>Terminali göster</button>}
      {work && v.workspace !== 'main' && <button type="button" title="Çalışma alanı" onClick={() => go('settings')}>Alan: {v.workspace}</button>}
      <span className="grow" />
      {work && <>
        <Cursor />
        <Menu label="Girinti miktarı" up align="right" button={`Boşluklar: ${v.tabSize}`}>{close => <ul className="pick small">{([2, 4, 8] as const).map(n => <li key={n}><button type="button" data-current={n === v.tabSize || undefined} onClick={() => { close(); void updateSettings({ tabSize: n }) }}>{n} boşluk</button></li>)}</ul>}</Menu>
        <span>UTF-8</span>
        <Menu label="C++ standardı" up align="right" button={currentStd(s)}>{close => <ul className="pick small">{STANDARDS.map(x => <li key={x}><button type="button" disabled={!!s.compiler?.found && !s.compiler.std.includes(x)} data-current={x === v.std || undefined} onClick={() => { close(); void updateSettings({ std: x }) }}>{stdName(x)}</button></li>)}</ul>}</Menu>
      </>}
    </footer>
  )
}

function Cursor() { const c = useCursor(); return <span>Satır {c.line}, Sütun {c.column}</span> }
