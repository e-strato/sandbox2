/** Лаба «(A) Карточка матча — состояния по данным GoatScout»: копия ui/src/engine/schedule/LiveCard/v3/LiveCard.tsx (ui не трогаем),
 *  ось V (?v=1…4) — направление вида для паузы карты, отмены и тех. решения, неизвестных полей и замены. Данные — моки GoatScout 0.2.2 через адаптер ui.
 *  v1 — как v3 сейчас · v2 — состояние крупно справа · v3 — метки в строках карточки · v4 — тихо, только подписи ·
 *  v5 — как v3, но всё состояние — только в правой серой части; левая чёрная всегда обычная (дирижёр 14.12).
 *  v6–v8 — от v5, состояние справа крупнее и по центру, текст в 2–3 строки (дирижёр 14.12): v6 — текст по центру · v7 — сообщение со значком · v8 — подкрашенная правая часть.
 *  v9 — вид v7 (без метки, значок в круге, всё по центру) + сведения v6 (лого победителя со значком, «кто → кого», бледный график под паузой) (дирижёр 14.12).
 *  v10 — как v9, но значок и бейдж — в скруглённом квадрате, а не в круге (дирижёр 14.12). */
import type { ReactNode } from 'react'
import { useLayoutEffect, useRef, useState } from 'react'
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
import { TeamLogo } from '@/atoms/TeamLogo'
import { MapChip } from '@/atoms/MapChip'
import { TimeTiles } from '@/atoms/TimeTiles'
import { ScoreBadge } from '@/atoms/ScoreBadge'
import { HeroBoard } from '@/engine/schedule/LiveCard/HeroBoard'
import { DraftSlot } from '@/engine/schedule/LiveCard/DraftSlot'
import { MiniGraph } from '@/engine/schedule/LiveCard/MiniGraph/v3/MiniGraph'
import { EventFeed } from '@/engine/schedule/LiveCard/EventFeed/v2/EventFeed'
import type { Known, MapView, PlayerRef, RosterSlot, SeriesView, TeamRef, Time } from '@/engine/schedule/model'
import '@/engine/schedule/LiveCard/v2/LiveCard.css'
import '@/engine/schedule/LiveCard/v3/LiveCard.css'
import './card.css'

/** v11 — те же карточки, что v10, но все состояния тремя блоками (страница — page.tsx) */
export const V0 = Number(new URLSearchParams(location.search).get('v') || 1)
export const V = V0 === 11 ? 10 : V0
const RICH = V >= 6
const V9 = V >= 9
/** v12–v14 — все состояния одним языком, полный набор v11 (дирижёр 14.12): v12 — все без рамки, как v10 · v13 — все с рамкой (метка сверху, строка снизу) · v14 — общий шаблон: тихая метка, одна главная вещь по центру, 1–2 строки снизу по центру */
const FULL = V0 >= 11
/** v15 — от v12 (дирижёр 14.12): размеры подогнаны (главная вещь по центру — одной высоты 56: плитки, значок, лого, «кто → кого»; заголовок одним стилем),
 *  все цифры в строках — моноширинным (отсчёт не прыгает), плюс загрузка и ошибка карточки */
const V15 = V === 15
/** цифры в тексте — моноширинным, как в ленте событий */
const numify = (tx: string) => tx.split(/(\d[\d:,.]*)/).map((p, i) => (i % 2 ? <span key={i} className="num">{p}</span> : p))
const p2 = (n: number) => String(n).padStart(2, '0')
const clock = (s: number) => `${Math.floor(s / 60)}:${p2(Math.floor(s % 60))}`
const k1 = (n: number) => (Math.abs(n) >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'k' : String(Math.round(n)))
const T = (k: string, o?: Record<string, unknown>) => t('match:cover.st.' + k, o) as string
const L = (k: string, o?: Record<string, unknown>) => t('schedule:liveCard.' + k, o) as string
const dash = <span className="live-card-dim">—</span>
/** задержка «+0:40» — часы:минуты между прежним и ожидаемым стартом */
const hmDiff = (a: Time, b: Time) => { const m = Math.max(0, Math.round((Date.parse(b) - Date.parse(a)) / 60000)); return `${Math.floor(m / 60)}:${p2(m % 60)}` }

