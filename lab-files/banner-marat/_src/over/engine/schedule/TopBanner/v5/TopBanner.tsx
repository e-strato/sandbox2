/** «Главные матчи» v5 (18.12; лаба banner-games v3; GoatScout UX-02): матчи — из списка страницы после фильтров. Выбрал игру, турнир или вкладку — баннер меняется вместе со списком;
 *  подходящих матчей нет — блока нет. Афиша ведёт в свою серию. Картинка — по игре (scenes.ts), над поводом — знак и название игры, логотипы команд — на полотнищах картинки.
 *  Афиш — от пяти: в открытой вкладке меньше — добираем остальными матчами того же фильтра (дирижёр 18.12). Четыре и больше — лента по кругу, как в v4;
 *  матчей нет и во всём фильтре: три — ряд по центру, два — обе афиши раскрыты, один — широкая афиша по центру. Уже 1000 — по одной, листается пальцем, как в v3.
 *  Вид и движение — v4. Откат — index.ts на v4 вместе с SchedulePageSite v14. */
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { t } from '@/i18n'
import { DB } from '@/data/db'
import { Button } from '@/atoms/Button'
import { EntityTag } from '@/atoms/EntityTag'
import { GameIcon } from '../../GameIcon'
import type { SeriesView, TeamRef } from '../../model'
import { useMagnet } from '../v1/TopBanner'
import { GAME_NAME, slidesOf, type Slide } from './data'
import '../v2/TopBanner.css'
import '../v3/TopBanner.css'
import '../v4/TopBanner.css'
import './TopBanner.css'
import { BannerArt, useBannerStage } from '~lab/art/Desktop'
import '~lab/marat.css'
import { specOf } from '~lab/spec'

export type TopBannerProps = {
  /** Серии списка — уже после фильтров страницы */ series: SeriesView[]
  /** Чем добрать до пяти афиш: остальные матчи того же фильтра — из вкладок «Live» и «Скоро» */ more?: SeriesView[]
  /** «Сейчас» страницы, мс */ now: number
  /** Зона показа из входа (ScheduleView.timezone) */ timezone: string
  /** «Скрывать счёт»: афиша не выдаёт равный счёт и события матча */ spoil?: boolean
  /** Адрес серии; нет — афиша не нажимается */ href: (s: SeriesView) => string | undefined
}

export function TopBanner({ series, more = [], now, timezone, spoil, href }: TopBannerProps) {
  const M = slidesOf(series, more, { now, timezone, spoil }), any = M.length > 0
  const box = useRef<HTMLDivElement>(null), [w, setW] = useState(0)
  // обёртка — display: contents (баннер прилипает за родителя страницы), поэтому ширину меряем у родителя
  useLayoutEffect(() => { const el = box.current?.parentElement; if (!el) return; const ro = new ResizeObserver(() => setW(el.clientWidth)); ro.observe(el); setW(el.clientWidth); return () => ro.disconnect() }, [any])
  if (!any) return null
  const key = M.map((m) => m.id).join()   // другой набор матчей — лента с начала
  return <div ref={box} className="top-banner3 gs-desktop-art">{w > 0 && (w < 1000 ? <Narrow key={key} M={M} href={href} /> : <Wide key={key} M={M} href={href} />)}</div>
}

type RowProps = { M: Slide[]; href: TopBannerProps['href'] }
/** Размеры при ширине ряда от 1060: афиша 200 × 300, раскрытая 534 × 300 (16 : 9), единственная 800 × 300 */
const G = { w: 200, wf: 534, solo: 800, h: 300, gap: 12, dur: 6000 }

function Wide({ M, href }: RowProps) {
  const N = M.length, loop = N >= 4, pair = N === 2, L = (N === 4 ? [0, 1, 2, 3] : loop ? [0, 1, 2] : [0]).flatMap((c) => M.map((m) => ({ c, m })))   // лента: три копии подряд — листается по кругу без шва; афиш четыре — ещё одна, иначе на широком экране виден край
  const [at, setAt] = useState(loop ? N : 0), [still, setStill] = useState(true), [vw, setVw] = useState(0), [hover, setHover] = useState(false)
  const view = useRef<HTMLDivElement>(null), box = useRef<HTMLElement>(null)
  useMagnet(box)
  const stage = useBannerStage()   // Марат: один холст с движением переезжает на раскрытую афишу
  useLayoutEffect(() => { const el = view.current; if (!el) return; const ro = new ResizeObserver(() => setVw(el.clientWidth)); ro.observe(el); setVw(el.clientWidth); return () => ro.disconnect() }, [])
  useEffect(() => { if (still) { const r = requestAnimationFrame(() => setStill(false)); return () => cancelAnimationFrame(r) } }, [still])
  const next = () => setAt((a) => (loop ? a + 1 : (a + 1) % N))
  // ушли в первую или третью копию — тихо вернуться в среднюю
  const settle = () => { if (loop && (at < N || at >= 2 * N)) { setStill(true); setAt(N + (at % N)) } }
  const k = vw ? Math.min(1, vw / (pair ? 2 * G.wf + G.gap : 1060)) : 1, w = G.w * k, h = G.h * k, wf = (N === 1 ? G.solo : G.wf) * k
  const x = loop ? vw / 2 - (at * (w + G.gap) + wf / 2) : (vw - (wf + (N - 1) * ((pair ? wf : w) + G.gap))) / 2
  const style = { '--tb-w': w + 'px', '--tb-wf': wf + 'px', '--tb-h': h + 'px', '--tb-k': k } as CSSProperties
  return (
    <section ref={box} className={'top-banner2' + (still ? ' is-still' : '') + (N === 1 ? ' top-banner5--solo' : '')} style={style} aria-label={t('schedule:topBanner.title')} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="top-banner2__view" ref={view}>
        <div className="top-banner2__track" style={{ transform: `translateX(${x}px)` }} onTransitionEnd={(e) => { if (e.target === e.currentTarget) settle() }}>
          {L.map(({ c, m }, j) => <Card key={c + m.id} stage={stage} m={m} on={pair || j === at} href={href(m.s)} onPick={() => setAt(j)} />)}
        </div>
      </div>
      {N > 2 && <div className="top-banner2__bars" role="tablist">
        {M.map((m, i) => { const on = i === at % N
          return <Button key={m.id} variant="ghost" size="xs" role="tab" aria-selected={on} aria-label={m.teams.map((q) => q.name).join(' — ')} className={'top-banner2__bar top-banner5__bar' + (on ? ' is-on' : '')} onClick={() => setAt(loop ? N + i : i)}>
            {on && <i key={at} className={hover ? 'is-paused' : ''} style={{ animationDuration: G.dur + 'ms' }} onAnimationEnd={next} />}</Button> })}
      </div>}
    </section>
  )
}

