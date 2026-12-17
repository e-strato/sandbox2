/** ЛАБА card-cs-lol v5 (задача Никиты 17.12, Figma «Cards & Matches (CS, LOL) 17.12»): копия ui/src/engine/schedule/LiveCard/v4, у CS2 —
 *  столбцы «Раунды · $ · Закупка», у игроков — оружие вместо фото и K/D/A, справа во время карты — «Map N · Раунд R» и график экономики по раундам
 *  (линии Full buy / Half buy, раунд — цветом стороны победителя), до карты — вето Bo1 / Bo3 / Bo5 (ходы команд над и под полосой карт). Остальное — как в продукте. */
/** Карточка матча v4 (16.12, адаптив 314-6, лаба adaptive-matches v9 — дирижёр: «шикарный результат»): как v3, одна карточка на все ширины — сжимается по своей ширине
 *  (container query, LiveCard.css): до 1000 — правая часть строкой состояния под матчем, у игроков только герои, позиции значками; до 600 — без башен; до 440 — без игроков.
 *  17.12 (317-2): у игрока без фото и на пустом месте — голова персонажа позиции колонки (Avatar v3, pos = место 1–5).
 *  Сетка — во внутренней обёртке .live-card__in (сама карточка — контейнер, себя перестроить не может). Шире 1000 — как v3.
 *  ---
 *  Карточка матча в списке «Матчи» v3 — на модели данных (ui/src/engine/schedule/model.ts; задание GoatScout GC-SCHEDULE-UI-01, 14.12).
 *  Вид — как v2 (тот же CSS и атомы); меняется источник: карточка ничего не выдумывает и не читает базу лабы — всё из SeriesView.
 *  - стадия — один вид из перечня (Phase): отмена без победителя, тех. решение — с победителем из входа (G04);
 *  - «неизвестно» — прочерк или «Уточняется», а не 0, Invalid Date и случайный соперник (G01, G09);
 *  - состав и замены — из входа, подтверждение null = «Ждём» (G03, G08); победитель прошлой карты — из результата карты (G05);
 *  - график — точки со своим временем, строки и цвет — по сторонам текущей карты (G07, UX-17); время — в зоне из входа (G11);
 *  - пауза карты и связь — разные оси: пауза — меткой карты, связь — у страницы (плашка «Данные могли устареть»), часы не идут сами (UX-05).
 *  Правая часть — лаба «(A) Карточка матча — состояния по данным GoatScout» v15 (дирижёр 14.12): одно устройство у всех состояний — по центру главная вещь
 *  высотой 56 (плитки, значок, лого, «кто → кого»), заголовок и 1–2 строки, цифры моноширинным. Состояние — только справа: левая часть всегда обычная
 *  (без затемнения проигравшего, рамок у ника и пометок). Тексты состояний — schedule:liveCard.st.*, на согласовании у Product Owner.
 *  Игра серии (лаба «(A) Карточка матча — CS2 и LoL» v4, дирижёр 15.12): тот же каркас; у CS2 слева «Раунды · Деньги · Убийства», K–D, сторона CT / T,
 *  справа во время карты — счёт карты, половины и полоса раундов; у LoL — счёт серии цифрами (плитки — только для времени), «Игра N», убийства.
 *  Данных CS2 / LoL во входе GoatScout нет (SeriesView.live = null) — «нет данных». Драфт, график золота, герои — только у Dota 2. */
import type { ReactNode } from 'react'
import { createContext, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { EntityTag } from '@/atoms/EntityTag'
import { Avatar } from '@/atoms/Avatar'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Loading, StatusError } from '@/atoms/WidgetStatus'
import { Skeleton } from '@/atoms/Skeleton'
import { t, tdb, locale } from '@/i18n'
import { Form } from '@/atoms/Form'
import { Kda } from '@/atoms/Kda'
import { POS_ROLE } from '@/atoms/PosIcon'
import { RoleIcon } from '@/atoms/RoleIcon'
import { Icon, type IconName } from '@/atoms/Icon'
import { EmptyState } from '@/atoms/EmptyState'
import { Segment } from '@/atoms/Segment'
import { MapChip } from '@/atoms/MapChip'
import { TimeTiles } from '@/atoms/TimeTiles'
import { ScoreBadge } from '@/atoms/ScoreBadge'
import { Button } from '@/atoms/Button'
import { CS_FULL, CS_HALF, type CsBuy, type CsEcon, type CsVeto } from '@/data/fixtures/other-games'
import './cs5.css'
import { HeroBoard } from '@/engine/schedule/LiveCard/HeroBoard'
import { DraftSlot } from '@/engine/schedule/LiveCard/DraftSlot'
import { MiniGraph } from '@/engine/schedule/LiveCard/MiniGraph'
import { EventFeed } from '@/engine/schedule/LiveCard/EventFeed'
import { DB } from '@/data/db'
import type { CsLive, Known, LolLive, MapView, PlayerRef, SeriesView, TeamRef, Time } from '@/engine/schedule/model'
import '../v2/LiveCard.css'
import './LiveCard.css'

/* ── скрытие результатов (настройка «Скрывать счёт»; лаба «(A) Карточка матча — скрытие результатов» v4, дирижёр 15.12):
   исход (счёт серии, победитель, кто взял карту) и игра (башни, золото, убийства, K/D/A, лента, график) размыты и без цвета,
   график — сильнее и без подписей; черепов убитых нет; у каждой карточки «Показать счёт» — открывает только её ── */
const Hide = createContext<{ hide: boolean; show: () => void; feed: Feed }>({ hide: false, show: () => {}, feed: 'fresh' })
const useHide = () => useContext(Hide)
/** значение под скрытием — размыто и без цвета (по цвету пятна не понять, кто ведёт) */
const H = ({ v }: { v: ReactNode }) => (useHide().hide ? <span className="live-card-blur">{v}</span> : <>{v}</>)
const ShowBtn = () => { const { show } = useHide(); return <Button variant="tonal" size="s" iconStart="eye" onClick={show}>{t('schedule:liveCard.st.show')}</Button> }
type Feed = 'fresh' | 'stale' | 'offline'
const p2 = (n: number) => String(n).padStart(2, '0')
const clock = (s: number) => `${Math.floor(s / 60)}:${p2(Math.floor(s % 60))}`
/** 21 850 → «21,9k» (запятая или точка — по языку сайта) */
const k1 = (n: number) => (Math.abs(n) >= 1000 ? (n / 1000).toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + 'k' : String(Math.round(n)))
const T = (k: string, o?: Record<string, unknown>) => t('match:cover.st.' + k, o) as string
const L = (k: string, o?: Record<string, unknown>) => t('schedule:liveCard.' + k, o) as string
const dash = <span className="live-card-dim">—</span>