/** время и дата — в зоне отображения из входа (G11), а не в зоне браузера */
const fmt = (iso: Time, tz: string) => {
  const d = new Date(iso), hm = new Intl.DateTimeFormat('ru-RU', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(d)
  const wd = new Intl.DateTimeFormat(locale(), { timeZone: tz, weekday: 'short' }).format(d)
  return { hm, day: wd[0].toUpperCase() + wd.slice(1) + ', ' + new Intl.DateTimeFormat(locale(), { timeZone: tz, day: 'numeric', month: 'long' }).format(d) }
}
const tzLabel = (tz: string) => (tz === 'Europe/Moscow' ? L('tz') : tz)
const nameOf = (x: Known<TeamRef>) => (x.known ? x.value.name : L('tbd'))

/** правая часть: метка сверху, содержимое, строка снизу — одно устройство у всех состояний (как v2) */
function Side({ head, foot, children, className }: { head?: ReactNode; foot?: [ReactNode, ReactNode]; children: ReactNode; className?: string }) {
  return <div className={'live-card-side' + (className ? ' ' + className : '')}>
    {head != null && <div className="live-card-side__hd">{head}</div>}
    <div className="live-card-side__body">{children}</div>
    {foot && <div className="live-card-side__ft"><span>{foot[0]}</span><b className="num">{foot[1]}</b></div>}
  </div>
}
const chip = (icon: IconName, text: string, tone?: 'warn' | 'bad' | 'on') => <MapChip tone={tone} icon={<Icon name={icon} size={14} />}>{text}</MapChip>
/** время крупно плитками + подпись зоны; неизвестно — словом */
const Tiles = ({ at, tz, struck }: { at: Known<Time>; tz: string; struck?: boolean }) => at.known
  ? <><TimeTiles text={fmt(at.value, tz).hm} struck={struck} /><small className="live-card-pre__tz">{tzLabel(tz)}</small></>
  : V === 2 ? <><span className="lab-dash-tiles num">––:––</span><small className="live-card-pre__tz">{L('tbd')}</small></> : <b className="live-card-case__word">{L('tbd')}</b>

/* ── v6–v8: состояние справа — значок, заголовок, 2–3 строки по центру ── */
type Msg = { tone: 'warn' | 'bad' | 'on' | 'mute'; icon: IconName; chip: string; title: string; lines: string[]; at?: Known<Time>; who?: TeamRef; swap?: { from: PlayerRef; to: PlayerRef }; tiles?: string; noIcon?: boolean }
function Rich({ m, tz, children }: { m: Msg; tz: string; children?: ReactNode }) {
  const time = m.at?.known ? fmt(m.at.value, tz) : null
  const showChip = V === 13 || V === 14 || (V !== 7 && !V9)
  const when = time ? time.day + ', ' + time.hm + ' ' + tzLabel(tz) : ''
  // строки: v13 — в нижнюю строку «слева — справа», v14 — блоком снизу по центру, остальные — под заголовком
  const lines = [...m.lines, ...(time && (V !== 6 || m.who || m.swap) && !m.tiles && V !== 13 ? [when] : [])]
  return <div className={'live-card-side lab-rich lab-rich--v' + V + (V >= 10 ? ' lab-rich--v9 lab-rich--v10' : '') + (V15 ? ' lab-rich--v12' : '') + ' is-' + m.tone}>
    {showChip && <div className="live-card-side__hd">{chip(m.icon, m.chip, m.tone === 'mute' || V === 14 ? undefined : m.tone)}</div>}
    <div className="lab-rich__body">
      {children}
      {!m.noIcon && !m.tiles && (V === 7 || (V9 && !m.who && !m.swap)) && <span className={'lab-rich__ic is-' + m.tone}><Icon name={m.icon} size={V15 ? 28 : 24} /></span>}
      {m.who && V9 && <span className={'lab-rich__lg is-' + m.tone}><TeamLogo team={m.who.id} size={V15 ? 48 : 40} /><span className="lab-rich__bd"><Icon name={m.icon} size={14} /></span></span>}
      {m.who && !V9 && <TeamLogo team={m.who.id} size={V === 8 ? 40 : 32} />}
      {m.swap && <span className="lab-rich__sw"><span className="lab-rich__p is-out"><Avatar kind="player" id={m.swap.from.id} size={28} radius={8} fallback="icon" alt="" /><s>{m.swap.from.nick}</s></span>
        <Icon name="arrow-right" size={16} /><span className="lab-rich__p is-in"><Avatar kind="player" id={m.swap.to.id} size={28} radius={8} fallback="icon" alt="" /><b>{m.swap.to.nick}</b></span></span>}
      {m.tiles && <span className="lab-rich__tiles"><TimeTiles text={m.tiles} /></span>}
      {!m.tiles && !m.who && !m.swap && time && V === 6 && <span className="lab-rich__tiles"><TimeTiles text={time.hm} /></span>}
      {m.title && <b className="lab-rich__t">{V15 ? numify(m.title) : m.title}</b>}
      {V !== 13 && V !== 14 && lines.map((x, i) => <span key={i} className={'lab-rich__l' + (x === when ? ' lab-rich__time num' : '')}>{V15 ? numify(x) : x}</span>)}
    </div>
    {V === 14 && lines.length > 0 && <div className="lab-rich__ft">{lines.map((x, i) => <span key={i} className={x === when ? 'num' : ''}>{x}</span>)}</div>}
    {V === 13 && <div className="live-card-side__ft"><span>{m.lines.join(' · ')}</span><b className="num">{time ? time.hm : ''}</b></div>}
  </div>
}
/** v12, v14: обычные состояния тем же языком — до матча, завершён (идёт — графиком, строка снизу по центру) */
function plainMsg(s: SeriesView, tz: string, now: number): Msg | null {
  const ph = s.phase
  if (ph.kind === 'scheduled' && ph.start.known && !ph.notice) {
    const st = Date.parse(ph.start.value), ms = Math.max(0, st - now), dd = Math.floor(ms / 86400000)
    const left = (dd ? L('days', { count: dd }) + ' ' : '') + `${p2(Math.floor(ms / 3600000) % 24)}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)}`
    return { tone: 'mute', icon: 'calendar', chip: fmt(ph.start.value, tz).day, title: '', tiles: fmt(ph.start.value, tz).hm, lines: [fmt(ph.start.value, tz).day + ' · ' + tzLabel(tz), L('untilStart') + ' ' + left] }
  }
  if (ph.kind === 'finished') {
    const sc = s.score.known ? s.score.value : null, maps = s.maps ?? [], total = maps.reduce((a, x) => a + (x.duration.known ? x.duration.value : 0), 0)
    return { tone: 'on', icon: 'flag', chip: T('top.post'), title: ph.winner.known ? ph.winner.value.name : L('tbd'), who: ph.winner.known ? ph.winner.value : undefined,
      lines: [T('n.winner') + (sc ? ' · ' + Math.max(...sc) + ':' + Math.min(...sc) : '') + (maps.length ? ' · ' + maps.length + ' ' + (maps.length === 1 ? 'карта' : maps.length < 5 ? 'карты' : 'карт') : ''), ...(total ? [L('done') + ' · ' + clock(total)] : [])] }
  }
  return null
}
/** что сказать справа для паузы, отмены, тех. решения, неизвестного, замены — только из данных */
function msgOf(s: SeriesView, tz: string, now: number): Msg | null {
  const ph = s.phase, unk = [!s.teams[1].known || !s.teams[0].known ? 'соперник' : '', !s.bestOf.known ? 'формат' : ''].filter(Boolean)
  if (ph.kind === 'cancelled') return { tone: 'bad', icon: 'cancel', chip: T('top.cancel'), title: 'Матч отменён', lines: [ph.reason.known ? ph.reason.value : 'Без результата · победителя нет'], at: s.start }
  if (ph.kind === 'forfeit') return { tone: 'bad', icon: 'cancel', chip: L('forfeit'), title: 'Тех. победа ' + ph.winner.name, lines: [ph.reason.known ? ph.reason.value : 'Решение организатора', 'Счёт серии не засчитан · W.O.'], who: ph.winner }
  if (ph.kind === 'scheduled' && !ph.start.known) return { tone: 'mute', icon: 'calendar', chip: L('dateTbd'), title: 'Дата уточняется', lines: unk.length ? [unk.join(' и ').replace(/^./, (c) => c.toUpperCase()) + ' — пока неизвестны'] : ['Организатор ещё не назначил время'] }
  const at = (x: Known<Time>) => (x.known ? fmt(x.value, tz).day + ', ' + fmt(x.value, tz).hm : '')
  if (ph.kind === 'scheduled' && ph.notice?.kind === 'delayed') { const n = ph.notice
    return { tone: 'warn', icon: 'hourglass', chip: T('top.startDelay'), title: 'Задержка старта', lines: [n.expected.known ? 'Начнут в ' + fmt(n.expected.value, tz).hm + (n.previous.known ? ' · было ' + fmt(n.previous.value, tz).hm : '') : 'Новое время пока неизвестно', ...(n.reason.known ? [n.reason.value] : [])] } }
  if (ph.kind === 'scheduled' && ph.notice?.kind === 'waiting') { const n = ph.notice, late = n.previous.known ? Math.max(0, Math.round((now - Date.parse(n.previous.value)) / 60000)) : null
    return { tone: 'warn', icon: 'hourglass', chip: T('top.waiting'), title: 'Ждём старта', lines: [n.expected.known ? 'Ожидаем в ' + fmt(n.expected.value, tz).hm : 'Время начала пока неизвестно', ...(late != null ? ['Позже на ' + late + ' мин · было ' + fmt(n.previous.known ? n.previous.value : '', tz).hm] : [])] } }
  if (ph.kind === 'postponed') return { tone: 'warn', icon: 'event-repeat', chip: T('top.delayed'), title: ph.newStart.known ? T('top.delayed') : L('dateTbd'),
    lines: [ph.newStart.known ? 'Новое время — ' + at(ph.newStart) : 'Матч перенесён · новой даты пока нет', ...(ph.previousStart.known ? ['Было ' + at(ph.previousStart)] : [])] }
  if (ph.kind === 'between_maps') { const last = s.maps?.at(-1)
    return { tone: 'mute', icon: 'hourglass', chip: L('break'), title: 'Перерыв', lines: [L('between', { map: 'Map ' + ((last?.number ?? 0) + 1) }), ...(last ? ['Map ' + last.number + ' — ' + nameOf(last.winner)] : [])], ...(last?.winner.known ? { who: last.winner.value } : {}) } }
  const sub = s.roster.known ? s.roster.value.find((r) => r.sub)?.sub : undefined
  if (sub && ph.kind === 'scheduled') return { tone: sub.kind === 'standin' ? 'on' : 'warn', icon: sub.kind === 'standin' ? 'person-add' : 'swap', chip: T(sub.kind === 'standin' ? 'top.subTour' : 'top.subMatch'),
    title: sub.kind === 'standin' ? 'Стенд-ин на турнир' : 'Замена на этот матч', lines: [sub.applied ? 'Состав обновлён' : 'Объявлена · состав ещё прежний'], swap: { from: sub.from, to: sub.to }, at: ph.start }
  return null
}

/* ── правая часть по стадиям ── */
function SideOf({ s, now, tz }: { s: SeriesView; now: number; tz: string }) {
  const ph = s.phase
  if (RICH) { const mm = msgOf(s, tz, now); if (mm) return <Rich m={mm} tz={tz} /> }
  if (V === 12 || V === 14 || V15) { const mm = plainMsg(s, tz, now); if (mm) return <Rich m={mm} tz={tz} /> }
  const sub = s.roster.known ? s.roster.value.find((r) => r.sub) : undefined
  if (V === 2 && sub?.sub && (ph.kind === 'scheduled' || ph.kind === 'draft')) return <SubSide s={s} r={sub} tz={tz} />
  if (V === 5 && sub?.sub && ph.kind === 'scheduled' && ph.start.known) { const sb = sub.sub
    return <Side className="live-card-pre live-card-case" head={chip(sb.kind === 'standin' ? 'person-add' : 'swap', T(sb.kind === 'standin' ? 'top.subTour' : 'top.subMatch'), sb.kind === 'standin' ? 'on' : 'warn')}
      foot={[L('sub', { in: sb.to.nick, out: sb.from.nick }) + (sb.applied ? ' · состав обновлён' : ''), '']}><Tiles at={ph.start} tz={tz} /></Side> }
  switch (ph.kind) {
    case 'scheduled': {
      const n = ph.notice
      if (n?.kind === 'delayed') return <Side className="live-card-pre live-card-case" head={chip('hourglass', T('top.startDelay'), 'warn')}
        foot={[n.previous.known ? T('bot.was', { t: fmt(n.previous.value, tz).hm }) : '', n.previous.known && n.expected.known ? '+' + hmDiff(n.previous.value, n.expected.value) : '']}>
        <Tiles at={n.expected} tz={tz} /></Side>
      if (n?.kind === 'waiting') {
        const late = n.previous.known ? Math.max(0, Math.round((now - Date.parse(n.previous.value)) / 60000)) : null
        return <Side className="live-card-pre live-card-case" head={chip('hourglass', T('top.waiting'), 'warn')} foot={[late != null ? T('bot.late', { t: T('h.min', { n: late }) }) : '', '']}>
          {n.expected.known ? <Tiles at={n.expected} tz={tz} /> : <b className="live-card-case__word">{T('soon')}</b>}</Side>
      }
      if (!ph.start.known) return <Side className="live-card-pre" head={chip('calendar', L('dateTbd'))} foot={[L('untilStart'), '—']}>{V === 2 ? <Tiles at={ph.start} tz={tz} /> : <b className="live-card-case__word">{L('tbd')}</b>}</Side>
      const st = Date.parse(ph.start.value), ms = Math.max(0, st - now), dd = Math.floor(ms / 86400000)
      const left = (dd ? L('days', { count: dd }) + ' ' : '') + `${p2(Math.floor(ms / 3600000) % 24)}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)}`
      return <Side className="live-card-pre" head={<MapChip icon={<Icon name="calendar" size={14} />}>{fmt(ph.start.value, tz).day}</MapChip>} foot={[L('untilStart'), left]}>
        <Tiles at={ph.start} tz={tz} /></Side>
    }
    case 'postponed':
      // спецификация: «Перенесён», прежний и новый старт; новой даты нет — «Дата уточняется»
      return <Side className="live-card-pre live-card-case" head={chip('event-repeat', T('top.delayed'), 'warn')}
        foot={[ph.previousStart.known ? T('bot.was', { t: fmt(ph.previousStart.value, tz).day + ', ' + fmt(ph.previousStart.value, tz).hm }) : '', '']}>
        {ph.newStart.known ? <><TimeTiles text={fmt(ph.newStart.value, tz).hm} /><small className="live-card-pre__tz">{fmt(ph.newStart.value, tz).day}</small></> : <b className="live-card-case__word">{L('dateTbd')}</b>}
      </Side>
    case 'cancelled':
      // отмена без результата — победителя нет ни здесь, ни в строках команд (G04)
      if (V === 2) return <Side className="live-card-case lab-big" head={chip('cancel', T('top.cancel'), 'bad')} foot={[s.start.known ? T('bot.was', { t: fmt(s.start.value, tz).day + ', ' + fmt(s.start.value, tz).hm }) : '', '']}>
        <span className="lab-big__ic is-bad"><Icon name="cancel" size={32} /></span><b className="lab-big__t">{T('top.cancel')}</b><span className="lab-big__s">{ph.reason.known ? ph.reason.value : L('cancelNoResult')}</span></Side>
      if (V === 5) return <Side className="live-card-pre live-card-case" head={chip('cancel', T('top.cancel'), 'bad')} foot={[ph.reason.known ? ph.reason.value : L('cancelNoResult'), s.start.known ? fmt(s.start.value, tz).day : '']}>
        <Tiles at={s.start} tz={tz} /></Side>
      if (V === 4) return <Side className="live-card-pre" head={<MapChip icon={<Icon name="calendar" size={14} />}>{s.start.known ? fmt(s.start.value, tz).day : L('tbd')}</MapChip>} foot={[T('top.cancel') + ' · ' + (ph.reason.known ? ph.reason.value : L('cancelNoResult')).toLowerCase(), '']}>
        <span className="lab-quiet"><Tiles at={s.start} tz={tz} /></span></Side>
      return <Side className="live-card-pre live-card-case" head={chip('cancel', T('top.cancel'), 'bad')} foot={[ph.reason.known ? ph.reason.value : L('cancelNoResult'), '']}>
        <Tiles at={s.start} tz={tz} struck /></Side>
    case 'forfeit':
      if (V === 2) return <Side className="live-card-done" head={chip('cancel', L('forfeit'), 'bad')} foot={[ph.reason.known ? ph.reason.value : '', '']}>
        <div className="live-card-done__c"><TeamLogo team={ph.winner.id} size={40} /><b className="live-card-done__t">{ph.winner.name}</b><span className="live-card-done__s">{T('n.wo')} · <b className="num">W.O.</b></span></div></Side>
      if (V === 5) return <Side className="live-card-pre live-card-case" head={chip('cancel', L('forfeit'), 'bad')} foot={[T('bot.wo', { team: ph.winner.name }), 'W.O.']}>
        <Tiles at={s.start} tz={tz} /></Side>
      if (V === 4) return <Side className="live-card-pre" head={<MapChip icon={<Icon name="calendar" size={14} />}>{s.start.known ? fmt(s.start.value, tz).day : L('tbd')}</MapChip>} foot={[T('bot.wo', { team: ph.winner.name }), '']}>
        <span className="lab-quiet"><Tiles at={s.start} tz={tz} /></span></Side>
      return <Side className="live-card-pre live-card-case" head={chip('cancel', L('forfeit'), 'bad')} foot={[T('bot.wo', { team: ph.winner.name }), '']}>
        <Tiles at={s.start} tz={tz} struck /></Side>
    case 'draft': return s.map?.draft ? <DraftSide s={s} m={s.map} /> : <Side head={<MapChip live>{L('draft')}</MapChip>}><EmptyState title={t('common:noData')} fill /></Side>
    case 'between_maps': {
      const last = s.maps?.at(-1)
      return <Side head={<MapChip>Map {(last?.number ?? 0) + 1}</MapChip>} className="live-card-case"
        foot={[L('break'), last ? L('mapWon', { map: 'Map ' + last.number, team: nameOf(last.winner) }) : '']}>
        <EmptyState title={L('between', { map: 'Map ' + ((last?.number ?? 0) + 1) })} fill /></Side>
    }
    case 'finished': return <DoneSide s={s} />
    case 'live': return s.map ? <LiveSide s={s} m={s.map} /> : <Side head={<MapChip live>Live</MapChip>} foot={[L('live'), '—']}><EmptyState title={t('common:noData')} fill /></Side>
  }
}

/** верх графика — команда первой строки; перевес Radiant − Dire переводим в перевес первой строки */
const rowSide = (s: SeriesView, m: MapView, i: 0 | 1) => { const id = s.teams[i].known ? s.teams[i].value.id : null; return id === m.sides.radiant ? 'radiant' : id === m.sides.dire ? 'dire' : undefined }

function LiveSide({ s, m }: { s: SeriesView; m: MapView }) {
  const [view, setView] = useState<'g' | 'h'>('g'), top = rowSide(s, m, 0) ?? 'radiant', sg = top === 'radiant' ? 1 : -1
  const topId = top === 'radiant' ? m.sides.radiant : m.sides.dire
  const ev = m.events.filter((e) => e.kind === 'tower' || e.kind === 'rax' || e.kind === 'rosh')
    .map((e) => ({ id: e.id, clock: e.clock, kind: e.kind as 'tower' | 'rax' | 'rosh', top: e.team === topId, title: (e.text ?? t('schedule:liveCard.feed.kind.' + e.kind)) + ' · ' + clock(e.clock) }))
  const heroes = (team: string) => (m.players.known ? m.players.value.filter((p) => p.team === team).sort((a, b) => a.slot - b.slot).map((p) => p.hero) : [])
  // v1 — метка карты «Пауза» жёлтым · v2 — график приглушён, по центру плашка «Пауза с 1:01» · v3 — метка в шапке карточки слева, справа как обычно · v4 — только подпись внизу, часы серые
  const pz = m.paused, pausedAt = [...m.events].reverse().find((e) => e.kind === 'pause')?.clock ?? (m.clock.known ? m.clock.value : null)
  if (pz && RICH) {
    const mm: Msg = { tone: 'warn', icon: 'hourglass', chip: 'Map ' + m.number + ' · ' + L('pause'), title: L('pause'), lines: [(pausedAt != null ? 'С ' + clock(pausedAt) + ' · ' : '') + 'карта ' + m.number, 'Связь в порядке — ждём продолжения'] }
    return V === 7 ? <Rich m={mm} tz="" /> : <Rich m={mm} tz="">{m.gold.known && <span className="lab-rich__graph"><MiniGraph points={m.gold.value.map((g) => ({ clock: g.clock, lead: sg * g.radiantLead }))} clock={m.clock.known ? m.clock.value : 0} topSide={top} events={ev} /></span>}</Rich>
  }
  const chipPause = pz && (V === 1 || V === 2 || V === 5)
  return <Side className={'live-card-live' + (V === 12 || V === 14 || V15 ? ' lab-foot-c' : '') + (pz && V === 2 ? ' lab-paused' : '') + (pz && V === 4 ? ' lab-paused-quiet' : '')} foot={[pz && V === 5 ? L('pause') + (pausedAt != null ? ' · с ' + clock(pausedAt) : '') : pz && V !== 3 ? L('pause') : L('live'), m.clock.known ? clock(m.clock.value) : '—']}
    head={<><MapChip live={!pz || V === 3} tone={chipPause ? 'warn' : undefined} icon={chipPause ? <Icon name="hourglass" size={14} /> : undefined}>Map {m.number}{chipPause && (V === 1 || V === 5) ? ' · ' + L('pause') : ''}</MapChip>
      {m.gold.known && <Segment size="xs" value={view} onChange={setView} aria-label={L('view')} options={[{ value: 'g', label: <Icon name="trending" size={14} />, title: L('graph') }, { value: 'h', label: <Icon name="grid" size={14} />, title: L('heroes') }]} />}</>}>
    {!m.gold.known ? <EmptyState title={t('match:graph.noGold')} fill />
      : view === 'g' ? <MiniGraph points={m.gold.value.map((g) => ({ clock: g.clock, lead: sg * g.radiantLead }))} clock={m.clock.known ? m.clock.value : m.gold.value.at(-1)?.clock ?? 0} topSide={top} events={ev} />
      : <HeroBoard picks={[heroes(m.sides.radiant), heroes(m.sides.dire)]} bans={m.draft?.bans.map((b) => b.hero) ?? []} />}
    {pz && V === 2 && <span className="lab-pause-pill"><Icon name="hourglass" size={14} />{L('pause')}{pausedAt != null && <> · <span className="num">{clock(pausedAt)}</span></>}</span>}
  </Side>
}

/** драфт: ряды — по высотам строк таблицы слева (как v2); порядок пиков и банов — из входа; правила патча не проверены (G10) — без «из 24» */
function DraftSide({ s, m }: { s: SeriesView; m: MapView }) {
  const d = m.draft!, ids = s.teams.map((x) => (x.known ? x.value.id : '')) as [string, string]
  const pk = (id: string) => d.picks.filter((p) => p.team === id).sort((a, b) => a.order - b.order).map((p) => p.hero)
  const bn = (id: string) => d.bans.filter((p) => p.team === id).sort((a, b) => a.order - b.order).map((p) => p.hero)
  const left = d.left.known ? d.left.value : 0, act = d.active, ban = d.action === 'ban', step = d.picks.length + d.bans.length + 1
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
        <span>{t(ban ? 'schedule:liveCard.ban' : 'schedule:liveCard.pick')} · {step}</span>{d.left.known && <b className="live-card-draft__left num">{'0:' + p2(Math.max(0, left))}</b>}</span></div>)}
      {at(3, picks(1))}{at(4, bans(1))}</>}
    </div>
  </Side>
}

