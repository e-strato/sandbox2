/** Лаба match-crumbs (дирижёр 15.12: «не нравится „21 авг., 15:59“ — уже Map 2 идёт; сделай варианты в лабе»): копия MatchCover v4, меняется только последняя крошка — по варианту (body data-crumb). */
/** Шапка-обложка матча v4 (15.12, задача 312-3; шапка v20 — лаба match-cover-compact, дирижёр 14.12: «v20 перенеси в цикл серии»).
 *  От v3: вкладки «О серии · Map N» — в самой обложке, в правой группе с кнопками («О турнире» — значком); счёт ровно по центру раскрытой (центр 208, а не 128);
 *  в сжатой у часов и счёта ровные отступы (спрятанные строки центра не держат ширину); кнопка «Трансляции» без Live — Live живёт в центре;
 *  крошки над обложкой — «Матчи › турнир › A — B · дата, время» (GS-041: у серии свой адрес по ID).
 *  Данные: data — серия из входа GoatScout (coverOf, ./data.ts), всё в центре — из неё; без data — пример по state / case, как v3 (старые страницы и лабы).
 *  Логика раскрытия, прилипания и сжатия — как v3. */
import { Button } from '@/atoms/Button'
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Breadcrumbs } from '@/atoms/Breadcrumbs'
import { EntityTag, useEntityHref } from '@/atoms/EntityTag'
import { Icon, type IconName } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import { DB } from '@/data/db'
import { PLATFORM } from '@/engine/common/PageHeader'
import { EXAMPLE_STREAMS } from '@/engine/common/PageHeader'
import { PhAbout } from '@/engine/common/PageHeader'
import { tourFmt, tourRows } from '@/engine/common/PageHeader'
import { siteHeadH } from '@/engine/common/useSideSticky'
import { team } from '@/engine/team/data'
import { dbx, seriesMatch } from '@/match/data/series'
import { tourHead } from '@/tournament/data/tour'
import type { MatchCase, MatchState } from '@/match/state'
import '@/engine/common/PageHeader/index.css'   // сверка ДС 04.12: стили PageHeader — через index.css
import '@/engine/common/PageCover/index.css'   // сверка ДС 04.12: стили PageCover — через index.css
import './MatchCover.css'
import '~lab/lab.css'
import type { CoverData } from './data'
import { locale, t, tdb } from '@/i18n'

/** За сколько px прокрутки обложка сжимается */
const D = 140

export type MatchCoverProps = {
  /** серия из входа (coverOf) — центр, команды, турнир, крошки; нет — пример по state / case */ data?: CoverData
  /** вкладки «О серии · Map N» — в правой группе обложки */ tabs?: ReactNode
  /** куда ведёт «Матчи» в крошках */ matchesHref?: string
  /** пример без данных */ state?: MatchState; /** особый случай до начала (пример) */ case?: MatchCase; /** пауза между картами (пример) */ pause?: boolean
  /** вкладка карты — сразу маленькая, не раскрывается */ small?: boolean }

/** Какое состояние показывает центр */
export type St = 'break' | 'forfeit' | 'pre' | 'live' | 'post' | 'draft' | 'startDelay' | 'waiting' | 'delayed' | 'cancel' | 'subMatch' | 'subTour'
const SPECIAL: MatchCase[] = ['startDelay', 'waiting', 'delayed', 'cancel', 'subMatch', 'subTour']
/** Обложка v3 показывает эти особые случаи; остальные (анонс, нет данных) — по-прежнему старой шапкой */
export const coverCase = (c: MatchCase) => c === 'none' || SPECIAL.includes(c)
const stOf = (state: MatchState, c: MatchCase): St =>
  state === 'post' ? 'post' : state === 'live' || state === 'live12' ? 'live' : state === 'draft' ? 'draft' : SPECIAL.includes(c) ? c as St : 'pre'

