/** (D) Лаба: копия MatchCover v3 1:1 — логика раскрытия, прилипания и сжатия та же. Добавлено только место для вкладок «О серии · Map N» (prop tabs, place) — вкладки ушли из центрального блока к шапке (созвон 11.12, Никита).
 *  Шапка-обложка матча v3 (03.12, лаба match-states-d v32, задача 195-1, дирижёр: «вроде отлично — переносим в продукт»): в центре — состояние матча.
 *  От v2: вместо голых часов или счёта — блок 208 × 84 без коробки, три строки (значок и слово цветом состояния · часы, счёт или «Скоро» · подпись), за ним — мягкое свечение цвета состояния.
 *  Состояния: до матча (Сегодня), идёт, завершён, драфт (Дота — страница на Map 1, обложка маленькая), и особые случаи до начала (MatchCase): задержка старта, ждём старта
 *  (время прошло — «Скоро», в минус не уходит), перенос, отмена, замена на матч, замена на турнир.
 *  Наведение: команды расходятся, по бокам от часов — две короткие подписи (только то, чего нет в схеме: почему, когда объявили, кто победил), подпись снизу становится мини-схемой
 *  (линия времени «было → стало», замена «кто ⇄ кто», ход карты). Сжата (прокрутка, вкладка карты) — как v2: просто время или счёт, у особых состояний — значок слева.
 *  Плавность (дирижёр 03.12: «подлагивает»): свечение — градиентом без filter: blur; разлёт — классом на наведении, без :has(); прокрутка — не чаще кадра.
 *  ‼️ Время, причины, имена замен — пример, как в MatchPageHeader. Остальное — как v2. */
import { StreamsButton } from '@/common/StreamsButton'
import { Button } from '@/atoms/Button'
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Breadcrumbs } from '@/atoms/Breadcrumbs'
import { EntityTag, useEntityHref } from '@/atoms/EntityTag'
import { Icon, type IconName } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import { DB } from '@/data/db'
import { PhIcon, PLATFORM } from '@/engine/common/PageHeader'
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
import '@/engine/match/MatchCover/v3/MatchCover.css'   // сверка ДС 04.12: CSS прошлых версий слит сюда
import { t, tdb } from '@/i18n'

/** За сколько px прокрутки обложка сжимается */
const D = 140

export type TabsPlace = 'bar' | 'glued' | 'line' | 'center' | 'right' | 'score' | 'left' | 'merged'
export type MatchCoverProps = { /** v29 (дирижёр 14.12): одна кнопка «Трансляции» без Live; адрес серии по id и дата в крошках */ v29?: boolean; /** пауза между картами — в центре «Перерыв» */ pause?: boolean; tabs?: ReactNode; place?: TabsPlace; state: MatchState; /** особый случай до начала; нет — обычное состояние */ case?: MatchCase; /** вкладка карты — сразу маленькая, не раскрывается */ small?: boolean }

/** Какое состояние показывает центр */
type St = 'break' | 'pre' | 'live' | 'post' | 'draft' | 'startDelay' | 'waiting' | 'delayed' | 'cancel' | 'subMatch' | 'subTour'
const SPECIAL: MatchCase[] = ['startDelay', 'waiting', 'delayed', 'cancel', 'subMatch', 'subTour']
/** Обложка v3 показывает эти особые случаи; остальные (анонс, нет данных) — по-прежнему старой шапкой */
export const coverCase = (c: MatchCase) => c === 'none' || SPECIAL.includes(c)
const stOf = (state: MatchState, c: MatchCase): St =>
  state === 'post' ? 'post' : state === 'live' || state === 'live12' ? 'live' : state === 'draft' ? 'draft' : SPECIAL.includes(c) ? c as St : 'pre'