/** завершён: победитель — из входа, карты — с победителями из результата карты (G05) */
function DoneSide({ s }: { s: SeriesView }) {
  const ph = s.phase as Extract<SeriesView['phase'], { kind: 'finished' }>, w = ph.winner, maps = s.maps ?? []
  const total = maps.reduce((a, x) => a + (x.duration.known ? x.duration.value : 0), 0), sc = s.score.known ? s.score.value : null
  return <Side head={<MapChip icon={<Icon name="flag" size={14} />}>{T('top.post')}</MapChip>} foot={[L('done'), total ? clock(total) : '']} className="live-card-done">
    <div className="live-card-done__c">{w.known ? <><TeamLogo team={w.value.id} size={40} /><b className="live-card-done__t">{w.value.name}</b></> : <b className="live-card-done__t">{L('tbd')}</b>}
      {sc && <span className="live-card-done__s">{T('n.winner')} · <b className="num">{Math.max(...sc)}:{Math.min(...sc)}</b></span>}
      {maps.length > 0 && <span className="live-card-done__maps">{maps.map((x) => <span key={x.id} className={'live-card-done__m' + (w.known && x.winner.known && x.winner.value.id === w.value.id ? ' is-w' : '')}
        title={nameOf(x.winner) + (x.duration.known ? ' · ' + clock(x.duration.value) : '')}>Map {x.number}{x.winner.known && <TeamLogo team={x.winner.value.id} size={14} />}</span>)}</span>}</div>
  </Side>
}

