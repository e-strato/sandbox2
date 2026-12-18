/** Копия прогнозов v10 для лабы match-facts-draft: проп link (v2) */
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/atoms/Button'
import { EntityTag } from '@/atoms/EntityTag'
import { EventIcon } from '@/atoms/EventIcon'
import { Icon } from '@/atoms/Icon'
import { Skeleton } from '@/atoms/Skeleton'
import { Segment } from '@/atoms/Segment'
import { Loading, SkeletonLines, StatusError, type WidgetStatus } from '@/atoms/WidgetStatus'
import { DB } from '@/data/db'
import type { MatchState } from '@/match/state'
import { asks, heroOf, pts, type Ask, type Mine, type Part } from '@/engine/match/Predictions/v10/asks'
import '@/engine/match/Predictions/v10/EnginePredictions.css'
import { t } from '@/i18n'

export type EnginePredictionsProps = {
  state?: MatchState
  /** Новые прогнозы приходят сами (пример: через 15 с после того, как кончились) */
  stream?: boolean
  status?: WidgetStatus
  onRetry?: () => void
  /** Сколько прогнозов в очереди на старте (пример) — по умолчанию 2 */
  start?: number
  /** лаба, v2: над виджетом уже есть переключатель — вместо своего ссылка «Мои ответы» внизу */ link?: boolean
}

const NEXT_IN = 15000
const SkipIc = <Icon name="skip" size={14} />   // 03.12: из набора (Material skip_next)

/** Вопрос частями: текст, команда — тегом, игрок — тегом с фото героя на этой карте (82-21) */
function Q({ q, state, ts }: { q: Part[]; state: MatchState; ts: 'subtitle-2' | 'caption-1-medium' }) {
  return <>{q.map((p, i) => typeof p === 'string' ? <span key={i}>{p}</span>
    : 'team' in p ? <EntityTag key={i} kind="team" id={p.team} inline={ts} />
    : <EntityTag key={i} kind="player" id={p.player} inline={ts} pic={<span className="engine-predictions__ph"><img src={heroOf(p.player, state)} alt="" title={t('match:pred.heroOnMap')} /></span>} />)}</>
}

/** Кнопка исхода: название (команда — тегом без ссылки) · «+баллы  доля» — доля видна до ответа (83-22) */
function Out({ a, i, on, off, onClick }: { a: Ask; i: number; on: boolean; off: boolean; onClick: () => void }) {
  const o = a.o[i], tm = o.team ? DB().team(o.team) : null
  return (
    <Button variant={i ? 'no' : 'yes'} size="l" pressed={on} className={'engine-predictions__out' + (off ? ' is-off' : '')} onClick={onClick}>
      <span className="engine-predictions__oi"><span className="engine-predictions__ol">{tm ? <EntityTag kind="team" id={tm.id} label={o.label} plain /> : o.label}</span>
        <span className="engine-predictions__op num"><b>+{pts(o.pct)}</b><small>{o.pct}%</small></span></span>
    </Button>
  )
}

/** «Как решается» — тип и до какого времени, правило */
function Rule({ a, className }: { a: Ask; className?: string }) {
  return (
    <p className={'engine-predictions__rule' + (className ? ' ' + className : '')}>
      <b>{t('match:pred.howResolved')}</b>
      <span className="engine-predictions__when"><EventIcon ev={a.ev} />{a.kind === 'live' ? 'Live' : t('match:pred.preSeries')} · <span className="engine-predictions__t">{a.kind === 'live' ? <>{t('match:pred.until')} <b className="num">{a.t}</b></> : t('match:pred.until') + ' ' + a.t}</span></span>
      {a.rule}
    </p>
  )
}

const Info = ({ on, onClick }: { on: boolean; onClick: () => void }) => (
  <button type="button" className={'engine-predictions__i' + (on ? ' is-on' : '')} onClick={onClick} aria-label={t('match:pred.howResolved')} title={t('match:pred.howResolved')}><Icon name="info" size={14} /></button>
)

/** «Мои ответы» — история, как у ставок; у каждого ⓘ — «Как решается», как у прогноза */
function MineList({ mine, state }: { mine: (Ask & Mine)[]; state: MatchState }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <ul className="engine-predictions__list">
      {mine.map((x) => {
        const st = x.pick == null ? (x.res === 'open' ? t('match:pred.skippedBack') : t('match:pred.skipped')) : x.res === 'open' ? t('match:pred.waiting') : x.res === 'void' ? t('match:pred.void') : x.res === x.pick ? `+${pts(x.o[x.pick].pct)}` : '0'
        const tone = x.pick == null || x.res === 'open' || x.res === 'void' ? '' : x.res === x.pick ? ' is-win' : ''
        const on = open === x.id
        return (
          <li key={x.id} className="engine-predictions__row">
            <EventIcon ev={x.ev} />
            <span className="engine-predictions__rq"><span><Q q={x.q} state={state} ts="caption-1-medium" /><Info on={on} onClick={() => setOpen(on ? null : x.id)} /></span><small>{x.pick == null ? t('match:pred.noAnswer') : t('match:pred.myAnswer', { label: x.o[x.pick].label })}</small></span>
            <b className={'engine-predictions__rs num' + tone}>{x.res !== 'open' && x.pick != null && <Icon name={x.res === x.pick ? 'check' : 'close'} size={12} />}{st}</b>
            {on && <Rule a={x} className="engine-predictions__rule--row" />}
          </li>
        )
      })}
    </ul>
  )
}