/** Афиша или раскрытая. Раскрытая — ссылка на серию (клик по тегу ведёт на команду) */
function Card({ m, on, href, onPick, stage }: { stage: ReturnType<typeof useBannerStage>; m: Slide; on: boolean; href?: string; onPick: () => void }) {
  const spec = specOf(m.s)
  const open = () => { if (!on) onPick(); else if (href) location.href = href }
  return (
    <div className={'top-banner2__card' + (on ? ' is-on' : '')} role="link" tabIndex={0} aria-label={on ? t('schedule:topBanner.open') : m.teams.map((x) => x.name).join(' — ')} onClick={open} onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) open() }}>
      <span className="top-banner2__img" aria-hidden><Scene m={m} />{spec && <BannerArt stage={stage} spec={spec} on={on} />}</span><span className="top-banner2__shade" aria-hidden />
      {[false, true].map((big) => <div key={String(big)} className={'top-banner2__cap ' + (big ? 'top-banner4__big' : 'top-banner4__small')} inert={big !== on}>
        {!spec && <GameName m={m} />}
        <b className="top-banner2__why">{big ? m.hook.split(' ').map((q, i) => <Fragment key={i}>{i > 0 && ' '}<span className="top-banner4__w" style={{ '--i': i } as CSSProperties}>{q}</span></Fragment>) : m.hook}</b>
        <span className="top-banner2__teams"><Team x={m.teams[0]} /><span className="top-banner2__vs">{t('schedule:topBanner.vs')}</span><Team x={m.teams[1]} /></span>
        <span className={'top-banner2__when' + (m.live ? ' is-live' : '')}>{m.when}</span>
      </div>)}
    </div>
  )
}

function Narrow({ M, href }: RowProps) {
  const [cur, setCur] = useState(0)
  return <section className="top-banner3__n" aria-label={t('schedule:topBanner.title')}>
    <div className="top-banner3__track" onScroll={(e) => { const el = e.currentTarget; setCur(Math.round(el.scrollLeft / Math.max(1, el.clientWidth))) }}>
      {M.map((m) => <a key={m.id} className="top-banner3__slide" href={href(m.s)}>
        <span className="top-banner3__img" aria-hidden><Scene m={m} /></span>
        <span className="top-banner3__cap"><GameName m={m} /><b className="top-banner3__why">{m.hook}</b>
          <span className="top-banner3__teams"><Team x={m.teams[0]} plain /><small>{t('schedule:topBanner.vs')}</small><Team x={m.teams[1]} plain /></span>
          <span className={'top-banner3__when num' + (m.live ? ' is-live' : '')}>{m.when}</span></span>
      </a>)}
    </div>
    {M.length > 1 && <div className="top-banner3__bars" aria-hidden>{M.map((m, i) => <i key={m.id} className={i === cur ? 'is-on' : ''} />)}</div>}
  </section>
}

/** Знак и название игры — первой строкой подписи */
function GameName({ m }: { m: Slide }) { return <span className="top-banner5__game"><GameIcon game={m.game} size={14} />{GAME_NAME[m.game]}</span> }
type InBase = { mid?: string; name?: string; logo?: string } | undefined
/** Картинка кадром 16 : 9; логотипы — на полотнищах, складки ткани видны сквозь них. Нет логотипа — полотнище пустое */
function Scene({ m }: { m: Slide }) {
  return <span className="top-banner5__frame"><span className={'top-banner5__pic' + (m.pic.flip ? ' is-flip' : '')} style={{ backgroundImage: `url(${m.pic.src})` }} />
    {m.teams.map((x, i) => { const d = DB().team(x.id) as InBase, src = x.logo ?? (d?.logo ? DB().url(d.logo) : null)
      return src && <span key={i} className={'top-banner5__cloth top-banner5__cloth--' + (i ? 'r' : 'l')}><img src={src} alt="" /></span> })}</span>
}
/** Команда из базы — тегом с коротким именем; команды входа в базе нет — имя и логотип из входа, нет логотипа — щит */
function Team({ x, plain }: { x: TeamRef; plain?: boolean }) {
  const d = DB().team(x.id) as InBase
  return <EntityTag kind="team" id={x.id} size="s" label={d?.mid ?? d?.name ?? x.name} plain={plain || !d} pic={!d && x.logo ? <img className="entity-tag__logo" src={x.logo} alt="" /> : undefined} />
}
