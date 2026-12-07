/** v13–v14 (дирижёр 07.12 по v10–v12: «команды — как на странице матча, тоже мигают; Кэф, Лайв, Ценность убрать — не используем;
 *  череп непонятен — счёт карт по-другому; над графиком есть место — туда Gold / Kills»).
 *  Команды — языком блока команд страницы матча (MapTeams: имя, сторона Radiant / Dire, форма точками), счёт карт — «1 : 1», как в шапке матча.
 *  Над мини-графиком — строка Gold · Kills · Kills · Gold, как в центре блока команд матча; перевес — золотым, смена — вспышкой. ‼️ Данные выдуманные. */
import type { MouseEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { img, DB } from '@/data/db'
import { Button } from '@/atoms/Button'
import { Form } from '@/atoms/Form'
import { EntityTag } from '@/atoms/EntityTag'
import { SIcon } from '@/engine/schedule/icons'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead, short } from './sim'
import { Facts, PreBanner, useFresh, until } from './parts'
import { DraftMini } from './cards'
import { MiniMG } from './cardmc'

const stop = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation() }
/** вспышка при смене значения — как mt9__pulse блока команд матча */
export function Flash({ v, className }: { v: string | number; className?: string }) {
  const [n, setN] = useState(0), prev = useRef(v)
  useEffect(() => { if (prev.current !== v) { prev.current = v; setN((x) => x + 1) } }, [v])
  return <span className={'mtc__v ' + (className ?? '')}>{n > 0 && <i key={n} className="mtc__pulse" />}<b key={'b' + n} className={n ? 'hl-bump' : undefined}>{v}</b></span>
}

export function CardMT({ m, now, lay, mid, v16, v17 }: { m: LM; now: number; lay: 'row' | 'stack'; mid?: boolean; v16?: boolean; v17?: boolean }) {
  const fresh = useFresh(m), live = m.state === 'live', on = live || m.state === 'done', t = tourOf(m.tour), tl = img(t.logo), L = lead(m)
  const lose = (i: number) => m.state === 'done' && m.series[i] < m.series[1 - i]
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a, s = (DB() as any).teamStats(m.tour, id)
    return <div className={'mtc__tm is-' + (i ? 'b' : 'a') + (lose(i) ? ' is-lose' : '') + (fresh && fresh.side === i ? ' is-hit' : '')}>
      <EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(i)} />
      <span className="mtc__sd"><span className={'mtc__side is-' + (i ? 'b' : 'a')}>{i ? 'Dire' : 'Radiant'}</span>{s?.form && <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} />}</span>
    </div> }
  const score = <div className="mtc__sc num"><b className={lose(0) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[0]}</b><span>:</span><b className={lose(1) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[1]}</b></div>
  const strip = on ? <div className="mtc__strip">
    <span className="mtc__lb">Gold</span><span className="mtc__lb">Kills</span><span className="mtc__lb">Kills</span><span className="mtc__lb">Gold</span>
    <Flash v={L > 0 ? '+' + k1(L) : ''} className="is-gold" /><Flash v={m.k[0]} /><Flash v={m.k[1]} /><Flash v={L < 0 ? '+' + k1(-L) : ''} className="is-gold" />
  </div> : null
  // v15: перевес один раз, по центру — цветом ведущей стороны и её именем; по бокам — убийства команд
  const strip2 = on ? <div className="mtc__strip2">
    <span className="mtc__k is-a"><Flash v={m.k[0]} /><span className="mtc__lb">Kills</span></span>
    <span className={'mtc__lead is-' + (L >= 0 ? 'a' : 'b')}><span className="mtc__lb">Gold</span><Flash v={(L ? short(L > 0 ? m.a : m.b) + ' +' : '') + k1(Math.abs(L))} /></span>
    <span className="mtc__k is-b"><span className="mtc__lb">Kills</span><Flash v={m.k[1]} /></span>
  </div> : null
  const right = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={mid ? 104 : 72} noVal={mid} />
  const stt = live ? 'Идёт' : m.state === 'draft' ? 'Драфт' : m.state === 'done' ? 'Завершён' : 'Скоро'
  const tm = live ? `Карта ${m.map} · ${clock(m.t)}` : m.state === 'draft' ? `Карта ${m.map}` : m.state === 'done' ? 'Итог' : until(m.start! - now)
  return (
    <article className={'mc mtc mtc--' + lay + (live || m.state === 'draft' ? ' is-live' : '') + (fresh && !v16 ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '') + (v16 ? ' is-v16' : '') + (v17 ? ' is-v17' : '')} tabIndex={0}>
      <div className="mc__l">
        <div className="mc__h"><span className="mc__tn"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="mc__bo">Bo{m.bo}</span></span><span className="mc__stg">{m.stage}</span></div>
        {lay === 'row' ? <div className="mtc__row">{team(0)}{score}{team(1)}</div>
          : <div className="mtc__stack">{team(0)}{team(1)}<div className="mtc__sc2 num"><span className="mtc__cap">Карты</span><b className={lose(0) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[0]}</b><b className={lose(1) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[1]}</b></div></div>}
        <div className="mc__ft">
          {v16 && (live || m.state === 'draft') ? <span className="mtc__live"><i />{stt}</span> : <span className={'mc__st' + (live || m.state === 'draft' ? ' is-live' : '')}><i />{stt}</span>}
          {(!v16 || m.state === 'soon') && <Button variant="ghost" size="xs" iconOnly title="Напомнить о старте" onClick={stop}><SIcon name="bell-off" /></Button>}
          <span className="mc__dt">·</span>
          <span className="mc__tm"><SIcon name="clock" /><span>{tm}</span></span>
          <span className="mc__dt">·</span>
          <Facts m={m} />
          <Button variant="ghost" size="xs" iconOnly title="Трансляция" onClick={stop}><SIcon name="tv" /></Button>
          <Button variant="ghost" size="xs" iconOnly className="mc__ib-x" title="Чат" onClick={stop}><SIcon name="chat" /></Button>
        </div>
      </div>
      <div className={'mc__r mtc__r' + (mid ? ' is-mid' : '')}>{mid ? strip2 : strip}{right}</div>
    </article>
  )
}