export function MatchCover({ state, case: mcase = 'none', small = false, tabs, place = 'bar', v29 = false, pause = false }: MatchCoverProps) {
  const ref = useRef<HTMLElement>(null)
  /** f — сжатие «силой» (1 — вкладка карты, 0 — «О серии»); итог --p = max(прокрутка, f) */
  const k = useRef({ f: small ? 1 : 0, run: () => {} })
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const R = document.documentElement, set = (x: number) => el.style.setProperty('--p', String(x))
    set(1); const h1 = el.querySelector<HTMLElement>('.page-cover-card')!.offsetHeight, hc = el.offsetHeight
    const sa = el.querySelector<HTMLElement>('.match-cover-side--a')
    const aw = () => { if (!sa) return; const p0 = el.style.getPropertyValue('--p'); set(1); sa.style.width = 'max-content'; el.style.setProperty('--aw', Math.ceil(sa.getBoundingClientRect().width) + 2 + 'px'); sa.style.width = ''; set(Number(p0) || 0) }
    const bw = () => { const ab = el.querySelector<HTMLElement>('.match-cover-about'); if (ab) el.style.setProperty('--about-w', Math.ceil(ab.getBoundingClientRect().width) + 'px'); const tb = el.querySelector<HTMLElement>('.dct-in > :last-child'); if (tb) el.style.setProperty('--tabs-w', Math.ceil(tb.getBoundingClientRect().width) + 'px') }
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

  const m = seriesMatch(state) as ReturnType<typeof seriesMatch> & { stage?: string }
  const h = tourHead('ti'), href = useEntityHref()
  const T = (id: string) => { let t: ReturnType<typeof team> | null = null; try { t = team(id) } catch { /* нет цифр */ }
    const db = DB() as unknown as { team: (x: string) => { logo?: string } | null; url: (x?: string) => string | null }
    return { id, name: dbx().name(id), logo: t?.logo ?? db.url(db.team(id)?.logo) ?? undefined } }
  const A = T(m.a), B = T(m.b)
  const st: St = pause ? 'break' : stOf(state, mcase)
  const post = st === 'post'
  const [sa, sb] = m.score ?? [0, 0]
  const lose = (t: typeof A) => (post && (t === A ? sb > sa : sa > sb)) || (st === 'cancel' && t === B)
  const name = (t: typeof A) => <span className={'match-cover-name' + (lose(t) ? ' is-lose' : '')}>{t.name}</span>
  return (<>
    <Breadcrumbs className="page-header-crumbs page-header-crumbs" items={[{ label: t('match:cover.tournaments') }, { label: h.name, href: href('tour', m.tour) }, { label: v29 ? `${A.name} — ${B.name} · ${when(m.start)}` : `${A.name} — ${B.name}`, href: v29 ? seriesHref(m.id) : undefined }]} />
    <section ref={ref} className={'page-cover match-cover match-cover is-' + st + ' dct dct--' + place}>
      <div className="page-cover-card">
        <div className="page-cover-blur match-cover-blur">{A.logo && <img className="match-cover-blur-a" src={A.logo} alt="" />}{B.logo && <img className="match-cover-blur-b" src={B.logo} alt="" />}</div>
        <div className="match-cover-row">
          <div className="match-cover-side match-cover-side--a">{A.logo && <img className="match-cover-logo" src={A.logo} alt="" />}{name(A)}</div>
          <span className="match-cover-kick"><Center st={st} A={A} B={B} sa={sa} sb={sb} map={sa + sb + 1} />{tabs && place === 'score' && <span className="dct-kick">{tabs}</span>}</span>
          <div className="match-cover-side match-cover-side--b">{B.logo && <img className={'match-cover-logo' + (st === 'cancel' ? ' is-off' : '')} src={B.logo} alt="" />}{name(B)}</div>
        </div>
        <div className="page-cover-chips">
          <EntityTag kind="tour" id={m.tour} size="s" label={h.name} />
          <span className="page-cover-chip"><span>{m.bo ? `Bo${m.bo}` : t('match:header.series')}</span></span>
          {m.stage && <span className="page-cover-chip"><span>{tdb(m.stage)}</span></span>}
        </div>
        <div className="match-cover-about">
          {tabs && place === 'right' && <div className="dct-about">{tabs}</div>}
          <Popover label={t('match:cover.aboutTour')} align="end" className="page-header-pop page-header-pop--about" trigger={place === 'right'
            ? <Button iconOnly icon="info-outline" aria-label={t('match:cover.aboutTour')} title={t('match:cover.aboutTour')} />
            : <Button iconStart="info-outline">{t('match:cover.aboutTour')}</Button>}>
            <div className="page-header-about__header"><EntityTag kind="tour" id={m.tour} size="m" label={h.name} /></div>
            <PhAbout rows={tourRows('ti')} format={tourFmt('ti')} /></Popover>
          {!post && st !== 'cancel' && (v29 ? <Streams /> : <StreamsButton list={EXAMPLE_STREAMS} live={st === 'live'} />)}
        </div>
        {tabs && place === 'score' && <span className="dct-pre dct-pre--left">{h.name} · {m.bo ? `Bo${m.bo}` : ''}{m.stage ? ' · ' + tdb(m.stage) : ''}</span>}
        {tabs && ['line', 'center', 'left', 'merged', 'score'].includes(place) && <div className="dct-in">
          {place === 'merged' && <span className="dct-pre">{h.name} · {m.bo ? `Bo${m.bo}` : ''}{m.stage ? ' · ' + tdb(m.stage) : ''}</span>}{tabs}</div>}
      </div>
      {tabs && (place === 'bar' || place === 'glued') && <div className="dct-bar">{tabs}</div>}
    </section>
  </>)
}

/** v29: дата и время начала серии для крошек — «21 авг., 17:00» (по Москве) */
const when = (iso: string) => { const d = new Date(iso), o = { timeZone: 'Europe/Moscow' } as const
  return `${d.toLocaleDateString('ru', { ...o, day: 'numeric', month: 'short' })}, ${d.toLocaleTimeString('ru', { ...o, hour: '2-digit', minute: '2-digit' })}` }