/* ── строка команды ── */
function TeamRow({ s, i }: { s: SeriesView; i: 0 | 1 }) {
  const tm = s.teams[i], id = tm.known ? tm.value.id : null, m = s.map, ph = s.phase.kind
  const inGame = (ph === 'live' || ph === 'finished') && !!m
  const st = id && m?.stats.known ? m.stats.value[id] : undefined
  const side = m ? rowSide(s, m, i) : undefined
  const lead = id && m?.gold.known && m.gold.value.length ? (side === 'radiant' ? 1 : side === 'dire' ? -1 : 0) * m.gold.value.at(-1)!.radiantLead : 0
  // проигравший — только по результату из входа; у отмены победителя нет — строки не гасим
  const winner = s.phase.kind === 'finished' && s.phase.winner.known ? s.phase.winner.value.id : s.phase.kind === 'forfeit' ? s.phase.winner.id : null
  const lose = V < 5 && !!winner && !!id && winner !== id
  const slots = s.roster.known && id ? s.roster.value.filter((r) => r.team === id).sort((a, b) => a.slot - b.slot) : []
  const nick = (p: PlayerRef) => p.nick
  const cell = (k: number) => {
    const r = slots[k]
    if (!inGame) {
      if (!r) return <span key={k} className="live-card-pl"><Avatar kind="player" id="" size={28} radius={8} fallback="icon" alt="" />{dash}<span className="live-card-pl__gap" /></span>
      const ok = r.confirmed.known && r.confirmed.value, sub = r.sub
      if (sub && V === 3) return <span key={k} className="live-card-pl lab-sub-row" title={L('sub', { in: sub.to.nick, out: sub.from.nick })}>
        <Avatar kind="player" id={sub.to.id} size={28} radius={8} fallback="icon" alt="" />
        <EntityTag kind="player" id={sub.to.id} size="s" noPic label={sub.to.nick} />
        <span className="lab-sub-row__was"><Icon name={sub.kind === 'standin' ? 'person-add' : 'swap'} size={10} />{sub.from.nick}</span>
      </span>
      return <span key={k} className={'live-card-pl' + (sub && V < 4 ? ' is-sub' : '') + (sub && V === 4 ? ' lab-sub-quiet' : '')} title={sub ? L('sub', { in: sub.to.nick, out: sub.from.nick }) : undefined}>
        <Avatar kind="player" id={r.player.id} size={28} radius={ph === 'draft' ? 14 : 8} fallback="icon" alt="" />
        <EntityTag kind="player" id={r.player.id} size="s" noPic label={sub && !sub.applied && V < 5 ? sub.to.nick : nick(r.player)} />
        <span className={'live-card-pl__ok' + (ok ? ' is-ok' : '')} title={L(ok ? 'confirmedTip' : 'waitingTip')}>{ok ? <><Icon name="check" size={10} />{L('inRoster')}</> : L('waiting')}</span>
      </span>
    }
    const pl = m!.players.known ? m!.players.value.filter((p) => p.team === id).sort((a, b) => a.slot - b.slot)[k] : undefined
    if (!pl) return <span key={k} className="live-card-pl"><HeroIcon hero={null} size={28} />{dash}<span className="live-card-pl__gap" /></span>
    const ok = r?.confirmed.known ? r.confirmed.value : false, dead = !pl.alive && pl.respawn.known ? pl.respawn.value : 0
    return <span key={k} className="live-card-pl">
      <span className="live-card-pl__hero" title={dead ? t('match:marks.respawnTip', { s: dead }) : undefined}><HeroIcon hero={pl.hero} size={28} skull={!pl.alive} pos={dead || undefined} posNum posTone="bad" /></span>
      <EntityTag kind="player" id={pl.player.id} size="s" label={pl.player.nick} dot={{ ok, title: L(ok ? 'confirmedTip' : 'waitingTip') }} />
      {pl.kills.known ? <Kda mono k={pl.kills.value} d={pl.deaths} a={pl.assists} /> : <span className="live-card-pl__gap">{dash}</span>}
    </span>
  }
  const sc = s.score.known ? s.score.value[i] : null
  return <div className={'live-card-team' + (lose ? ' is-lose' : '')}>
    <span className="live-card-team__lead">{V === 3 && s.phase.kind === 'forfeit' && !lose ? <span className="lab-wo num">W.O.</span> : <ScoreBadge value={ph === 'scheduled' || ph === 'postponed' ? null : sc} muted={lose} title={L('col.maps')} />}
      <span className="live-card-team__nm">{tm.known ? <EntityTag kind="team" id={tm.value.id} size="xl" label={tm.value.name} muted={lose} />
        : V === 2 || V === 3 ? <span className="lab-tbd"><span className="lab-tbd__logo" /><b>{L('tbd')}</b></span> : <b className="live-card-dim">{L('tbd')}</b>}
        <span className="live-card-team__sd">{side && <span className={'live-card-side-name is-' + (side === 'radiant' ? 'a' : 'b')}>{L(side === 'radiant' ? 'side.a' : 'side.b')}</span>}
          <Form size="sm" empty="dot" res={(id ? s.form[id] ?? [] : []).slice(0, 5)} of={5} /></span></span></span>
    <span className="live-card-num live-card-cell num live-card-tb">{inGame && st ? <>{st.towers}<i>/</i>{st.barracks}</> : dash}</span>
    <span className="live-card-num num live-card-gold">{inGame && lead > 0 ? '+' + k1(lead) : dash}</span>
    <span className="live-card-num live-card-cell num">{inGame && st?.kills.known ? st.kills.value : dash}</span>
    {!tm.known && V === 3 ? <span className="live-card-team__pl lab-tbd-pl">{L('tbd')}</span> : <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map(cell)}</span>}
  </div>
}