export function MatchCover({ data, tabs, matchesHref, state = 'live', case: mcase = 'none', small = false, pause = false }: MatchCoverProps) {
  const ref = useRef<HTMLElement>(null)
  /** f — сжатие «силой» (1 — вкладка карты, 0 — «О серии»); итог --p = max(прокрутка, f) */
  const k = useRef({ f: small ? 1 : 0, run: () => {} })
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const R = document.documentElement, set = (x: number) => el.style.setProperty('--p', String(x))
    set(1); const h1 = el.querySelector<HTMLElement>('.page-cover-card')!.offsetHeight, hc = el.offsetHeight
    const sa = el.querySelector<HTMLElement>('.match-cover-side--a')
    const aw = () => { if (!sa) return; const p0 = el.style.getPropertyValue('--p'); set(1); sa.style.width = 'max-content'; el.style.setProperty('--aw', Math.ceil(sa.getBoundingClientRect().width) + 2 + 'px'); sa.style.width = ''; set(Number(p0) || 0) }
    const bw = () => { const ab = el.querySelector<HTMLElement>('.match-cover-about'); if (ab) el.style.setProperty('--about-w', Math.ceil(ab.getBoundingClientRect().width) + 'px'); }
    aw(); bw(); document.fonts?.ready.then(() => { aw(); bw(); k.current.run() })
    set(0); const dh = el.offsetHeight - hc
    R.style.setProperty('--page-head-bottom', siteHeadH() - 1 + h1 + 'px')
    const top0 = el.getBoundingClientRect().top + window.scrollY
    // отступ снизу добирает только сжатие от прокрутки; is-compact — центр в сжатом виде (с половины сжатия)
    const run = () => { const sp = Math.max(0, Math.min(1, (window.scrollY - (top0 - siteHeadH())) / D)), x = Math.max(sp, k.current.f)
      set(x); el.style.marginBottom = Math.min(sp, x) * dh + 'px'; el.classList.toggle('is-stuck', x > 0); el.classList.toggle('is-compact', x > .5) }
    k.current.run = run
    let raf = 0; const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; run() }) }
    run(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); R.style.removeProperty('--page-head-bottom') }
  }, [])
  useLayoutEffect(() => {
    const to = small ? 1 : 0, from = k.current.f; if (from === to) return
    const t0 = performance.now(); let raf = 0
    const step = (t: number) => { const a = Math.min(1, (t - t0) / 220), e = 1 - Math.pow(1 - a, 3)
      k.current.f = from + (to - from) * e; k.current.run(); if (a < 1) raf = requestAnimationFrame(step) }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [small])

  const href = useEntityHref()
  const c = data ?? example(state, mcase, pause)
  const { A, B, st } = c
  const post = st === 'post'
  const [sa, sb] = c.score ?? [0, 0]
  const lose = (x: Tm) => (post && (x === A ? sb > sa : sa > sb)) || (st === 'cancel' && x === B) || (st === 'forfeit' && c.winner !== undefined && c.winner !== x.id)
  const name = (x: Tm) => <span className={'match-cover-name' + (lose(x) ? ' is-lose' : '')}>{x.name}</span>
  const tourId = c.tour?.id
  return (<>
    <Breadcrumbs className="page-header-crumbs page-header-crumbs" items={[{ label: t('common:nav.matches'), href: matchesHref }, ...(c.tour ? [{ label: c.tour.name, href: tourId ? href('tour', tourId) : undefined }] : []),
      { label: crumb(c) }]} />
    <section ref={ref} className={'page-cover match-cover match-cover--v4 is-' + (st === 'forfeit' ? 'cancel' : st)}>
      <div className="page-cover-card">
        <div className="page-cover-blur match-cover-blur">{A.logo && <img className="match-cover-blur-a" src={A.logo} alt="" />}{B.logo && <img className="match-cover-blur-b" src={B.logo} alt="" />}</div>
        <div className="match-cover-row">
          <div className="match-cover-side match-cover-side--a">{A.logo && <img className={'match-cover-logo' + (lose(A) && st !== 'post' ? ' is-off' : '')} src={A.logo} alt="" />}{name(A)}</div>
          <span className="match-cover-kick"><Center f={c.center} /></span>
          <div className="match-cover-side match-cover-side--b">{B.logo && <img className={'match-cover-logo' + (lose(B) && st !== 'post' ? ' is-off' : '')} src={B.logo} alt="" />}{name(B)}</div>
        </div>
        <div className="page-cover-chips">
          {c.tour && (tourId ? <EntityTag kind="tour" id={tourId} size="s" label={c.tour.name} /> : <span className="page-cover-chip"><span>{c.tour.name}</span></span>)}
          <span className="page-cover-chip"><span>{c.bo ? `Bo${c.bo}` : t('match:header.series')}</span></span>
          {c.stage && <span className="page-cover-chip"><span>{tdb(c.stage)}</span></span>}
        </div>
        <div className="match-cover-about">
          {tabs && <div className="match-cover-tabs">{tabs}</div>}
          <Popover label={t('match:cover.aboutTour')} align="end" className="page-header-pop page-header-pop--about"
            trigger={<Button iconOnly icon="info-outline" aria-label={t('match:cover.aboutTour')} title={t('match:cover.aboutTour')} />}>
            <div className="page-header-about__header">{c.tour && (tourId ? <EntityTag kind="tour" id={tourId} size="m" label={c.tour.name} /> : <b>{c.tour.name}</b>)}</div>
            <PhAbout rows={tourRows('ti')} format={tourFmt('ti')} /></Popover>
          {!post && st !== 'cancel' && st !== 'forfeit' && <Streams />}
        </div>
      </div>
    </section>
  </>)
}