/** Прогнозы движка v10 (лаба predictions-one v27, дирижёр 20.11; созвон 20.11, задачи 79-18 … 84-23):
 *  небольшой виджет в рамке — вкладки «Прогнозы · N» и «Мои ответы» (сегмент страницы матча, атом Tabs).
 *  Один прогноз за раз — карточка в стопке (края следующих — сверху), карточка прижата к низу: вопрос целиком и ⓘ после него (тип, «Live · до 36:30» и правило — всплывашкой),
 *  ниже «Пропустить» (прозрачная, того же размера: прогноз уходит в конец и вернётся), «Да» / «Нет» — «+11  44%».
 *  Ответил — выбранная залита, «+11» улетает к «Мои ответы», счётчик вкладки вспыхивает; через секунду — следующий.
 *  Прогнозы кончились — виджет сам на «Мои ответы», пришёл новый — обратно. «Мои ответы» — на фоне виджета, у каждого ⓘ. */
export function EnginePredictions({ state = 'live', stream = true, status = 'ready', onRetry, start = 2, link }: EnginePredictionsProps) {
  const D = useRef(asks(state)).current
  const [queue, setQueue] = useState<Ask[]>(D.list.slice(0, start))
  const [inc, setInc] = useState([...D.incoming, ...D.list.slice(start)])
  const [mine, setMine] = useState<(Ask & Mine)[]>(D.done)
  const [tab, setTab] = useState<'q' | 'mine'>('q')
  const [info, setInfo] = useState(false)
  const [pick, setPick] = useState<number | null>(null)
  const [anim, setAnim] = useState<'in' | 'out' | ''>('in')
  const cur = queue[0]

  useEffect(() => {
    if (!stream || queue.length || !inc.length) return
    const t = setTimeout(() => { setQueue([inc[0]]); setInc((x) => x.slice(1)); setAnim('in'); setTab('q') }, NEXT_IN)
    return () => clearTimeout(t)
  }, [stream, queue.length, inc])
  useEffect(() => { if (!cur && tab === 'q') setTab('mine') }, [cur, tab])
  useEffect(() => { if (anim === 'in') { const t = setTimeout(() => setAnim(''), 400); return () => clearTimeout(t) } }, [anim])

  const next = (rest: Ask[]) => { setAnim('out'); setTimeout(() => { setQueue(rest); setPick(null); setInfo(false); setAnim('in') }, 250) }
  const answer = (i: number) => {
    if (!cur || pick != null) return
    setPick(i); setMine((m) => [{ ...cur, pick: i, res: 'open' }, ...m.filter((x) => x.id !== cur.id)])
    setTimeout(() => next(queue.slice(1)), 1100)
  }
  const skip = () => { if (!cur || pick != null) return; setMine((m) => [{ ...cur, pick: null, res: 'open' }, ...m.filter((x) => x.id !== cur.id)]); next([...queue.slice(1), cur]) }
  const open = mine.filter((x) => x.res === 'open' && x.pick != null).length

  if (status !== 'ready') return (
    <section className="engine-predictions">
      {status === 'loading' ? <Loading className="engine-predictions__skel"><SkeletonLines n={1} h={14} widths={['60%']} /><Skeleton shape="block" /><Skeleton shape="block" /></Loading> : <StatusError fill onRetry={onRetry} />}
    </section>
  )

  return (
    <section className={'engine-predictions' + (pick != null ? ' is-picked' : '')}>
      {!link && <Segment className="engine-predictions__tabs" fill value={tab} onChange={setTab} options={[
        { value: 'q', label: <>{t('match:pred.tabPredictions')}{queue.length > 0 && <small className="engine-predictions__count num">{queue.length}</small>}</> },
        { value: 'mine', label: <>{t('match:pred.tabMine')}{open > 0 && <small className="engine-predictions__count engine-predictions__count--mine num">{open}</small>}</> },
      ]} />}
      {tab === 'q' && cur && (
        <div className="engine-predictions__stage" data-left={Math.min(queue.length - 1, 2)}>
          <div className={'engine-predictions__card' + (anim ? ' is-' + anim : '')} key={cur.id}>
            <p className="engine-predictions__q"><Q q={cur.q} state={state} ts="subtitle-2" /><Info on={info} onClick={() => setInfo(!info)} /></p>
            {info && <Rule a={cur} className="engine-predictions__rule--card" />}
            <div className="engine-predictions__btns">
              <Button variant="ghost" size="l" className="engine-predictions__skip" onClick={skip} disabled={pick != null} title={t('match:pred.skipTip')}>{SkipIc}{t('match:pred.skip')}</Button>
              <div className="engine-predictions__yn">
                {[0, 1].map((i) => <Out key={i} a={cur} i={i} on={pick === i} off={pick != null && pick !== i} onClick={() => answer(i)} />)}
                {pick != null && <b className={'engine-predictions__fly num engine-predictions__fly--' + pick}>+{pts(cur.o[pick].pct)}</b>}
              </div>
            </div>
          </div>
        </div>
      )}
      {tab === 'mine' && <div className="engine-predictions__mine"><MineList mine={mine} state={state} /></div>}
      {link && <button type="button" className="fd-link fd-mine" onClick={() => setTab(tab === 'q' ? 'mine' : 'q')}>{tab === 'q' ? t('match:pred.tabMine') + (open ? ' · ' + open : '') : queue.length > 0 ? 'К прогнозам' : ''}</button>}
    </section>
  )
}