/** v2: замена — справа, «кто → кого», на матч / на турнир; прошла — «Состав обновлён» */
function SubSide({ s, r, tz }: { s: SeriesView; r: RosterSlot; tz: string }) {
  const sb = r.sub!, team = s.teams.find((x) => x.known && x.value.id === r.team), st = s.phase.kind === 'scheduled' && s.phase.start.known ? fmt(s.phase.start.value, tz) : null
  return <Side className="live-card-case lab-subside" head={chip(sb.kind === 'standin' ? 'person-add' : 'swap', T(sb.kind === 'standin' ? 'top.subTour' : 'top.subMatch'), sb.kind === 'standin' ? 'on' : 'warn')}
    foot={[sb.applied ? 'Состав обновлён' : T(sb.kind === 'standin' ? 'v.forTour' : 'v.forMatch'), st ? st.hm : '']}>
    {team?.known && <span className="lab-subside__team"><TeamLogo team={team.value.id} size={16} />{team.value.name}</span>}
    <span className="lab-subside__sw"><span className="lab-subside__p is-out"><Avatar kind="player" id={sb.from.id} size={28} radius={8} fallback="icon" alt="" /><s>{sb.from.nick}</s></span>
      <Icon name="arrow-right" size={16} /><span className="lab-subside__p is-in"><Avatar kind="player" id={sb.to.id} size={28} radius={8} fallback="icon" alt="" /><b>{sb.to.nick}</b></span></span>
  </Side>
}