/** v29: у серии свой адрес по id — открывается и после окончания (в лабе — ?series=<id>) */
export const seriesHref = (id: string) => { const u = new URL(location.href); u.searchParams.set('series', id.replace('od-', '')); return u.pathname + u.search }
/** v29 (дирижёр 14.12): просто кнопка «Трансляции» — состояния Live в ней нет, Live живёт в центре обложки */
function Streams() {
  return <Popover label={t('common:header.streams')} align="end" className="streams-button-pop" trigger={<Button iconStart="sensors">{t('common:header.streams')}</Button>}>
    <b className="streams-button-pop__t">{t('common:header.streams')}</b>
    {EXAMPLE_STREAMS.map((x, i) => <a key={i} className="streams-button-row" href={x.url ?? '#'} target="_blank" rel="noreferrer">
      {PLATFORM[x.platform].logo}{PLATFORM[x.platform].name}<span className="streams-button-row__lang">{x.lang}</span><Icon name="external" size={16} className="streams-button-row__ext" /></a>)}
  </Popover>
}

type Tm = { id: string; name: string }
type Tone = 'live' | 'warn' | 'bad' | 'on' | 'dim'
type Model = { tone: Tone; icon: IconName; top: string; main: ReactNode; bottom: string; notes: [string, string][]; scheme: ReactNode; mini: ReactNode }

const tk = (k: string, o?: Record<string, unknown>) => t('match:cover.st.' + k, o)
const flip = (s: string, cls = '') => <span className={'match-cover-flip num' + (cls ? ' ' + cls : '')}>{s.split('').map((c, i) => c === ':' || c === '.' ? <i key={i}>{c}</i> : <span key={i}>{c}</span>)}</span>
const score = (a: number, b: number) => <b className="num match-cover-score">{a} : {b}</b>
/** Схема — линия времени: было (зачёркнуто) → стало, над линией ничего, под ней — сдвиг */
const line = (a: string, b: string, mid = '', p = 1, strike = true) => <span className="match-cover-tl">{strike ? <s>{a}</s> : <span>{a}</span>}<span className="match-cover-line" style={{ '--mcs-p': p } as CSSProperties}>{mid && <em>{mid}</em>}</span><b>{b}</b></span>
/** Ник игрока команды из базы (пример замены) */
const nick = (id: string, i: number) => { const ps = Object.values(((DB() as unknown as { data: { players?: Record<string, { nick: string; team?: string }> } }).data.players) ?? {}).filter((p) => p.team === id); return ps[i]?.nick ?? ps[0]?.nick ?? '—' }

function model(st: St, A: Tm, B: Tm, sa: number, sb: number, map: number): Model {
  const T0 = '17:12'
  const icon = (n: IconName) => <Icon name={n} size={12} />
  const mini = (n: IconName | null, s: ReactNode) => <>{n && icon(n)}{s}</>
  switch (st) {
    case 'pre': return { tone: 'dim', icon: 'clock', top: tk('top.today'), main: flip(T0), bottom: tk('bot.pre', { t: tk('h.hmin', { h: 1, m: 4 }) }),
      notes: [[tk('n.h2h'), '0 : 1'], [tk('n.series'), tk('v.bestOf', { n: 2 })]], scheme: line(tk('now'), T0, tk('h.hmin', { h: 1, m: 4 }), .35, false), mini: mini(null, flip(T0)) }
    case 'break': return { tone: 'dim', icon: 'hourglass', top: 'Перерыв', main: score(sa, sb), bottom: `Дальше Map ${map} · драфт скоро`,
      notes: [['Счёт серии', `${sa} : ${sb}`], ['Следующая', `Map ${map}`]], scheme: <span className="match-cover-icon">{`Map ${map}`}<b>драфт скоро</b></span>, mini: mini('hourglass', score(sa, sb)) }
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
    case 'cancel': return { tone: 'bad', icon: 'cancel', top: tk('top.cancel'), main: flip(T0, 'is-struck'), bottom: tk('bot.wo', { team: A.name }),
      notes: [[tk('n.noLink'), B.name], [tk('n.wo'), A.name]], scheme: <span className="match-cover-icon"><s>{T0}</s><Icon name="cancel" size={11} /><b>{tk('s.wo')}</b></span>, mini: mini('cancel', flip(T0, 'is-struck')) }
    case 'subMatch': case 'subTour': {
      const sub = st === 'subMatch', tm = sub ? A : B, out = nick(tm.id, sub ? 3 : 1), inn = sub ? 'Ghost' : 'Ace'
      return { tone: sub ? 'warn' : 'on', icon: sub ? 'swap' : 'person-add', top: tk(sub ? 'top.subMatch' : 'top.subTour'), main: flip(T0), bottom: `${tm.name} · ${inn}`,
        notes: [[tk('n.team'), tm.name], [tk('n.sub'), tk(sub ? 'v.forMatch' : 'v.forTour')]], scheme: <span className="match-cover-icon"><s>{out}</s><Icon name="swap" size={11} /><b>{inn}</b></span>, mini: mini(sub ? 'swap' : 'person-add', flip(T0)) }
    }
  }
}

/** Центр обложки: покой — три строки и свечение; наведение — разлёт команд, подписи по бокам, схема вместо подписи */
function Center({ st, A, B, sa, sb, map }: { st: St; A: Tm; B: Tm; sa: number; sb: number; map: number }) {
  const f = model(st, A, B, sa, sb, map)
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

