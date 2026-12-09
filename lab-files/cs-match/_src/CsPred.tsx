/** Лаба cs-match v41+ (дирижёр 01.12: «в правой колонке — базовая информация, это по-любому прогнозы»): прогнозы для CS — как наши прогнозы движка (Predictions v10, те же классы и кнопки),
 *  вопросы про раунд и карту. ‼️ Вопросы, доли и баллы — пример. */
import { useState } from 'react'
import { Segment } from '@/atoms/Segment'
import { Button } from '@/atoms/Button'
import { EntityTag } from '@/atoms/EntityTag'
import { Icon } from '@/atoms/Icon'
import { pts } from '@/match/Predictions'
import '@/engine/match/Predictions/v10/EnginePredictions.css'
import { TEAM_OD } from './CsGraph'

type O = { label: string; team?: number; pct: number }
type Q = { id: string; q: (string | { team: number })[]; o: [O, O] }
const A = TEAM_OD.a, B = TEAM_OD.b
const QS: Q[] = [
  { id: 'r18', q: ['Кто выиграет раунд 18?'], o: [{ label: 'FaZe', team: A, pct: 58 }, { label: 'MongolZ', team: B, pct: 42 }] },
  { id: 'plant', q: ['Заложат бомбу в раунде 18?'], o: [{ label: 'Да', pct: 63 }, { label: 'Нет', pct: 37 }] },
  { id: 'map', q: ['Кто выиграет ', { team: A }, ' — ', { team: B }, ' на Dust2?'], o: [{ label: 'FaZe', team: A, pct: 64 }, { label: 'MongolZ', team: B, pct: 36 }] },
]

export function CsPred() {
  const [tab, setTab] = useState<'q' | 'mine'>('q')
  const [i, setI] = useState(0), [pick, setPick] = useState<number | null>(null), [mine, setMine] = useState(0)
  const cur = QS[i % QS.length]
  const answer = (k: number) => { if (pick != null) return; setPick(k); setMine((m) => m + 1); setTimeout(() => { setPick(null); setI((x) => x + 1) }, 1100) }
  return (
    <section className={'engine-predictions' + (pick != null ? ' is-picked' : '')}>
      <Segment className="engine-predictions__tabs" fill value={tab} onChange={setTab} options={[
        { value: 'q', label: <>Прогнозы<small className="engine-predictions__count num">{QS.length}</small></> },
        { value: 'mine', label: <>Мои ответы{mine > 0 && <small className="engine-predictions__count engine-predictions__count--mine num">{mine}</small>}</> },
      ]} />
      {tab === 'q' && (
        <div className="engine-predictions__stage" data-left={1}>
          <div className="engine-predictions__card is-in" key={cur.id}>
            <p className="engine-predictions__q">{cur.q.map((p, k) => typeof p === 'string' ? <span key={k}>{p}</span> : <EntityTag key={k} kind="team" id={p.team} />)}</p>
            <div className="engine-predictions__btns">
              <Button variant="ghost" size="l" className="engine-predictions__skip" onClick={() => setI((x) => x + 1)} disabled={pick != null}><Icon name="skip" size={14} />Пропустить</Button>
              <div className="engine-predictions__yn">
                {[0, 1].map((k) => { const o = cur.o[k]
                  return (
                    <Button key={k} variant={k ? 'no' : 'yes'} size="l" pressed={pick === k} className={'engine-predictions__out' + (pick != null && pick !== k ? ' is-off' : '')} onClick={() => answer(k)}>
                      <span className="engine-predictions__oi"><span className="engine-predictions__ol">{o.team ? <EntityTag kind="team" id={o.team} label={o.label} plain /> : o.label}</span>
                      <span className="engine-predictions__op num"><b>+{pts(o.pct)}</b><small>{o.pct}%</small></span></span>
                    </Button>)
                })}
              </div>
            </div>
          </div>
        </div>)}
      {tab === 'mine' && <p className="engine-predictions__mine cs74__empty">{mine ? `Ответов: ${mine} — ждём итога раунда` : 'Пока нет ответов'}</p>}
    </section>)
}