function LiveCardSkeleton() {
  const row = <div className="live-card-team live-card-sk__row"><span className="live-card-sk__nm"><Skeleton width={140} height={18} /><Skeleton width={90} height={10} /></span>{[0, 1, 2].map((k) => <Skeleton key={k} width={24} height={16} />)}<span className="live-card-team__pl">{[0, 1, 2, 3, 4].map((k) => <span key={k} className="live-card-pl"><Skeleton width={28} height={28} /><Skeleton width={44} height={10} /></span>)}</span></div>
  return <Loading className="live-card live-card--loading">
    <div className="live-card-main"><div className="live-card-head"><Skeleton width={220} height={14} /></div>{row}{row}<Skeleton width="60%" height={12} /></div>
    <div className="live-card-side"><div className="live-card-side__hd"><Skeleton width={72} height={24} /></div><div className="live-card-side__body"><Skeleton width="100%" height="100%" /></div><div className="live-card-side__ft"><Skeleton width={60} height={12} /><Skeleton width={40} height={12} /></div></div>
  </Loading>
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
}

/** Карточка матча в списке «Матчи» (v3, на модели данных) */
export function LiveCard({ s, now, timezone, status = 'ready', onRetry }: LiveCardProps) {
  if (status === 'loading') return <LiveCardSkeleton />
  if (status === 'error' || !s) return <div className="live-card live-card--error"><StatusError fill onRetry={onRetry} /></div>
  const tour = s.tournament, cancel = s.phase.kind === 'cancelled' || s.phase.kind === 'forfeit'
  const m = s.map, side = (id: string) => (m ? (id === m.sides.radiant ? 'radiant' : id === m.sides.dire ? 'dire' : undefined) : undefined) as 'radiant' | 'dire' | undefined
  const teamName = (id: string) => { for (const x of s.teams) if (x.known && x.value.id === id) return x.value.name; return id }
  return <article className={'live-card' + (cancel && V < 5 ? ' live-card--cancel' : '')} tabIndex={0} data-series={s.id}>
    <div className="live-card-main">
      <div className="live-card-head">
        <span className="live-card-head__tour">{tour.known ? <EntityTag kind="tour" id={tour.value.id} size="s" label={tour.value.name} pic={tour.value.logo ? <img className="etag__logo" src={tour.value.logo} alt="" /> : undefined} /> : <span className="live-card-dim">{L('tbd')}</span>}
          <span className="live-card-head__bo">{s.bestOf.known ? 'Bo' + s.bestOf.value : 'Bo —'}</span>
          {V === 3 && m?.paused && <span className="lab-head-st is-warn"><Icon name="hourglass" size={12} />{L('pause')}</span>}
          {V === 3 && s.phase.kind === 'cancelled' && <span className="lab-head-st is-bad"><Icon name="cancel" size={12} />{T('top.cancel')}</span>}
          {V === 3 && s.phase.kind === 'forfeit' && <span className="lab-head-st is-bad"><Icon name="cancel" size={12} />{L('forfeit')}</span>}{s.stage.known && <span className="live-card-head__stg">{tdb(s.stage.value)}</span>}</span>
        <span className="live-card-head__lb live-card-head__tb" title={L('col.towers') + ' / ' + L('col.barracks')}><Icon name="tower" size={14} /><i>/</i><Icon name="barracks" size={14} /></span>
        <span className="live-card-head__lb live-card-head__ic" title={L('col.gold')}><Icon name="gold" size={14} /></span>
        <span className="live-card-head__lb live-card-head__ic" title={L('col.kills')}><Icon name="skull" size={14} /></span>
        <span className="live-card-head__pos">{([1, 2, 3, 4, 5] as const).map((p) => <span key={p} title={POS_ROLE[p]}><RoleIcon pos={p} color="currentColor" />{p}</span>)}</span>
      </div>
      <TeamRow s={s} i={0} />
      <TeamRow s={s} i={1} />
      <EventFeed events={m?.events ?? []} clock={m?.clock.known ? m.clock.value : null} facts={s.facts} teamName={teamName} sideOf={side} />
    </div>
    <SideOf s={s} now={now} tz={timezone} />
  </article>
}
