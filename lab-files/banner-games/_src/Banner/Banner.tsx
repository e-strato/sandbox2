/** «Главные матчи» — кандидат в v5 (18.12): вид TopBanner v4, матчи — из списка страницы после фильтров (игра, турнир, вкладка); подходящих нет — блока нет.
 *  Четыре и больше — лента по кругу, как в v4; два-три — ряд по центру без повторов; один — афиша во всю ширину.
 *  Знак игры: data-v="v1" — перед временем, "v2" — значком в углу афиши. */
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { t } from '@/i18n'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { EntityTag } from '@/atoms/EntityTag'
import { GAMES } from '@/engine/schedule/data'
import { useMagnet } from '@/engine/schedule/TopBanner/v1/TopBanner'
import '@/engine/schedule/TopBanner/v2/TopBanner.css'
import '@/engine/schedule/TopBanner/v4/TopBanner.css'
import type { SeriesView, TeamRef } from '@/engine/schedule/model'
import { DB } from '@/data/db'
import { slidesOf, type Slide } from './data'
import './Banner.css'

const G = { w: 200, wf: 534, h: 300, gap: 12, dur: 6000 }
const MARK = ({ v1: 'line', v2: 'corner' } as Record<string, 'line' | 'corner' | undefined>)[document.body.dataset.v ?? '']   // v3, v4: игру видно по картинке
type Props = { series: SeriesView[]; now: number; href: (s: SeriesView) => string | undefined }

export function Banner({ series, now, href }: Props) {
  const M = slidesOf(series, now), key = M.map((m) => m.id).join()
  if (!M.length) return null
  return <Row key={key} M={M} href={href} />
}

function Row({ M, href }: { M: Slide[]; href: Props['href'] }) {
  const N = M.length, loop = N >= 4, L = useMemo(() => (loop ? [0, 1, 2] : [0]).flatMap((c) => M.map((_, i) => ({ c, i }))), [N, loop])   // eslint-disable-line react-hooks/exhaustive-deps
  const [at, setAt] = useState(loop ? N : 0), [still, setStill] = useState(true), [vw, setVw] = useState(0), [hover, setHover] = useState(false)
  const view = useRef<HTMLDivElement>(null), box = useRef<HTMLElement>(null)
  useMagnet(box)
  useLayoutEffect(() => { const el = view.current; if (!el) return; const ro = new ResizeObserver(() => setVw(el.clientWidth)); ro.observe(el); setVw(el.clientWidth); return () => ro.disconnect() }, [])
  useEffect(() => { if (still) { const r = requestAnimationFrame(() => setStill(false)); return () => cancelAnimationFrame(r) } }, [still])
  const next = () => setAt((a) => (loop ? a + 1 : (a + 1) % N))
  const settle = () => { if (loop && (at < N || at >= 2 * N)) { setStill(true); setAt(N + (((at % N) + N) % N)) } }
  const k = vw ? Math.min(1, vw / 1060, (vw - 64) / G.wf) : 1, small = k < 0.8, w = G.w * k, h = G.h * k, wf = N === 1 ? vw : G.wf * k
  const x = loop ? vw / 2 - (at * (w + G.gap) + wf / 2) : (vw - (wf + (N - 1) * (w + G.gap))) / 2
  const cur = ((at % N) + N) % N, style = { '--tb-w': w + 'px', '--tb-wf': wf + 'px', '--tb-h': h + 'px', '--tb-k': k } as CSSProperties
  return (
    <section ref={box} className={'top-banner2' + (still ? ' is-still' : '') + (small ? ' is-small' : '') + (N === 1 ? ' banner--solo' : '')} style={style} aria-label={t('schedule:topBanner.title')} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="top-banner2__view" ref={view}>
        <div className="top-banner2__track" style={{ transform: `translateX(${x}px)` }} onTransitionEnd={(e) => { if (e.target === e.currentTarget) settle() }}>
          {L.map(({ c, i }, j) => <Card key={c + M[i].id} m={M[i]} on={j === at} href={href(M[i].s)} onPick={() => setAt(j)} />)}
        </div>
      </div>
      {N > 1 && <div className="top-banner2__bars" role="tablist">
        {M.map((m, i) => <button key={m.id} type="button" role="tab" aria-selected={i === cur} aria-label={m.teams.map((q) => q.name).join(' — ')} className={'top-banner2__bar' + (i === cur ? ' is-on' : '')} onClick={() => setAt(loop ? N + i : i)}>
          {i === cur && <i key={at} className={hover ? 'is-paused' : ''} style={{ animationDuration: G.dur + 'ms' }} onAnimationEnd={next} />}</button>)}
      </div>}
    </section>
  )
}

function Card({ m, on, href, onPick }: { m: Slide; on: boolean; href?: string; onPick: () => void }) {
  const open = () => { if (!on) onPick(); else if (href) location.href = href }
  const g = GAMES.find((x) => x.id === m.game)!, mark = MARK && <span className={'banner-game banner-game--' + MARK + ' is-' + m.game} title={g.name}><GameIcon game={m.game} size={MARK === 'corner' ? 20 : 14} /></span>
  return (
    <div className={'top-banner2__card' + (on ? ' is-on' : '')} role="link" tabIndex={0} aria-label={on ? t('schedule:topBanner.open') : undefined} onClick={open} onKeyDown={(e) => { if (e.key === 'Enter') open() }}>
      <span className="top-banner2__img" aria-hidden><span className="banner-frame" style={{ backgroundImage: `url(${m.img})` }}>{m.flags && m.teams.map((x, i) => <Cloth key={x.id + i} x={x} side={i ? 'r' : 'l'} />)}</span></span><span className="top-banner2__shade" aria-hidden />
      {MARK === 'corner' && mark}
      {[false, true].map((big) => <div key={String(big)} className={'top-banner2__cap ' + (big ? 'top-banner4__big' : 'top-banner4__small')} inert={big !== on}>
        <b className="top-banner2__why">{big ? m.hook.split(' ').map((q, i) => <Fragment key={i}>{i > 0 && ' '}<span className="top-banner4__w" style={{ '--i': i } as CSSProperties}>{q}</span></Fragment>) : m.hook}</b>
        <span className="top-banner2__teams"><Team x={m.teams[0]} /><span className="top-banner2__vs">{t('schedule:topBanner.vs')}</span><Team x={m.teams[1]} /></span>
        <span className={'top-banner2__when' + (m.live ? ' is-live' : '')}>{MARK === 'line' && mark}{m.when}</span>
      </div>)}
    </div>
  )
}
/** Логотип на полотнище: отпечатан на ткани — складки и свет картинки видны сквозь него. Нет логотипа — полотнище пустое */
function Cloth({ x, side }: { x: TeamRef; side: 'l' | 'r' }) {
  const d = DB().team(x.id) as { logo?: string } | undefined, src = x.logo ?? (d?.logo ? DB().url(d.logo) : null)
  return src ? <span className={'banner-cloth banner-cloth--' + side}><img src={src} alt="" /></span> : null
}
/** Команда из базы — тегом со своим коротким именем; команды входа в базе нет — имя и лого из входа, нет лого — щит */
function Team({ x }: { x: TeamRef }) {
  const d = DB().team(x.id) as { mid?: string; name?: string } | undefined
  return <EntityTag kind="team" id={x.id} size="s" label={d?.mid ?? d?.name ?? x.name} plain={!d} pic={!d && x.logo ? <img className="entity-tag__pic" src={x.logo} alt="" /> : undefined} />
}
