/** Лаба adaptive-matches v3 — «Главные матчи» на планшете и телефоне. От 1200 — TopBanner v2 продукта.
 *  У TopBanner на узком окне раскрытая афиша сжималась, по краям торчали куски соседей, подпись резалась.
 *  Здесь — по одной афише во всю ширину, листается пальцем (scroll-snap), полоски снизу — какая по счёту; подпись — та же, что у TopBanner
 *  (повод, команды, когда), повод — одной строкой. Подборка, порядок и картинки — те же правила, что в v2 (topOf, сцены без повторов).
 *  Повод — одной строкой с многоточием, как на компьютере (v4: «длинные названия — везде по одному правилу»). */
import { useMemo, useRef, useState } from 'react'
import { t } from '@/i18n'
import { DB } from '@/data/db'
import { EntityTag } from '@/atoms/EntityTag'
import { TopBanner as Wide, type TopBannerProps } from '@/engine/schedule/TopBanner'
import { type TopMatch, isLive, why, subOf, stateOf, time, day, topOf } from '@/engine/schedule/TopBanner/v1/data'
import duel from '@/engine/schedule/TopBanner/v2/img/duel.jpg'
import final from '@/engine/schedule/TopBanner/v2/img/final.jpg'
import underdog from '@/engine/schedule/TopBanner/v2/img/underdog.jpg'
import favorite from '@/engine/schedule/TopBanner/v2/img/favorite.jpg'
import exTeam from '@/engine/schedule/TopBanner/v2/img/ex-team.jpg'
import player from '@/engine/schedule/TopBanner/v2/img/player.jpg'
import { useNarrow } from './narrow'

export * from '@/engine/schedule/TopBanner'
export function TopBanner(p: TopBannerProps) {
  const narrow = useNarrow()
  if (!narrow) return <Wide {...p} />
  return <Narrow {...p} />
}

// сцены — как в TopBanner v2: по поводу матча, в подборке без повторов
const ORDER = [player, favorite, underdog, exTeam, duel, final]
function scenes(M: TopMatch[]) {
  const want = (m: TopMatch) => (m.state === 'live' && m.series[0] === m.series[1] && m.map === m.bo) ? duel : /(^|\s)финал/i.test(m.stage) ? final : isLive(m) ? player : favorite
  const used = new Set<string>()
  return M.map((m) => { const w = want(m), pick = !used.has(w) ? w : ORDER.find((x) => !used.has(x)) ?? w; used.add(pick); return pick })
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const short = (id: string) => { const x = (DB() as any).team(id) as { name?: string; mid?: string } | undefined; return x?.mid || x?.name || id }

function Narrow({ matches, pool = [], now, clock, href = (m) => '#match-' + m.id, top = 6 }: TopBannerProps) {
  const M = useMemo(() => topOf([...matches, ...pool.filter((x) => !matches.some((m) => m.id === x.id))], top), [matches, pool, top])
  const IMG = useMemo(() => scenes(M), [M])
  const track = useRef<HTMLDivElement>(null), [cur, setCur] = useState(0)
  if (!M.length) return null
  const go = (i: number) => { const el = track.current; if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' }) }
  return <section className="nb" aria-label={t('schedule:topBanner.title')}>
    <div ref={track} className="nb__track" onScroll={(e) => { const el = e.currentTarget; setCur(Math.round(el.scrollLeft / Math.max(1, el.clientWidth))) }}>
      {M.map((m, i) => <a key={m.id} className="nb__slide" href={href(m)}>
        <span className="nb__img" style={{ backgroundImage: `url(${IMG[i]})` }} aria-hidden />
        <span className="nb__cap">
          <b className="nb__why">{why(m).fact ? subOf(m, now) : why(m).title}</b>
          <span className="nb__teams"><EntityTag kind="team" id={m.a} size="s" label={short(m.a)} plain /><small>{t('schedule:topBanner.vs')}</small><EntityTag kind="team" id={m.b} size="s" label={short(m.b)} plain /></span>
          <span className={'nb__when num' + (isLive(m) ? ' is-live' : '')}>{isLive(m) ? t('schedule:topBanner.live') + ' · ' + stateOf(m, now, clock)
            : m.state === 'soon' ? t('schedule:topBanner.at', { day: day(m.start!, now), time: time(m.start!) }) : stateOf(m, now, clock)}</span>
        </span>
      </a>)}
    </div>
    {M.length > 1 && <div className="nb__bars" role="tablist">{M.map((m, i) => <button key={m.id} type="button" role="tab" aria-selected={i === cur} aria-label={short(m.a) + ' — ' + short(m.b)} className={i === cur ? 'is-on' : ''} onClick={() => go(i)}><i /></button>)}</div>}
  </section>
}
