import { ChevronDown, CircleAlert, Maximize2, Minimize2, Trash2, TriangleAlert } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { shell } from '../lib/shell'
import { mb } from '../lib/text'
import { editor, updateSettings, useParts, useStore, type BottomTab } from '../store'

export function BottomPanel() {
  const s = useParts('bottomTab', 'bottomMax', 'qid', 'results', 'builds'), tab = s.bottomTab, r = s.results[s.qid], b = s.builds[s.qid]
  const T = ({ id, children }: { id: BottomTab; children: string }) => <button type="button" role="tab" aria-selected={tab === id} onClick={() => useStore.setState({ bottomTab: id })}>{children}</button>
  const clear = (): void => { if (tab === 'input') useStore.setState({ stdin: '' }); else { shell.clear(); shell.term.focus() } }
  return (
    <section className="bottom" aria-label="Terminal paneli">
      <div className="tabs" role="tablist">
        <T id="terminal">Terminal</T>
        <T id="input">Girdi</T>
        {(!!r?.tests.length || tab === 'tests') && <T id="tests">Test sonuçları</T>}
        {(!!b?.diagnostics.length || tab === 'errors') && <T id="errors">Derleme hataları</T>}
        <span className="grow" />
        <span className="tools">
          <button type="button" className="icon" aria-label="Temizle" title={tab === 'input' ? 'Girdiyi temizle' : 'Terminali temizle'} onClick={clear}><Trash2 size={16} strokeWidth={1.8} /></button>
          <button type="button" className="icon" aria-label={s.bottomMax ? 'Küçült' : 'Büyüt'} title={s.bottomMax ? 'Küçült' : 'Büyüt'} onClick={() => useStore.setState({ bottomMax: !s.bottomMax })}>{s.bottomMax ? <Minimize2 size={16} strokeWidth={1.8} /> : <Maximize2 size={16} strokeWidth={1.8} />}</button>
          <button type="button" className="icon" aria-label="Terminali gizle" title="Gizle (Ctrl+J)" onClick={() => void updateSettings({ bottomOpen: false })}><ChevronDown size={18} strokeWidth={1.8} /></button>
        </span>
      </div>
      <Term hidden={tab !== 'terminal'} />
      {tab === 'input' && <Input />}
      {tab === 'tests' && <Tests />}
      {tab === 'errors' && <Errors />}
    </section>
  )
}

function Term({ hidden }: { hidden: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => shell.mount(ref.current!), [])
  return <div className="term" hidden={hidden}><div ref={ref} /></div>
}

function Input() {
  const text = useStore(s => s.stdin), on = useStore(s => s.useStdin)
  return (
    <div className="pane input">
      <textarea value={text} spellCheck={false} aria-label="Program girdisi" placeholder={'std::cin ile okunacak değerler, örneğin:\n10'} onChange={e => useStore.setState({ stdin: e.target.value, useStdin: e.target.value ? true : on })} />
      <label><input type="checkbox" checked={on} onChange={e => useStore.setState({ useStdin: e.target.checked })} />Çalıştırırken bu metni kullan<span className="passive">Kapalıyken program girdiyi terminalde senden ister.</span></label>
    </div>
  )
}

function Tests() {
  const r = useStore(s => s.results[s.qid])
  if (!r?.tests.length) return <div className="pane passive">Henüz test sonucu yok.</div>
  return (
    <div className="pane">
      <p className="sum"><b className={r.verdict === 'Accepted' ? 'ok' : 'bad'}>{r.verdict}</b>Passed {r.passed}/{r.total} tests<span>Time: {r.timeMs} ms</span>{!!r.memoryKb && <span>Memory: {mb(r.memoryKb)}</span>}</p>
      {r.tests.map(t => {
        const ok = t.verdict === 'Accepted'
        return (
          <details key={t.index} open={!ok} className="test">
            <summary><span>Test {t.index}{t.hidden && <em>gizli</em>}</span><span className={ok ? 'ok' : 'bad'}>{t.verdict}</span><small>{t.timeMs} ms</small></summary>
            {t.explain && <p className="warn">{t.explain}</p>}
            {t.hidden ? (!t.explain && <p className="passive">{ok ? 'Gizli testlerin içeriği gösterilmez.' : 'Gizli testin girdisi gösterilmez. Kısıtlardaki uç değerleri kendin dene.'}</p>)
              : <div className="cmp">{([['Girdi', t.input], ['Beklenen', t.expected], ['Senin çıktın', t.actual]] as const).map(([k, v]) => <div key={k}><small>{k}</small><pre>{v || '(boş)'}</pre></div>)}</div>}
          </details>
        )
      })}
    </div>
  )
}

function Errors() {
  const b = useStore(s => s.builds[s.qid])
  if (!b?.diagnostics.length) return <div className="pane passive">Hata ve uyarı yok.</div>
  return (
    <div className="pane">
      {b.diagnostics.filter(d => d.severity === 'error').length > 1 && <p className="note">Önce ilk hatayı düzelt. Sonrakiler çoğu zaman onun sonucudur.</p>}
      {b.diagnostics.map((d, i) => (
        <button type="button" className="diag" key={i} onClick={() => editor.goto(d.line, d.column)}>
          {d.severity === 'error' ? <CircleAlert size={16} className="bad" /> : <TriangleAlert size={16} className="warn" />}
          <span><b>{d.line}. satır</b>{d.tr ?? 'Derleyicinin mesajını oku:'}<code>{d.message}</code></span>
        </button>
      ))}
      <details className="raw"><summary>Derleyicinin tam çıktısı</summary><pre>{b.raw}</pre></details>
    </div>
  )
}
