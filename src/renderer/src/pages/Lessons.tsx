import { useEffect, useRef } from 'react'
import { Targets } from '../components/TaskPanel'
import { Text } from '../lib/text'
import { firstOpen, open, topicOf, topicQuestions, useStore } from '../store'

export function Lessons() {
  const s = useStore(), l = s.lessons.find(x => x.id === s.lesson) ?? s.lessons[0], top = useRef<HTMLDivElement>(null), qs = l ? topicQuestions(s, l.id) : []
  const targets = [...new Map(qs.flatMap(q => q.targets ?? []).map(t => [t.url, t])).values()]
  useEffect(() => { top.current?.closest('.page')?.scrollTo(0, 0) }, [l?.id])
  if (!l) return <><h1>Konu anlatımları</h1><p className="note">Konu anlatımı yok.</p></>
  return (
    <div className="lesson" ref={top}>
      <nav aria-label="Konular">{s.lessons.map(x => <button type="button" key={x.id} aria-current={x.id === l.id || undefined} onClick={() => useStore.setState({ lesson: x.id })}>{x.title}</button>)}</nav>
      <article><h1>{l.title}</h1><p className="en">{topicOf(s, l.id).en}</p><Text>{l.body}</Text>{qs.length > 0 && <button type="button" className="check" onClick={() => void open(firstOpen(s, qs))}>Bu konunun sorularını çöz</button>}{targets.length > 0 && <><h2>Bu konudan sonra dene</h2><p>Konunun soruları bittiyse aynı fikirleri isteyen gerçek sorular bunlar. Puan ya da seviye yanında yazıyor.</p><Targets list={targets} /></>}</article>
    </div>
  )
}