/** время и дата — в зоне отображения из входа (G11), а не в зоне браузера */
const fmt = (iso: Time, tz: string) => {
  const d = new Date(iso), hm = new Intl.DateTimeFormat(locale(), { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(d)
  const wd = new Intl.DateTimeFormat(locale(), { timeZone: tz, weekday: 'short' }).format(d)
  return { hm, day: wd[0].toUpperCase() + wd.slice(1) + ', ' + new Intl.DateTimeFormat(locale(), { timeZone: tz, day: 'numeric', month: 'long' }).format(d) }
}
/** подпись зоны: МСК — словом; другая — коротким именем из Intl (GMT+3, CET), а не сырым IANA */
const tzLabel = (tz: string) => (tz === 'Europe/Moscow' ? L('tz') : new Intl.DateTimeFormat(locale(), { timeZone: tz, timeZoneName: 'short' }).formatToParts(new Date()).find((x) => x.type === 'timeZoneName')?.value ?? tz)
const nameOf = (x: Known<TeamRef>) => (x.known ? x.value.name : L('tbd'))
/** «Map N» у Dota 2 и CS2, «Игра N» у LoL */
const mapN = (s: SeriesView, n: number) => (s.discipline === 'lol' ? L('lol.game', { n }) : L('map', { n }))
const mapsN = (s: SeriesView, count: number) => (s.discipline === 'lol' ? L('lol.games', { count }) : S('maps', { count }))
/** лого из входа — когда команды нет в базе лабы (стенд GoatScout); есть в базе — тег берёт своё (тот же файл, с подсветкой цветом лого) */
const ownLogo = (x: TeamRef) => (x.logo && !DB().team(x.id) ? <img className="etag__logo" src={x.logo} alt="" /> : undefined)

/** правая часть: метка сверху, содержимое, строка снизу — одно устройство у всех состояний (как v2) */
function Side({ head, foot, children, className }: { head?: ReactNode; foot?: [ReactNode, ReactNode]; children: ReactNode; className?: string }) {
  return <div className={'live-card-side' + (className ? ' ' + className : '')}>
    {head != null && <div className="live-card-side__hd">{head}</div>}
    <div className="live-card-side__body">{children}</div>
    {foot && <div className="live-card-side__ft"><span>{foot[0]}</span><b className="num">{foot[1]}</b></div>}
  </div>
}
const S = (k: string, o?: Record<string, unknown>) => t('schedule:liveCard.st.' + k, o) as string
/** цифры в тексте — моноширинным: отсчёт и время не прыгают (лаба card-gs-states v15) */
const numify = (tx: string) => tx.split(/(\d[\d:,.]*)/).map((p, i) => (i % 2 ? <span key={i} className="num">{p}</span> : p))

/* ── правая часть: одно устройство у всех состояний (лаба «(A) Карточка матча — состояния по данным GoatScout» v15, дирижёр 14.12) ──
   по центру одна главная вещь высотой 56 — плитки времени, значок в скруглённом квадрате, лого со значком в углу или «кто → кого»;
   под ней заголовок и 1–2 строки, всё по центру, без метки сверху и строки снизу. Состояние — только справа, левая часть всегда обычная. */
type Tone = 'warn' | 'bad' | 'on' | 'mute'
type Msg = { show?: boolean; tone: Tone; icon: IconName; title: string; lines: string[]; at?: Known<Time>; who?: TeamRef; swap?: { from: PlayerRef; to: PlayerRef }; tiles?: string }
function StatePanel({ m, tz, children }: { m: Msg; tz: string; children?: ReactNode }) {
  const time = m.at?.known && !m.tiles ? fmt(m.at.value, tz) : null, when = time ? time.day + ', ' + time.hm + ' ' + tzLabel(tz) : ''
  return <div className={'live-card-side live-card-st is-' + m.tone}>
    <div className="live-card-st__body">
      {children}
      {m.tiles ? <span className="live-card-st__main"><TimeTiles text={m.tiles} /></span>
        : m.who ? <span className="live-card-st__main live-card-st__lg"><Avatar kind="team" id={m.who.id} src={m.who.logo ?? undefined} size={48} fallback="icon" alt="" /><span className="live-card-st__bd"><Icon name={m.icon} size={14} /></span></span>
        : m.swap ? <span className="live-card-st__main live-card-st__sw"><span className="live-card-st__p is-out"><Avatar kind="player" id={m.swap.from.id} src={m.swap.from.photo ?? undefined} size={28} radius={8} fallback="icon" alt="" /><s>{m.swap.from.nick}</s></span>
            <Icon name="arrow-right" size={16} /><span className="live-card-st__p is-in"><Avatar kind="player" id={m.swap.to.id} src={m.swap.to.photo ?? undefined} size={28} radius={8} fallback="icon" alt="" /><b>{m.swap.to.nick}</b></span></span>
        : <span className="live-card-st__main live-card-st__ic"><Icon name={m.icon} size={28} /></span>}
      {m.title && <b className="live-card-st__t">{numify(m.title)}</b>}
      {m.lines.map((x, i) => <span key={i} className="live-card-st__l">{numify(x)}</span>)}
      {when && <span className="live-card-st__l live-card-st__time num">{when}</span>}
      {m.show && <span className="live-card-st__show"><ShowBtn /></span>}
    </div>
  </div>
}

/** что показать справа — только из данных; null — обычная правая часть (драфт, идёт) */
function msgOf(s: SeriesView, tz: string, now: number, hide = false): Msg | null {
  const ph0 = s.phase, maps0 = s.maps ?? []
  // скрыт счёт: исход не показываем — ни победителя, ни счёта, ни кто взял карту
  if (hide && ph0.kind === 'finished') { const total = maps0.reduce((a, x) => a + (x.duration.known ? x.duration.value : 0), 0)
    return { show: true, tone: 'mute', icon: 'eye', title: T('top.post'), lines: [S('hidden') + (maps0.length ? ' · ' + mapsN(s, maps0.length) : ''), ...(total ? [S('total', { t: clock(total) })] : [])] } }
  if (hide && ph0.kind === 'forfeit') return { show: true, tone: 'mute', icon: 'eye', title: L('forfeit'), lines: [S('hidden')] }
  if (hide && ph0.kind === 'between_maps') { const last = maps0.at(-1)
    return { show: true, tone: 'mute', icon: 'hourglass', title: L('break'), lines: [L('between', { map: mapN(s, (last?.number ?? 0) + 1) }), S('mapHidden', { map: mapN(s, last?.number ?? 1) })] } }
  const ph = s.phase, at = (x: Known<Time>) => (x.known ? fmt(x.value, tz).day + ', ' + fmt(x.value, tz).hm : '')
  switch (ph.kind) {
    case 'cancelled': return { tone: 'bad', icon: 'cancel', title: S('cancelTitle'), lines: [ph.reason.known ? ph.reason.value : S('cancelNo')], at: s.start }
    case 'forfeit': return { tone: 'bad', icon: 'cancel', title: T('bot.wo', { team: ph.winner.name }), lines: [ph.reason.known ? ph.reason.value : S('woBy'), S('woScore')], who: ph.winner }
    case 'postponed': return { tone: 'warn', icon: 'event-repeat', title: ph.newStart.known ? T('top.delayed') : L('dateTbd'),
      lines: [ph.newStart.known ? S('movedAt', { at: at(ph.newStart) }) : S('movedNoDate'), ...(ph.previousStart.known ? [T('bot.was', { t: at(ph.previousStart) })] : [])] }
    case 'between_maps': { const last = s.maps?.at(-1)
      return { tone: 'mute', icon: 'hourglass', title: L('break'), lines: [L('between', { map: mapN(s, (last?.number ?? 0) + 1) }), ...(last ? [L('mapWon', { map: mapN(s, last.number), team: nameOf(last.winner) })] : [])], ...(last?.winner.known ? { who: last.winner.value } : {}) } }
    case 'finished': { const sc = s.score.known ? s.score.value : null, maps = s.maps ?? [], total = maps.reduce((a, x) => a + (x.duration.known ? x.duration.value : 0), 0)
      return { tone: 'on', icon: 'flag', title: ph.winner.known ? ph.winner.value.name : L('tbd'), ...(ph.winner.known ? { who: ph.winner.value } : {}),
        lines: [[...(sc ? [S('won', { s: Math.max(...sc) + ':' + Math.min(...sc) })] : []), ...(maps.length ? [mapsN(s, maps.length)] : [])].join(' · '), ...(total ? [S('total', { t: clock(total) })] : [])].filter(Boolean) } }
    case 'scheduled': {
      const n = ph.notice
      if (n?.kind === 'delayed') return { tone: 'warn', icon: 'hourglass', title: S('delayTitle'), lines: [n.expected.known ? S('delayAt', { t: fmt(n.expected.value, tz).hm, was: n.previous.known ? fmt(n.previous.value, tz).hm : '—' }) : S('delayNoTime'), ...(n.reason.known ? [n.reason.value] : [])] }
      if (n?.kind === 'waiting') { const late = n.previous.known ? Math.max(0, Math.round((now - Date.parse(n.previous.value)) / 60000)) : null
        return { tone: 'warn', icon: 'hourglass', title: T('top.waiting'), lines: [n.expected.known ? S('waitAt', { t: fmt(n.expected.value, tz).hm }) : S('waitNoTime'), ...(late != null && n.previous.known ? [S('waitLate', { n: late, was: fmt(n.previous.value, tz).hm })] : [])] } }
      if (!ph.start.known) { const who = !s.teams[0].known || !s.teams[1].known, bo = !s.bestOf.known
        return { tone: 'mute', icon: 'calendar', title: L('dateTbd'), lines: [who || bo ? S('unknown', { what: S(who && bo ? 'whoFmt' : who ? 'who' : 'fmt') }) : S('noTime')] } }
      const sub = s.roster.known ? s.roster.value.find((r) => r.sub)?.sub : undefined
      if (sub) return { tone: sub.kind === 'standin' ? 'on' : 'warn', icon: sub.kind === 'standin' ? 'person-add' : 'swap', title: S(sub.kind === 'standin' ? 'standin' : 'replacement'),
        lines: [S(sub.applied ? 'applied' : 'announced')], swap: { from: sub.from, to: sub.to }, at: ph.start }
      const st = Date.parse(ph.start.value), ms = Math.max(0, st - now), dd = Math.floor(ms / 86400000)
      const left = (dd ? L('days', { count: dd }) + ' ' : '') + `${p2(Math.floor(ms / 3600000) % 24)}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)}`
      return { tone: 'mute', icon: 'calendar', title: '', tiles: fmt(ph.start.value, tz).hm, lines: [S('dayTz', { d: fmt(ph.start.value, tz).day, tz: tzLabel(tz) }), S('left', { t: left })] }
    }
    default: return null
  }
}

/* ── правая часть по стадиям ── */
function SideOf({ s, now, tz }: { s: SeriesView; now: number; tz: string }) {
  const { hide, feed } = useHide()
  const msg = msgOf(s, tz, now, hide)
  if (msg) return <StatePanel m={msg} tz={tz} />
  if (s.discipline !== 'dota2' && s.phase.kind === 'live') { const g = s.live
    if (g?.paused) return <StatePanel m={{ tone: 'warn', icon: 'hourglass', title: L('pause'), lines: [g.kind === 'cs' ? L('cs.pause', { n: g.map.number }) : L('lol.game', { n: g.game }), S(feed === 'fresh' ? 'pauseOk' : feed === 'stale' ? 'feedStale' : 'feedOffline')] }} tz="" />
    return g?.kind === 'cs' ? <CsSide g={g} s={s} /> : g?.kind === 'lol' ? <LolSide g={g} s={s} />
      : <Side head={<MapChip live>{L('live')}</MapChip>} foot={[L('live'), '—']}><EmptyState title={L(s.discipline === 'cs2' ? 'cs.noRounds' : 'lol.noData')} fill /></Side> }
  const veto = (s as SeriesView & { veto?: CsVeto }).veto
  if (s.discipline === 'cs2' && veto && (s.phase.kind === 'draft' || s.phase.kind === 'scheduled')) return <VetoSide s={s} v={veto} />
  if (s.phase.kind === 'draft') return s.discipline === 'dota2' && s.map?.draft ? <DraftSide s={s} m={s.map} /> : <Side head={<MapChip live>{L('draft')}</MapChip>}><EmptyState title={t('common:noData')} fill /></Side>
  return s.discipline === 'dota2' && s.map ? <LiveSide s={s} m={s.map} /> : <Side head={<MapChip live>{L('live')}</MapChip>} foot={[L('live'), '—']}><EmptyState title={t('common:noData')} fill /></Side>
}

/** верх графика — команда первой строки; перевес Radiant − Dire переводим в перевес первой строки */
const rowSide = (s: SeriesView, m: MapView, i: 0 | 1) => { const id = s.teams[i].known ? s.teams[i].value.id : null; return id === m.sides.radiant ? 'radiant' : id === m.sides.dire ? 'dire' : undefined }

function LiveSide({ s, m }: { s: SeriesView; m: MapView }) {
  const [view, setView] = useState<'g' | 'h'>('g'), top = rowSide(s, m, 0) ?? 'radiant', sg = top === 'radiant' ? 1 : -1
  const topId = top === 'radiant' ? m.sides.radiant : m.sides.dire
  const ev = m.events.filter((e) => e.kind === 'tower' || e.kind === 'rax' || e.kind === 'rosh')
    .map((e) => ({ id: e.id, clock: e.clock, kind: e.kind as 'tower' | 'rax' | 'rosh', top: e.team === topId, title: (e.text ?? t('schedule:liveCard.feed.kind.' + e.kind)) + ' · ' + clock(e.clock) }))
  // пауза карты — панелью состояния, под ней бледный график; вторая строка — о связи (пауза и связь — разные оси, UX-05: при потере связи не пишем «связь в порядке»)
  const { hide, feed } = useHide()
  if (m.paused) { const at = [...m.events].reverse().find((e) => e.kind === 'pause')?.clock ?? (m.clock.known ? m.clock.value : null)
    return <StatePanel m={{ show: hide, tone: 'warn', icon: 'hourglass', title: L('pause'), lines: [at != null ? S('pauseAt', { t: clock(at), n: m.number }) : S('pauseMap', { n: m.number }), S(feed === 'fresh' ? 'pauseOk' : feed === 'stale' ? 'feedStale' : 'feedOffline')] }} tz="">
      {m.gold.known && !hide && <span className="live-card-st__graph"><MiniGraph points={m.gold.value.map((g) => ({ clock: g.clock, lead: sg * g.radiantLead }))} clock={m.clock.known ? m.clock.value : 0} topSide={top} events={ev} /></span>}
    </StatePanel> }
  const heroes = (team: string) => (m.players.known ? m.players.value.filter((p) => p.team === team).sort((a, b) => a.slot - b.slot).map((p) => p.hero) : [])
  return <Side className={'live-card-live live-card-st-foot' + (hide ? ' is-hidden' : '')} foot={[L('live'), m.clock.known ? clock(m.clock.value) : '—']}
    head={<><MapChip live>{L('map', { n: m.number })}</MapChip>
      {(m.gold.known || m.players.known) && <Segment size="xs" value={view} onChange={setView} aria-label={L('view')} options={[{ value: 'g', label: <Icon name="trending" size={14} />, title: L('graph') }, { value: 'h', label: <Icon name="grid" size={14} />, title: L('heroes') }]} />}</>}>
    {hide && <span className="live-card-st__show live-card-st__show--over"><ShowBtn /></span>}
    {view === 'g' && !m.gold.known ? <EmptyState title={t('match:graph.noGold')} fill />
      : view === 'g' && m.gold.known ? <MiniGraph points={m.gold.value.map((g) => ({ clock: g.clock, lead: sg * g.radiantLead }))} clock={m.clock.known ? m.clock.value : m.gold.value.at(-1)?.clock ?? 0} topSide={top} events={ev} />
      : <HeroBoard picks={[heroes(m.sides.radiant), heroes(m.sides.dire)]} bans={m.draft?.bans.map((b) => b.hero) ?? []} />}
  </Side>
}

/** драфт: ряды — по высотам строк таблицы слева (как v2); порядок пиков и банов — из входа; правила патча не проверены (G10) — без «из 24» */
function DraftSide({ s, m }: { s: SeriesView; m: MapView }) {
  const d = m.draft!, ids = s.teams.map((x) => (x.known ? x.value.id : '')) as [string, string]
  const pk = (id: string) => d.picks.filter((p) => p.team === id).sort((a, b) => a.order - b.order).map((p) => p.hero)
  const bn = (id: string) => d.bans.filter((p) => p.team === id).sort((a, b) => a.order - b.order).map((p) => p.hero)
  const left = d.left.known ? d.left.value : null, act = d.active, ban = d.action === 'ban', step = d.picks.length + d.bans.length + 1
  const picks = (i: 0 | 1) => { const h = pk(ids[i]); return <span className="live-card-draft__pk">{[0, 1, 2, 3, 4].map((k) => <DraftSlot key={k} hero={h[k] ?? null} now={!ban && act === ids[i] && k === h.length} left={left} size={44} />)}</span> }
  const bans = (i: 0 | 1) => { const h = bn(ids[i]); return <span className="live-card-draft__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => <DraftSlot key={k} hero={h[k] ?? null} ban now={ban && act === ids[i] && k === h.length} left={left} size={20} />)}</span> }
  const ref = useRef<HTMLDivElement>(null), [y, setY] = useState<number[] | null>(null)
  useLayoutEffect(() => { const el = ref.current, card = el?.closest('.live-card'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.live-card-team'), hd = card.querySelector('.live-card-head'), ft = card.querySelector('.live-card-foot'); if (r.length < 2 || !hd || !ft) return
      const p = el.getBoundingClientRect().top, c = (e: Element) => { const b = e.getBoundingClientRect(); return b.top + b.height / 2 - p }
      const a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect()
      setY([c(hd), c(r[0]), (a.bottom + b.top) / 2 - p, c(r[1]), c(ft)]) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect() }, [])
  const at = (i: number, node: ReactNode) => <div className="live-card-draft__at" style={{ top: y![i] }}>{node}</div>
  const who = s.teams.find((x) => x.known && x.value.id === act)
  return <Side className="live-card-draft">
    <div ref={ref} className="live-card-draft__area" title={t('schedule:liveCard.draft')}>{y && <>
      {at(0, bans(0))}{at(1, picks(0))}
      {at(2, <div className="live-card-draft__turn"><span className="live-card-draft__st">{who?.known && <EntityTag kind="team" id={who.value.id} size="s" label={who.value.name} />}
        <span>{t(ban ? 'schedule:liveCard.ban' : 'schedule:liveCard.pick')} · {step}</span>{left != null && <b className="live-card-draft__left num">{clock(Math.max(0, left))}</b>}</span></div>)}
      {at(3, picks(1))}{at(4, bans(1))}</>}
    </div>
  </Side>
}

/* ── строка команды ── */
function TeamRow({ s, i }: { s: SeriesView; i: 0 | 1 }) {
  const hide = useHide().hide
  const tm = s.teams[i], id = tm.known ? tm.value.id : null, m = s.map, ph = s.phase.kind
  const inGame = (ph === 'live' || ph === 'finished') && !!m && s.discipline === 'dota2'
  const st = id && m?.stats.known ? m.stats.value[id] : undefined
  const side = m ? rowSide(s, m, i) : undefined
  const lead = id && m?.gold.known && m.gold.value.length ? (side === 'radiant' ? 1 : side === 'dire' ? -1 : 0) * m.gold.value.at(-1)!.radiantLead : 0
  // проигравший — только по результату из входа; у отмены победителя нет — строки не гасим
  const slots = s.roster.known && id ? s.roster.value.filter((r) => r.team === id).sort((a, b) => a.slot - b.slot) : []
  const cell = (k: number) => {
    const r = slots[k]
    if (!inGame) {
      if (!r) return <span key={k} className="live-card-pl"><Avatar kind="player" id="" pos={k + 1} size={28} radius={8} alt="" />{dash}<span className="live-card-pl__gap" /></span>
      const ok = r.confirmed.known && r.confirmed.value, sub = r.sub
      return <span key={k} className="live-card-pl" title={sub ? L('sub', { in: sub.to.nick, out: sub.from.nick }) : undefined}>
        <Avatar kind="player" id={r.player.id} src={r.player.photo ?? undefined} pos={k + 1} size={28} radius={ph === 'draft' ? 14 : 8} alt="" />
        <EntityTag kind="player" id={r.player.id} size="s" noPic label={r.player.nick} />
        <span className={'live-card-pl__ok' + (ok ? ' is-ok' : '')} title={L(ok ? 'confirmedTip' : 'waitingTip')}>{ok ? <><Icon name="check" size={10} />{L('inRoster')}</> : L('waiting')}</span>
      </span>
    }
    const pl = m!.players.known ? m!.players.value.filter((p) => p.team === id).sort((a, b) => a.slot - b.slot)[k] : undefined
    if (!pl) return <span key={k} className="live-card-pl"><HeroIcon hero={null} size={28} />{dash}<span className="live-card-pl__gap" /></span>
    const ok = r?.confirmed.known ? r.confirmed.value : false, dead = !pl.alive && pl.respawn.known ? pl.respawn.value : 0
    return <span key={k} className="live-card-pl">
      <span className="live-card-pl__hero" title={dead ? t('match:marks.respawnTip', { s: dead }) : undefined}><HeroIcon hero={pl.hero} size={28} skull={!pl.alive && !hide} pos={(!hide && dead) || undefined} posNum posTone="bad" /></span>
      <EntityTag kind="player" id={pl.player.id} size="s" label={pl.player.nick} dot={{ ok, title: L(ok ? 'confirmedTip' : 'waitingTip') }} />
      <H v={<Kda mono k={pl.kills.known ? pl.kills.value : null} d={pl.deaths} a={pl.assists} />} />
    </span>
  }
  if (s.discipline !== 'dota2') return <OtherRow s={s} i={i} cell={cell} />
  return <div className="live-card-team">
    <TeamHead s={s} i={i} side={side && <span className={'live-card-side-name is-' + (side === 'radiant' ? 'a' : 'b')}>{L(side === 'radiant' ? 'side.a' : 'side.b')}</span>} />
    <span className="live-card-num live-card-cell num live-card-tb">{inGame && st ? <H v={<>{st.towers}<i>/</i>{st.barracks}</>} /> : dash}</span>
    <span className="live-card-num num live-card-gold">{inGame && (lead > 0 || hide) ? <H v={lead > 0 ? '+' + k1(lead) : '—'} /> : dash}</span>
    <span className="live-card-num live-card-cell num">{inGame && st?.kills.known ? <H v={st.kills.value} /> : dash}</span>
    <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map(cell)}</span>
  </div>
}

function LiveCardSkeleton() {
  const row = <div className="live-card-team live-card-sk__row"><span className="live-card-sk__nm"><Skeleton width={140} height={18} /><Skeleton width={90} height={10} /></span>{[0, 1, 2].map((k) => <Skeleton key={k} width={24} height={16} />)}<span className="live-card-team__pl">{[0, 1, 2, 3, 4].map((k) => <span key={k} className="live-card-pl"><Skeleton width={28} height={28} /><Skeleton width={44} height={10} /></span>)}</span></div>
  return <Loading className="live-card live-card--loading live-card--v4"><div className="live-card__in">
    <div className="live-card-main"><div className="live-card-head"><Skeleton width={220} height={14} /></div>{row}{row}<Skeleton width="60%" height={12} /></div>
    <div className="live-card-side"><div className="live-card-side__hd"><Skeleton width={72} height={24} /></div><div className="live-card-side__body"><Skeleton width="100%" height="100%" /></div><div className="live-card-side__ft"><Skeleton width={60} height={12} /><Skeleton width={40} height={12} /></div></div>
  </div></Loading>
}

export type LiveCardProps = {
  /** Серия — модель экрана (строит адаптер из входа) */
  s?: SeriesView
  /** «Сейчас» из входа (clock_now), мс — отсчёт до старта и «опаздывает на» */
  now: number
  /** Зона отображения из входа (display_timezone) */
  timezone: string
  /** ready — карточка · loading — заглушки по форме · error — «Не удалось загрузить» и «Повторить» */
  status?: 'ready' | 'loading' | 'error'
  /** Нажали «Повторить» */
  onRetry?: () => void
  /** Настройка «Скрывать счёт»: исход и ход игры размыты, у карточки — «Показать счёт» */
  spoil?: boolean
  /** Связь с источником (feed из входа): при паузе карты вторая строка — о связи, а не «связь в порядке» */
  feed?: Feed
  /** Только для историй: наведение / фокус без мыши и клавиатуры (как у Button v4) */
  forceState?: 'hover' | 'focus'
}

/** Карточка матча в списке «Матчи» (v3, на модели данных) */
export function LiveCard({ s, now, timezone, status = 'ready', onRetry, spoil = false, feed = 'fresh', forceState }: LiveCardProps) {
  // «Показать счёт» — до следующего включения настройки: выключили и включили — снова скрыто
  const [shown, setShown] = useState<boolean | null>(null)
  if (!spoil && shown) setShown(null)
  const hide = spoil && !shown
  const ctx = useMemo(() => ({ hide, show: () => setShown(true), feed }), [hide, feed])
  if (status === 'loading') return <LiveCardSkeleton />
  if (status === 'error' || !s) return <div className="live-card live-card--error"><StatusError fill onRetry={onRetry} /></div>
  const tour = s.tournament
  const m = s.map, side = (id: string) => (m ? (id === m.sides.radiant ? 'radiant' : id === m.sides.dire ? 'dire' : undefined) : undefined) as 'radiant' | 'dire' | undefined
  const teamName = (id: string) => { for (const x of s.teams) if (x.known && x.value.id === id) return x.value.name; return id }
  const label = s.teams.map(nameOf).join(' — ')
  return <Hide.Provider value={ctx}><article className="live-card live-card--v3 live-card--v4" tabIndex={0} aria-label={label} data-series={s.id} data-force={forceState}><div className="live-card__in">
    <div className="live-card-main">
      <div className="live-card-head">
        <span className="live-card-head__tour">{tour.known ? <EntityTag kind="tour" id={tour.value.id} size="s" label={tour.value.name} pic={tour.value.logo ? <img className="etag__logo" src={tour.value.logo} alt="" /> : undefined} /> : <span className="live-card-dim">{L('tbd')}</span>}
          <span className="live-card-head__bo">{L('bo', { n: s.bestOf.known ? s.bestOf.value : '—' })}</span>{s.stage.known && <span className="live-card-head__stg">{tdb(s.stage.value)}</span>}</span>
        {s.discipline === 'dota2' ? <>
          <span className="live-card-head__lb live-card-head__tb" title={L('col.towers') + ' / ' + L('col.barracks')}><Icon name="tower" size={14} /><i>/</i><Icon name="barracks" size={14} /></span>
          <span className="live-card-head__lb live-card-head__ic" title={L('col.gold')}><Icon name="gold" size={14} /></span>
          <span className="live-card-head__lb live-card-head__ic" title={L('col.kills')}><Icon name="skull" size={14} /></span>
          <span className="live-card-head__pos">{([1, 2, 3, 4, 5] as const).map((p) => <span key={p} title={POS_ROLE[p]}><RoleIcon pos={p} color="currentColor" />{p}</span>)}</span></>
          : <>{(s.discipline === 'cs2' ? [L('cs.rounds'), '$', 'Закупка'] : ['', '', L('lol.killsCol')]).map((c, i) => <span key={i} className="live-card-head__lb">{c}</span>)}<span className="live-card-head__pos" /></>}
      </div>
      <TeamRow s={s} i={0} />
      <TeamRow s={s} i={1} />
      <div className={hide && s.phase.kind === 'live' ? 'live-card-blur-feed' : undefined}><EventFeed events={m?.events ?? []} clock={m?.clock.known ? m.clock.value : null} facts={s.facts} teamName={teamName} sideOf={side} /></div>
    </div>
    <SideOf s={s} now={now} tz={timezone} />
  </div></article></Hide.Provider>
}

/* ── строка команды: общая «голова» — счёт серии (под «Скрывать счёт» — размыт), имя, сторона, форма ── */
function TeamHead({ s, i, side }: { s: SeriesView; i: 0 | 1; side: ReactNode }) {
  const hide = useHide().hide, tm = s.teams[i], id = tm.known ? tm.value.id : null, ph = s.phase.kind
  const sc = s.score.known ? s.score.value[i] : null, pre = ph === 'scheduled' || ph === 'postponed'
  return <span className="live-card-team__lead">{hide && sc != null && !pre ? <span className="score-badge num"><H v={sc} /></span> : <ScoreBadge value={pre ? null : sc} title={L(s.discipline === 'lol' ? 'col.games' : 'col.maps')} />}
    <span className="live-card-team__nm">{tm.known ? <EntityTag kind="team" id={tm.value.id} size="xl" label={tm.value.name} pic={ownLogo(tm.value)} /> : <b className="live-card-dim">{L('tbd')}</b>}
      <span className="live-card-team__sd">{side}<Form size="sm" empty="dot" res={(id ? s.form[id] ?? [] : []).slice(0, 5)} of={5} /></span></span></span>
}

/* ── CS2 и LoL (лаба «(A) Карточка матча — CS2 и LoL» v4) ── */
const money = (n: number) => '$' + k1(n)
/** раунды CS2: по номеру (не по месту в массиве); половины 1–12 и 13–24, овертайм — отдельно; карта решена — 13 побед с разницей 2 (в овертайме — так же) */
function csRounds(g: CsLive, ids: string[]) {
  const by = new Map(g.map.rounds.map((x) => [x.n, x])), last = Math.max(0, ...g.map.rounds.map((x) => x.n))
  const won = (id: string, f: (n: number) => boolean) => (id ? g.map.rounds.filter((x) => f(x.n) && x.winner === id).length : null)
  const tot = ids.map((id) => won(id, () => true))
  const done = tot[0] != null && tot[1] != null && Math.max(tot[0], tot[1]) >= 13 && Math.abs(tot[0] - tot[1]) >= 2
  return { by, last, won, tot, done, now: done ? null : last + 1, ot: Math.max(last + (done ? 0 : 1), 24) > 24 }
}
const pair = (a: number | null, b: number | null) => `${a ?? '—'}:${b ?? '—'}`
/** строка команды CS2 / LoL: три числа (CS2 — раунды карты, деньги, убийства; LoL — убийства), сторона CT / T или Blue / Red, игроки с K–D */
function OtherRow({ s, i, cell }: { s: SeriesView; i: 0 | 1; cell: (k: number) => ReactNode }) {
  const tm = s.teams[i], id = tm.known ? tm.value.id : '', ph = s.phase.kind, g = ph === 'live' ? s.live : null, cs = g?.kind === 'cs' ? g : null
  const rounds = cs && id ? csRounds(cs, [id]).tot[0] : null
  const kills = !id ? null : cs ? (s.roster.known ? s.roster.value.filter((r) => r.team === id).reduce((a, r) => a + (cs.kd[r.player.id]?.[0] ?? 0), 0) : null) : g?.kind === 'lol' ? g.kills[id] ?? null : null
  const ec = cs as (CsLive & Partial<CsEcon>) | null, buy = ec?.buy && id ? ec.buy[id] : undefined
  const nums: ReactNode[] = [rounds != null ? <H v={rounds} /> : dash, cs && id && cs.money[id] != null ? <H v={money(cs.money[id])} /> : dash,
    cs ? (buy ? <span className={'cs5-buy is-' + buy}>{BUY[buy]}</span> : dash) : kills != null ? <H v={kills} /> : dash]
  const sd = g && id ? g.side[id] : undefined
  const slots = s.roster.known && id ? s.roster.value.filter((r) => r.team === id).sort((a, b) => a.slot - b.slot) : []
  const pl = (k: number) => { const r = slots[k], kd = r && cs ? cs.kd[r.player.id] : undefined, gun = r && ec?.gun?.[r.player.id], kda = r && ec?.kda?.[r.player.id]
    if (!g || !r) return cell(k)
    if (gun) return <span key={k} className="live-card-pl"><span className="cs5-gun" title={gun}>{gun}</span>
      <EntityTag kind="player" id={r.player.id} size="s" noPic label={r.player.nick} />
      {kda ? <H v={<span className="live-card-kd num" title="Убийства / смерти / помощь"><b>{kda[0]}</b>/<i>{kda[1]}</i>/<i>{kda[2]}</i></span>} /> : <span className="live-card-pl__gap" />}</span>
    return <span key={k} className="live-card-pl"><Avatar kind="player" id={r.player.id} src={r.player.photo ?? undefined} size={28} radius={8} fallback="icon" alt="" />
      <EntityTag kind="player" id={r.player.id} size="s" noPic label={r.player.nick} />
      {kd ? <H v={<span className="live-card-kd num" title={L('cs.kd')}><b>{kd[0]}</b>–<i>{kd[1]}</i></span>} /> : <span className="live-card-pl__gap" />}</span> }
  return <div className="live-card-team">
    <TeamHead s={s} i={i} side={sd && <span className={'live-card-side-name is-' + sd.toLowerCase()}>{L('sides.' + sd)}</span>} />
    {nums.map((x, k) => <span key={k} className="live-card-num live-card-cell num">{x}</span>)}
    <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map(pl)}</span>
  </div>
}
/** CS2 идёт: счёт карты крупно, половины (и овертайм), полоса раундов 12 | 12 | OT — цвет стороны, взявшей раунд (CT синий, T жёлтый), текущий — рамкой */
function CsSide({ g, s }: { g: CsLive; s: SeriesView }) {
  const hide = useHide().hide
  if ((g as CsLive & Partial<CsEcon>).econ) return <CsEconSide g={g as CsLive & CsEcon} s={s} />
  const ids = s.teams.map((x) => (x.known ? x.value.id : '')), R = csRounds(g, ids)
  const half = (f: (n: number) => boolean) => pair(R.won(ids[0], f), R.won(ids[1], f))
  const cell = (n: number) => { const x = R.by.get(n); return <i key={n} className={'live-card-r' + (x ? ' is-' + x.side.toLowerCase() : '') + (n === R.now ? ' is-now' : '')} /> }
  const run = (from: number, to: number) => <span>{Array.from({ length: to - from + 1 }, (_, k) => cell(from + k))}</span>
  const end = Math.max(R.last, R.now ?? 0, 24)
  return <Side className={'live-card-big-side' + (hide ? ' is-hidden' : '')} head={<><MapChip live>{L('map', { n: g.map.number })} · {g.map.name}</MapChip><span className="live-card-big__sub num">{L('cs.maps', { s: hide ? '•:•' : s.score.known ? s.score.value.join(':') : '—' })}</span></>}
    foot={[L('cs.round'), R.now != null ? String(R.now) : '—']}>
    {hide && <span className="live-card-st__show live-card-st__show--over"><ShowBtn /></span>}
    <div className="live-card-big">
      <span className="live-card-big__score num"><H v={<><b>{R.tot[0] ?? '—'}</b><i>:</i><b>{R.tot[1] ?? '—'}</b></>} /></span>
      <span className="live-card-big__sub num"><H v={half((n) => n <= 12) + ' · ' + half((n) => n > 12 && n <= 24) + (R.ot ? ' · ' + L('cs.ot') + ' ' + half((n) => n > 24) : '')} /></span>
      <span className="live-card-strip">{run(1, 12)}{run(13, 24)}{R.ot && run(25, end)}</span>
    </div>
  </Side>
}
/** LoL идёт: счёт серии цифрами, убийства, «Игра N» и минута */
function LolSide({ g, s }: { g: LolLive; s: SeriesView }) {
  const hide = useHide().hide
  const sc = s.score.known ? s.score.value : null, ids = s.teams.map((x) => (x.known ? x.value.id : ''))
  const kills = (id: string) => (id ? g.kills[id] ?? '—' : '—')
  return <Side className={'live-card-big-side' + (hide ? ' is-hidden' : '')} head={<MapChip live>{L('lol.game', { n: g.game })}</MapChip>} foot={[L('live'), L('lol.minute', { n: g.minute })]}>
    {hide && <span className="live-card-st__show live-card-st__show--over"><ShowBtn /></span>}
    <div className="live-card-big">
      <span className="live-card-big__score num"><H v={<><b>{sc ? sc[0] : '—'}</b><i>:</i><b>{sc ? sc[1] : '—'}</b></>} /></span>
      <span className="live-card-big__sub num"><H v={L('lol.kills', { a: kills(ids[0]), b: kills(ids[1]) })} /></span>
    </div>
  </Side>
}

/* ── v5: CS2 — экономика и вето (лаба card-cs-lol v5) ── */
const BUY: Record<CsBuy, string> = { pistol: 'Пистолетный', eco: 'Эко', half: 'Half buy', full: 'Full buy' }
/** CS2 идёт, есть экономика: «Map N · карта», счёт карты справа; график — стоимость снаряжения команд по раундам: первая строка — сплошная, вторая — пунктир;
 *  точка раунда — цветом стороны победителя (CT синий, T жёлтый), у проигравшего — серая; линии Full buy ($20k) и Half buy ($10k) */
function CsEconSide({ g, s }: { g: CsLive & CsEcon; s: SeriesView }) {
  const hide = useHide().hide
  const ids = s.teams.map((x) => (x.known ? x.value.id : '')) as [string, string], R = csRounds(g, ids)
  const n = Math.max(24, R.last + 1), W = 300, Hh = 112, top = 8, bot = 18, X = (r: number) => 10 + ((r - 1) / (n - 1)) * (W - 20)
  const max = 30000, Y = (v: number) => top + (1 - Math.min(v, max) / max) * (Hh - top - bot)
  const line = (id: string) => (g.econ[id] ?? []).map((v, i) => `${X(i + 1).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')
  const dot = (id: string, i: number, v: number) => { const x = R.by.get(i + 1), won = x && x.winner === id
    return <circle key={id + i} cx={X(i + 1)} cy={Y(v)} r={won ? 3.6 : 2.2} className={won ? 'cs5-g__w is-' + x!.side.toLowerCase() : x ? 'cs5-g__l' : 'cs5-g__now'} /> }
  return <Side className={'live-card-big-side cs5-econ' + (hide ? ' is-hidden' : '')}
    head={<><MapChip live>{L('map', { n: g.map.number })} · {g.map.name} · {L('cs.round')} {R.now ?? '—'}</MapChip><span className="live-card-big__sub num"><H v={`${R.tot[0] ?? '—'} : ${R.tot[1] ?? '—'}`} /></span></>}
    foot={[L('cs.round'), R.now != null ? String(R.now) : '—']}>
    {hide && <span className="live-card-st__show live-card-st__show--over"><ShowBtn /></span>}
    <svg className="cs5-g" viewBox={`0 0 ${W} ${Hh}`} role="img" aria-label="Экономика по раундам">
      {[[CS_FULL, 'Full buy', 'is-full'], [CS_HALF, 'Half buy', 'is-half']].map(([v, tx, c]) => <g key={c as string} className={'cs5-g__th ' + c}><line x1={10} x2={W - 10} y1={Y(v as number)} y2={Y(v as number)} /><text x={W - 10} y={Y(v as number) - 3} textAnchor="end">{tx}</text></g>)}
      <line className="cs5-g__half" x1={(X(12) + X(13)) / 2} x2={(X(12) + X(13)) / 2} y1={top} y2={Hh - bot} />
      <polyline className="cs5-g__a" points={line(ids[0])} /><polyline className="cs5-g__b" points={line(ids[1])} />
      {ids.flatMap((id) => (g.econ[id] ?? []).map((v, i) => dot(id, i, v)))}
      {[1, 6, 12, 18, 24].filter((r) => r <= n).map((r) => <text key={r} className="cs5-g__x" x={X(r)} y={Hh - 4} textAnchor="middle">{r}</text>)}
    </svg>
    <span className="cs5-g__lg">{s.teams.map((x, k) => <span key={k}><i className={k ? 'is-b' : undefined} />{x.known ? x.value.name : L('tbd')}</span>)}</span>
  </Side>
}
/** CS2 до карты — вето: полоса из семи карт пула; ход команды первой строки — над полосой, второй — под; бан — красный, пик — зелёный, оставшаяся — золотая «Решающая»;
 *  карта, по которой уже ход, — тусклая (бан) или яркая (пик); идёт вето — строка «Ход N · команда банит / пикает» и таймер */
function VetoSide({ s, v }: { s: SeriesView; v: CsVeto }) {
  const ids = s.teams.map((x) => (x.known ? x.value.id : '')) as [string, string]
  const ref = useRef<HTMLDivElement>(null), [y, setY] = useState<number[] | null>(null)
  useLayoutEffect(() => { const el = ref.current, card = el?.closest('.live-card'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.live-card-team'); if (r.length < 2) return
      const p = el.getBoundingClientRect().top, a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect()
      setY([a.top + a.height / 2 - p, (a.bottom + b.top) / 2 - p, b.top + b.height / 2 - p]) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect() }, [])
  const stepOf = (m: string) => v.steps.find((x) => x.map === m)
  const mark = (i: 0 | 1) => <span className="cs5-v__row">{v.pool.map((m) => { const st = stepOf(m), mine = st && st.team === ids[i]
    return <span key={m} className={'cs5-v__mk' + (mine ? ' is-' + st!.act : '')}>{mine ? st!.n : ''}</span> })}</span>
  const nowAct = v.now != null ? (v.bo === 1 ? 'ban' : v.bo === 3 ? ['ban', 'ban', 'pick', 'pick', 'ban', 'ban'][v.now - 1] : v.now <= 2 ? 'ban' : 'pick') : null
  const who = v.now != null ? s.teams[(v.now - 1) % 2] : null
  const at = (i: number, node: ReactNode) => <div className="live-card-draft__at" style={{ top: y![i] }}>{node}</div>
  return <Side className="live-card-draft cs5-veto" head={<MapChip live={v.now != null}>Вето карт · Bo{v.bo}</MapChip>}
    foot={v.now != null ? ['Ход', `${v.now} / 7`] : ['Решающая', v.steps.find((x) => x.act === 'left')?.map ?? '—']}>
    <div ref={ref} className="live-card-draft__area">{y && <>
      {at(0, mark(0))}
      {at(1, <div className="cs5-v__mid"><span className="cs5-v__maps">{v.pool.map((m) => { const st = stepOf(m)
        return <span key={m} className={'cs5-v__map' + (st ? ' is-' + st.act : '')}>{st?.act === 'left' && <i className="cs5-v__fin">7 · Решающая</i>}{m}</span> })}</span>
        {v.now != null && who?.known && <span className="live-card-draft__st cs5-v__turn"><EntityTag kind="team" id={who.value.id} size="s" label={who.value.name} />
          <span>{nowAct === 'ban' ? 'банит' : 'пикает'} · ход {v.now}</span>{v.left != null && <b className="live-card-draft__left num">{clock(v.left)}</b>}</span>}</div>)}
      {at(2, mark(1))}</>}
    </div>
  </Side>
}
