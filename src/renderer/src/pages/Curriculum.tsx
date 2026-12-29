import { firstOpen, open, openLesson, solved, topicQuestions, useStore } from '../store'

export function Curriculum() {
  const s = useStore()
  return (
    <>
      <h1>Müfredat</h1>
      <p className="note">Sorusu olan konuları sırayla bitir. Metinler konusundan sonra Codeforces’ta 800 puanlık sorulara başlayabilirsin. Her sorunun sonunda, aynı fikri isteyen gerçek bir soru varsa bağlantısı çıkar.</p>
      {s.courses.map(c => (
        <section key={c.id}>
          <h2>{c.title}</h2>
          <table className="list"><tbody>{s.curriculum.filter(t => t.course === c.id).map(t => {
            const qs = topicQuestions(s, t.id), n = qs.filter(q => solved(s, q.id)).length, lesson = s.lessons.some(l => l.id === t.id)
            return (
              <tr key={t.id} className={qs.length ? '' : 'passive'}>
                <td className="num">{String(t.no).padStart(2, '0')}</td><td><b>{t.tr}</b><small>{t.en}</small></td>
                <td>{lesson && <button type="button" className="link" onClick={() => openLesson(t.id)}>Konu anlatımı</button>}</td>
                <td className="bar-cell">{qs.length > 0 && <Meter value={n / qs.length} />}</td><td className="num">{qs.length ? `${n}/${qs.length}` : 'Soru yok'}</td>
                <td>{qs.length > 0 && <button type="button" className="link" onClick={() => void open(firstOpen(s, qs))}>{n === qs.length ? 'Tekrar aç' : n ? 'Devam et' : 'Başla'}</button>}</td>
              </tr>)
          })}</tbody></table>
        </section>
      ))}
    </>
  )
}
export const Meter = ({ value }: { value: number }) => <i className="meter"><b style={{ width: value * 100 + '%' }} className={value >= 1 ? 'full' : ''} /></i>
