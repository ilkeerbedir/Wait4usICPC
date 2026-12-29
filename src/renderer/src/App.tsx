import { useEffect, type CSSProperties } from 'react'
import { BottomPanel } from './components/BottomPanel'
import { EditorPane } from './components/EditorPane'
import { Splitter } from './components/Splitter'
import { StatusBar } from './components/StatusBar'
import { TaskPanel } from './components/TaskPanel'
import { TopBar } from './components/TopBar'
import { Pages } from './pages/Pages'
import { activeContest, check, editor, endContest, formatCode, get, go, runCode, step, stopRun, updateSettings, useStore, zoom } from './store'

/** Matches on the typed character where possible, so the shortcuts also work on a Turkish keyboard. */
function onKey(e: KeyboardEvent): void {
  const s = get(), ctrl = (e.ctrlKey || e.metaKey) && !e.altKey, work = s.view === 'work'
  const act =
    e.key === 'F11' ? () => window.api.fullscreen()
    : e.shiftKey && e.key === 'F5' ? stopRun
    : ctrl && e.key === ',' ? () => go('settings')
    : ctrl && (e.key === '+' || e.code === 'NumpadAdd') ? () => zoom(1)
    : ctrl && (e.key === '-' || e.code === 'NumpadSubtract') ? () => zoom(-1)
    : !work ? null
    : ctrl && e.key === 'Enter' ? (e.shiftKey ? check : runCode)
    : ctrl && !e.shiftKey && e.code === 'KeyS' ? async () => { if (s.settings.formatOnSave) await formatCode(); await editor.flush() }
    : ctrl && !e.shiftKey && e.code === 'KeyB' ? () => updateSettings({ leftOpen: !s.settings.leftOpen })
    : ctrl && !e.shiftKey && e.code === 'KeyJ' ? () => updateSettings({ bottomOpen: !s.settings.bottomOpen })
    : ctrl && e.key === '/' ? () => editor.action('editor.action.commentLine')
    : e.altKey && e.shiftKey && !e.ctrlKey && e.code === 'KeyF' ? formatCode
    : e.altKey && !e.ctrlKey && !e.shiftKey && e.key === 'ArrowRight' ? () => step(1)
    : e.altKey && !e.ctrlKey && !e.shiftKey && e.key === 'ArrowLeft' ? () => step(-1)
    : null
  if (act) { e.preventDefault(); e.stopPropagation(); void act() }
}

export function App() {
  const view = useStore(s => s.view), v = useStore(s => s.settings), max = useStore(s => s.bottomMax), notice = useStore(s => s.notice), contest = useStore(activeContest)
  useEffect(() => { window.addEventListener('keydown', onKey, true); return () => window.removeEventListener('keydown', onKey, true) }, [])
  useEffect(() => {
    if (!contest) return
    const left = contest.startedAt + contest.minutes * 60000 - Date.now(), t = setTimeout(() => void endContest(false), Math.max(0, left) + 300)
    return () => clearTimeout(t)
  }, [contest])

  const setPct = (k: 'leftPct' | 'bottomPct') => (n: number): void => useStore.setState(s => ({ settings: { ...s.settings, [k]: n } }))
  const cols: CSSProperties = { gridTemplateColumns: v.leftOpen ? `${v.leftPct}% 1px minmax(0, 1fr)` : '0 0 minmax(0, 1fr)' }
  const rows: CSSProperties = { gridTemplateRows: !v.bottomOpen ? 'minmax(0, 1fr) 0 0' : max ? '0 0 minmax(0, 1fr)' : `minmax(0, 1fr) 1px ${v.bottomPct}%` }
  return (
    <div className="app">
      <TopBar />
      <main className={"work" + (v.leftOpen ? "" : " no-left")} hidden={view !== 'work'} style={cols}>
        <TaskPanel />
        <Splitter dir="x" label="Görev paneli genişliği" value={v.leftPct} min={22} max={55} onChange={setPct('leftPct')} onDone={n => void updateSettings({ leftPct: n })} />
        <section className={"right" + (v.bottomOpen ? "" : " no-bottom") + (v.bottomOpen && max ? " no-editor" : "")} style={rows}>
          <EditorPane />
          <Splitter dir="y" label="Terminal yüksekliği" value={v.bottomPct} min={14} max={75} onChange={setPct('bottomPct')} onDone={n => void updateSettings({ bottomPct: n })} />
          <BottomPanel />
        </section>
      </main>
      {view !== 'work' && <Pages />}
      <StatusBar />
      {notice && <div className="notice" role="status">{notice}</div>}
    </div>
  )
}