/** Последняя крошка по варианту лабы */
function crumb(c: CoverData): ReactNode {
  const v = document.body.dataset.crumb, ab = `${c.A.name} — ${c.B.name}`, [sa, sb] = c.score ?? [0, 0]
  const date = c.start ? new Date(c.start).toLocaleDateString(locale(), { timeZone: c.tz, day: 'numeric', month: 'long' }) : ''
  const going = c.st === 'live' || c.st === 'draft' || c.st === 'break'
  switch (v) {
    case 'date': return date ? `${ab} · ${date}` : ab
    case 'state': return going ? `${ab} · ${c.st === 'draft' ? 'драфт' : c.st === 'break' ? 'перерыв'  : 'идёт'} Map ${sa + sb + 1}` : c.st === 'post' ? `${ab} · ${date}` : c.start ? `${ab} · ${when(c.start, c.tz)}` : ab
    case 'stage': return [ab, c.stage && tdb(c.stage), date].filter(Boolean).join(' · ')
    case 'none': return ab
    // v6, v7 (дирижёр 15.12): дата, время в скобках — моноширинным
    case 'mono': case 'monoMon': { if (!c.start) return ab
      const d = new Date(c.start), o = { timeZone: c.tz } as const
      const dd = v === 'mono' ? d.toLocaleDateString('en-GB', { ...o, day: '2-digit', month: '2-digit' }).replace('/', '.') : d.toLocaleDateString(locale(), { ...o, day: 'numeric', month: 'short' })
      const hh = d.toLocaleTimeString('en-GB', { ...o, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      return <>{ab} · <span className="lab-crumb-num">{dd} ({hh})</span></> }
    default: return c.start ? `${ab} · ${when(c.start, c.tz)}` : ab
  }
}

/** Пример без данных — как v3: матч страницы по состоянию лабы */
function example(state: MatchState, mcase: MatchCase, pause: boolean): CoverData {
  const m = seriesMatch(state) as ReturnType<typeof seriesMatch> & { stage?: string }
  const T = (id: string) => { let x: ReturnType<typeof team> | null = null; try { x = team(id) } catch { /* нет цифр */ }
    const db = DB() as unknown as { team: (q: string) => { logo?: string } | null; url: (q?: string) => string | null }
    return { id, name: dbx().name(id), logo: x?.logo ?? db.url(db.team(id)?.logo) ?? undefined } }
  const A = T(m.a), B = T(m.b), st: St = pause ? 'break' : stOf(state, mcase), [sa, sb] = m.score ?? [0, 0]
  return { id: m.id, A, B, st, tour: { id: m.tour, name: tourHead('ti').name }, bo: m.bo ?? null, stage: m.stage ?? null, start: m.start ?? null, tz: 'Europe/Moscow',
    score: m.score ?? null, center: model(st, A, B, sa, sb, sa + sb + 1) }
}

/** Дата и время начала серии для крошек — «21 авг., 17:00» (в зоне показа входа) */
const when = (iso: string, tz: string) => { const d = new Date(iso), o = { timeZone: tz } as const, lng = locale()
  return `${d.toLocaleDateString(lng, { ...o, day: 'numeric', month: 'short' })}, ${d.toLocaleTimeString('en-GB', { ...o, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })}` }
/** v29 (дирижёр 14.12): просто кнопка «Трансляции» — состояния Live в ней нет, Live живёт в центре обложки */
function Streams() {
  return <Popover label={t('common:header.streams')} align="end" className="streams-button-pop" trigger={<Button iconStart="sensors">{t('common:header.streams')}</Button>}>
    <b className="streams-button-pop__t">{t('common:header.streams')}</b>
    {EXAMPLE_STREAMS.map((x, i) => <a key={i} className="streams-button-row" href={x.url ?? '#'} target="_blank" rel="noreferrer">
      {PLATFORM[x.platform].logo}{PLATFORM[x.platform].name}<span className="streams-button-row__lang">{x.lang}</span><Icon name="external" size={16} className="streams-button-row__ext" /></a>)}
  </Popover>
}

type Tm = { id: string; name: string }
export type Tone = 'live' | 'warn' | 'bad' | 'on' | 'dim'
/** Центр обложки: значок и слово · часы, счёт или «Скоро» · подпись; наведение — подписи по бокам и схема */
export type Model = { tone: Tone; icon: IconName; top: string; main: ReactNode; bottom: string; notes: [string, string][]; scheme: ReactNode; mini: ReactNode }

export const tk = (k: string, o?: Record<string, unknown>) => t('match:cover.st.' + k, o)
export const flip = (s: string, cls = '') => <span className={'match-cover-flip num' + (cls ? ' ' + cls : '')}>{s.split('').map((c, i) => c === ':' || c === '.' ? <i key={i}>{c}</i> : <span key={i}>{c}</span>)}</span>
export const score = (a: number, b: number) => <b className="num match-cover-score">{a} : {b}</b>
/** Схема — линия времени: было (зачёркнуто) → стало, над линией ничего, под ней — сдвиг */
export const line = (a: string, b: string, mid = '', p = 1, strike = true) => <span className="match-cover-tl">{strike ? <s>{a}</s> : <span>{a}</span>}<span className="match-cover-line" style={{ '--mcs-p': p } as CSSProperties}>{mid && <em>{mid}</em>}</span><b>{b}</b></span>
/** Ник игрока команды из базы (пример замены) */
const nick = (id: string, i: number) => { const ps = Object.values(((DB() as unknown as { data: { players?: Record<string, { nick: string; team?: string }> } }).data.players) ?? {}).filter((p) => p.team === id); return ps[i]?.nick ?? ps[0]?.nick ?? '—' }

function model(st: St, A: Tm, B: Tm, sa: number, sb: number, map: number): Model {
  const T0 = '17:12'
  const icon = (n: IconName) => <Icon name={n} size={12} />
  const mini = (n: IconName | null, s: ReactNode) => <>{n && icon(n)}{s}</>
  switch (st) {
    case 'pre': return { tone: 'dim', icon: 'clock', top: tk('top.today'), main: flip(T0), bottom: tk('bot.pre', { t: tk('h.hmin', { h: 1, m: 4 }) }),
      notes: [[tk('n.h2h'), '0 : 1'], [tk('n.series'), tk('v.bestOf', { n: 2 })]], scheme: line(tk('now'), T0, tk('h.hmin', { h: 1, m: 4 }), .35, false), mini: mini(null, flip(T0)) }
    case 'break': return breakModel(sa, sb, map)
    case 'live': return { tone: 'live', icon: 'sensors', top: tk('top.live', { n: map }), main: score(sa, sb), bottom: '33′ · +6,2k',
      notes: [[tk('n.gold'), '+6,2k ' + A.name], [tk('n.kills'), '21 : 14']], scheme: line('0′', '33′', '', .73, false), mini: mini(null, score(sa, sb)) }
    case 'post': return { tone: 'dim', icon: 'flag', top: tk('top.post'), main: score(sa, sb), bottom: tk('bot.end', { t: '19:40' }),
      notes: [[tk('n.winner'), sa > sb ? A.name : B.name], [tk('n.end'), tk('v.at', { t: '19:40' })]],
      scheme: <span className="match-cover-maps">{Array.from({ length: sa + sb }, (_, i) => <i key={i} className={(i % 2 === 0) === (sa > sb) ? 'is-a' : undefined} />)}<b>{sa > sb ? A.name : B.name}</b></span>, mini: mini(null, score(sa, sb)) }
    case 'draft': return { tone: 'on', icon: 'swords', top: tk('top.draft', { n: 14, of: 24 }), main: <span className="match-cover-ticks">{Array.from({ length: 24 }, (_, i) => <i key={i} className={i < 13 ? 'is-past' : i === 13 ? 'is-now' : undefined} />)}</span>, bottom: tk('bot.picks', { team: B.name }),
      notes: [[tk('n.light'), A.name], [tk('n.dark'), B.name]], scheme: <span className="match-cover-icon">{tk('s.picks', { a: A.name, na: 3, b: B.name, nb: 2 })}<b>{tk('s.turn', { team: B.name })}</b></span>, mini: mini('swords', flip(T0)) }
    case 'startDelay': return { tone: 'warn', icon: 'hourglass', top: tk('top.startDelay'), main: flip('18:40'), bottom: tk('bot.was', { t: T0 }),
      notes: [[tk('n.why'), tk('v.prevMatch')], [tk('n.updated'), tk('v.ago', { n: 5 })]], scheme: line(T0, '18:40', '+1:30'), mini: mini('hourglass', flip('18:40')) }
    case 'waiting': return { tone: 'warn', icon: 'hourglass', top: tk('top.waiting'), main: <span className="match-cover-word">{tk('soon')}</span>, bottom: tk('bot.late', { t: tk('h.min', { n: 25 }) }),
      notes: [[tk('n.why'), tk('v.noTeams')], [tk('n.updated'), tk('v.ago', { n: 2 })]], scheme: line(T0, tk('now'), '+25′', .6), mini: mini('hourglass', flip(T0)) }
    case 'delayed': return { tone: 'warn', icon: 'event-repeat', top: tk('top.delayed'), main: flip('04.12'), bottom: tk('bot.at', { t: '16:00' }),
      notes: [[tk('n.why'), tk('v.organizer')], [tk('n.announced'), tk('v.dateAt', { d: '01.12', t: '21:00' })]], scheme: line('02.12', '04.12', '16:00'), mini: mini('event-repeat', flip('04.12')) }
    case 'cancel': case 'forfeit': return { tone: 'bad', icon: 'cancel', top: tk('top.cancel'), main: flip(T0, 'is-struck'), bottom: tk('bot.wo', { team: A.name }),
      notes: [[tk('n.noLink'), B.name], [tk('n.wo'), A.name]], scheme: <span className="match-cover-icon"><s>{T0}</s><Icon name="cancel" size={11} /><b>{tk('s.wo')}</b></span>, mini: mini('cancel', flip(T0, 'is-struck')) }
    case 'subMatch': case 'subTour': {
      const sub = st === 'subMatch', tm = sub ? A : B, out = nick(tm.id, sub ? 3 : 1), inn = sub ? 'Ghost' : 'Ace'
      return { tone: sub ? 'warn' : 'on', icon: sub ? 'swap' : 'person-add', top: tk(sub ? 'top.subMatch' : 'top.subTour'), main: flip(T0), bottom: `${tm.name} · ${inn}`,
        notes: [[tk('n.team'), tm.name], [tk('n.sub'), tk(sub ? 'v.forMatch' : 'v.forTour')]], scheme: <span className="match-cover-icon"><s>{out}</s><Icon name="swap" size={11} /><b>{inn}</b></span>, mini: mini(sub ? 'swap' : 'person-add', flip(T0)) }
    }
  }
}

/** Пауза между картами — счёт серии и какая карта дальше */
export const breakModel = (sa: number, sb: number, map: number): Model => ({ tone: 'dim', icon: 'hourglass', top: tk('top.break'), main: score(sa, sb), bottom: tk('bot.next', { n: map }),
  notes: [[tk('n.score'), `${sa} : ${sb}`], [tk('n.next'), `Map ${map}`]], scheme: <span className="match-cover-icon">{`Map ${map}`}<b>{tk('s.draftSoon')}</b></span>, mini: <><Icon name="hourglass" size={12} />{score(sa, sb)}</> })

/** Центр обложки: покой — три строки и свечение; наведение — разлёт команд, подписи по бокам, схема вместо подписи */
function Center({ f }: { f: Model }) {
  const [, setOn] = useState(false)
  const spread = (e: { currentTarget: HTMLElement }, on: boolean) => { e.currentTarget.closest('.match-cover-row')?.classList.toggle('is-spread', on); setOn(on) }
  return (
    <button type="button" className={'match-cover-c is-' + f.tone} aria-label={f.top}
      onMouseEnter={(e) => spread(e, true)} onMouseLeave={(e) => spread(e, false)} onFocus={(e) => spread(e, true)} onBlur={(e) => spread(e, false)}>
      <span className="match-cover-glow" aria-hidden />
      <span className="match-cover-top"><Icon name={f.icon} size={12} /><span>{f.top}</span></span>
      <span className="match-cover-main">{f.main}</span>
      <span className="match-cover-mini">{f.mini}</span>
      <span className="match-cover-bot"><span className="match-cover-subtitle">{f.bottom}</span><span className="match-cover-scheme">{f.scheme}</span></span>
      {f.notes[0] && <span className="match-cover-note match-cover-note--l"><small>{f.notes[0][0]}</small><b>{f.notes[0][1]}</b></span>}
      {f.notes[1] && <span className="match-cover-note match-cover-note--r"><small>{f.notes[1][0]}</small><b>{f.notes[1][1]}</b></span>}
    </button>)
}

