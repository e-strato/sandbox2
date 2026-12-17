import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { DB, img } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import { HeroIcon } from '@/atoms/HeroIcon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { useEntityHref, type EntityKind } from '@/atoms/EntityTag'
import type { MatchState } from '@/match/state'
import { mapOf } from '@/match/data/gold'
import { useMapNow } from '@/match/data/clock'
import { FORM, LANE_TAG, NET_WORTH, kdaAt, scoreAt, teamGoldAt } from '@/match/data/teams'
import { POS_CHECK, laneColor, respawnLeft, rosterOk, ultIdx, type Check, type Side } from '@/match/data/marks'
import { kAbs as k, mmss } from '@/data/format'
import { SidePanel } from '@/engine/common/SidePanel'
import { t } from '@/i18n'
import './Razbor.css'
import { Avatar } from '@/atoms/Avatar'   // лаба v36 (317-2)

/** «Разбор» v1 — сайдбар страницы матча (30.11, лаба match-adv v34; созвон 30.11, задача 180-13: «сайдбар вернуть в карту»).
 *  Клик по команде или игроку в блоке команд под графиком (MapTeams движка v1) — на месте правой колонки открывается сайдбар (SidePanel) с одной сущностью:
 *  игрок — обложка героя этого матча, Kills · Deaths · Assists, Net Worth · GPM, метки одной строкой по важности: позиция со статусом, линия, Ultimate, возрождение;
 *  команда — обложка с лого, Kills · Gold Adv · Net Worth, сторона, форма, состав, игроки этого матча; герой — кто на нём в этом матче и его цифры.
 *  Только этот матч, цифры — к текущей секунде карты (сыгранная — итог). Внутри — переход дальше (команда → игрок → герой) и «назад»; × или Esc — колонка возвращается.
 *  Подписи: игровые термины — по-английски, слова интерфейса — по-русски (дирижёр 30.11). ‼️ Светофор, ульта, возрождение — пример (match/data/marks.ts). */
export type RazborPick = { kind: 'team' | 'player' | 'hero'; id: string | number }
type Ctx = { stack: RazborPick[]; open: (p: RazborPick, deeper?: boolean) => void; back: () => void; close: () => void; state: MatchState; map: number | null }
const RazborCtx = createContext<Ctx | null>(null)
/** Сайдбар страницы: что открыто и как открыть; вне RazborProvider — null (блок команд тогда без входа в «Разбор») */
export const useRazbor = () => useContext(RazborCtx)

/** Держит открытый «Разбор» страницы матча; сменилось состояние или карта — закрывается */
export function RazborProvider({ state, map, initial, children }: { state: MatchState; /** карта во вкладке; null — текущая */ map: number | null; /** для историй: что открыто сразу */ initial?: RazborPick[]; children: ReactNode }) {
  const [stack, setStack] = useState<RazborPick[]>(initial ?? [])
  const first = useRef(true)
  useEffect(() => { if (first.current) { first.current = false; return } setStack([]) }, [state, map])
  const v: Ctx = { stack, state, map, open: (p, deeper) => setStack((s) => (deeper ? [...s, p] : [p])), back: () => setStack((s) => s.slice(0, -1)), close: () => setStack([]) }
  return <RazborCtx.Provider value={v}>{children}</RazborCtx.Provider>
}

type DbP = { id: string; nick: string; photo?: string; avatar?: string }
type DbH = { id: string; od: number; name: string; img: string }
const X = () => DB() as unknown as { player: (x: string | number) => DbP | null; hero: (x: string | number) => DbH | null }
const role = (pos: number) => t(`match:razbor.role.${pos}`)
const Go = () => <Icon name="chevron-right" size={14} className="razbor-go" />
const Dot = ({ c }: { c: Check }) => <i className={'razbor-dot is-' + c} />

/** Обложка: арт героя (нажать — разбор героя) или лого команды; сверху мелко — «Этот матч · …», крупно — имя */
const Cover = ({ src, kicker, name, onClick, logo }: { src?: string; kicker: string; name: ReactNode; onClick?: () => void; logo?: ReactNode }) => {
  const inner = <>{src && <img src={src} alt="" />}{logo && <span className="razbor-cover__logo">{logo}</span>}<span className="razbor-cover__text"><small>{kicker}</small><b>{name}</b></span>{onClick && <Go />}</>
  return onClick ? <button type="button" className="razbor-cover" onClick={onClick}>{inner}</button> : <div className={'razbor-cover' + (logo ? ' razbor-cover--logo' : '')}>{inner}</div>
}
/** Плашка цифр: значение крупно (моно), подпись под ним, тонкие разделители */
const Plate = ({ items }: { items: [ReactNode, string, string?][] }) => (
  <div className="razbor-plate" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
    {items.map(([v, label, cls], i) => <div key={i}><b className={'num ' + (cls ?? '')}>{v}</b><small>{label}</small></div>)}
  </div>
)
/** Метки — всё в одну строку, по важности: широкая — на всю строку (подпись · значение · статус справа), остальные — пополам (подпись над значением) */
type Mark = { what: string; val: ReactNode; st?: ReactNode; bar?: [number, string]; tip?: string; wide?: boolean }
const Marks = ({ items }: { items: Mark[] }) => (
  <div className="razbor-top">{items.map((l, i) => (
    <div key={i} className={'razbor-tile' + (l.wide ? ' is-wide' : '')} title={l.tip}>
      <span className="razbor-tile__what">{l.what}</span>
      <span className="razbor-tile__val">{l.val}{l.st && <span className="razbor-tile__st">{l.st}</span>}</span>
      {l.bar && <span className="razbor-tile__bar"><i style={{ width: l.bar[0] + '%', background: l.bar[1] }} /></span>}
    </div>))}</div>
)

export function Razbor() {
  const c = useRazbor()!
  const href = useEntityHref()
  const sel = mapOf(c.state, c.map), m = sel.map
  const clock = useMapNow(c.state, null)
  const live = !sel.done && (c.state === 'live' || c.state === 'live12')
  const tt = sel.done ? m.duration : live && c.map == null ? clock : sel.t
  const min = tt / 60, when = sel.done ? t('match:razbor.mapFinal', { n: sel.n }) : t('match:razbor.mapNow', { n: sel.n, time: mmss(tt) })
  const cur = c.stack[c.stack.length - 1]
  const go = (p: RazborPick) => c.open(p, true)
  const kdaOf = (steam: number) => kdaAt(m, steam, tt, !!sel.done)
  const nwOf = (steam: number) => { const n = NET_WORTH[m.id]?.[steam]?.nw ?? []; const j = Math.min(Math.floor(tt / 60), n.length - 1); return j < 0 ? 0 : n[j] }
  /** ульта и возрождение игрока к секунде tt — как в блоке команд */
  const statusOf = (steam: number) => {
    const r = m.players.find((p) => p.steam === steam)!, side: Side = r.radiant ? 'radiant' : 'dire', five = m.players.filter((p) => p.radiant === r.radiant).sort((a, b) => a.pos - b.pos)
    const resp = sel.done ? 0 : respawnLeft(m.deaths, r.hero, tt)
    return { resp, ult: live && c.map == null && !resp && five.findIndex((p) => p.steam === steam) === ultIdx(tt, side) }
  }
  /** Kills · Deaths · Assists + Net Worth · GPM — то, что видно под героем */
  const playerNums = (steam: number) => { const a = kdaOf(steam), nw = nwOf(steam)
    return <>
      <Plate items={[[a.k ?? 0, t('match:razbor.kills'), 'is-up'], [a.d ?? 0, t('match:razbor.deaths'), 'is-dn'], [a.a ?? '—', t('match:razbor.assists')]]} />
      <Plate items={[[k(nw), t('match:razbor.netWorth')], [Math.round(nw / Math.max(1, min)), t('match:razbor.gpm')]]} />
    </> }

  let kind = '', title = '', sub: ReactNode = null, pic: ReactNode = null, body: ReactNode = null, page: [EntityKind, string | number] | null = null, cta = ''

  if (cur.kind === 'player') {
    const steam = Number(cur.id), pl = X().player(steam), r = m.players.find((p) => p.steam === steam)!, side: Side = r.radiant ? 'radiant' : 'dire'
    const team = DB().team(r.radiant ? m.radiant : m.dire), hk = X().hero(r.hero), lane = LANE_TAG[side][r.pos], chk = POS_CHECK[side][r.pos], st = statusOf(steam)
    kind = t('match:razbor.kind.player'); title = pl?.nick ?? '—'; page = ['player', pl?.id ?? steam]; cta = t('match:razbor.cta.player')
    pic = <Avatar kind="player" id="" src={pl?.photo || pl?.avatar ? img(pl.photo || pl.avatar) : undefined} pos={r.pos} size={40} alt="" />
    sub = <>{team?.name} · {r.radiant ? 'Radiant' : 'Dire'}</>
    const CW: Record<Check, string> = { ok: 'is-up', warn: 'is-warn', bad: 'is-dn' }
    const laneName = t(`match:marks.lane.${lane.line}`)
    const marks: Mark[] = [
      { what: t('match:razbor.position'), wide: true, val: <>{r.pos} · {role(r.pos)}</>, st: <span className={CW[chk]}><Dot c={chk} />{t(`match:razbor.check.${chk}`)}</span>, tip: t(`match:marks.check.${chk}`) },
      { what: t('match:razbor.lane'), val: <span className="num" style={{ color: laneColor(lane.pct) }}>{laneName} {lane.pct}%</span>, bar: [lane.pct, laneColor(lane.pct)], tip: t('match:razbor.laneTip', { lane: laneName, pct: lane.pct }) },
      { what: t('match:razbor.ultimate'), val: st.ult ? <><span className="razbor-u">U</span>{t('match:razbor.ready')}</> : <span className="razbor-dim">{t('match:razbor.cooldown')}</span>, tip: st.ult ? t('match:razbor.ultReadyTip') : t('match:razbor.ultCdTip') },
      ...(st.resp ? [{ what: t('match:razbor.respawn'), wide: true, val: <span className="num is-dn">{t('match:razbor.respawnIn', { s: st.resp })}</span> }] : []),
    ]
    body = <>
      {hk && <Cover src={img(hk.img)} kicker={t('match:razbor.kickerPos', { n: r.pos })} name={hk.name} onClick={() => go({ kind: 'hero', id: hk.id })} />}
      <div className="razbor-sec"><h4 className="razbor-h">{t('match:razbor.thisMatch', { when })}</h4>{playerNums(steam)}</div>
      <Marks items={marks} />
    </>
  } else if (cur.kind === 'team') {
    const od = Number(cur.id), team = DB().team(od), rad = m.radiant === od, side: Side = rad ? 'radiant' : 'dire'
    const roster = m.players.filter((p) => p.radiant === rad).sort((a, b) => a.pos - b.pos), ok = rosterOk(side)
    const g = teamGoldAt(m, tt), adv = rad ? g.radiant - g.dire : g.dire - g.radiant, sc = scoreAt(m, tt), f = FORM[od] ?? '', wins = [...f].filter((x) => x === 'w').length
    const sideName = rad ? 'Radiant' : 'Dire'
    kind = t('match:razbor.kind.team'); title = team?.name ?? ''; page = ['team', od]; cta = t('match:razbor.cta.team')
    pic = <TeamLogo team={od} size={40} />
    sub = <>{sideName} · Map {sel.n}</>
    body = <>
      <Cover kicker={t('match:razbor.kickerSide', { side: sideName })} name={team?.name} logo={<TeamLogo team={od} size={44} />} />
      <div className="razbor-sec"><h4 className="razbor-h">{t('match:razbor.thisMatch', { when })}</h4>
        <Plate items={[[`${rad ? sc.radiant : sc.dire} : ${rad ? sc.dire : sc.radiant}`, t('match:razbor.kills')], [(adv >= 0 ? '+' : '−') + k(Math.abs(adv)), t('match:razbor.goldAdv'), adv >= 0 ? 'is-gold' : 'is-dn'], [k(rad ? g.radiant : g.dire), t('match:razbor.netWorth')]]} /></div>
      <Marks items={[
        { what: t('match:razbor.side'), val: <span className={'razbor-side is-' + side}>{sideName}</span>, tip: t(`match:razbor.sideTip.${side}`) },
        ...(f ? [{ what: t('match:razbor.form'), val: <><span className="num">{wins}–{f.length - wins}</span><span className="razbor-form">{[...f].map((x, i) => <i key={i} className={x === 'w' ? 'is-w' : 'is-l'} />)}</span></>, tip: t('match:razbor.formTip', { n: f.length }) }] : []),
        { what: t('match:razbor.roster'), wide: true, val: <><Dot c={ok ? 'ok' : 'warn'} />{ok ? t('match:razbor.rosterOk') : t('match:razbor.rosterNo')}</>, tip: ok ? t('match:razbor.rosterOkTip') : t('match:razbor.rosterNoTip') },
      ]} />
      <div className="razbor-sec"><h4 className="razbor-h">{t('match:razbor.players')}</h4>
        <div className="razbor-list">{roster.map((p) => { const pl = X().player(p.steam), a = kdaOf(p.steam)
          return <button type="button" key={p.steam} className="razbor-li" onClick={() => go({ kind: 'player', id: p.steam })}><HeroIcon hero={p.hero} look="portrait" w={44} h={25} className="razbor-hi" /><span><b>{pl?.nick ?? '—'}</b><small><Dot c={POS_CHECK[side][p.pos]} />{t('match:razbor.pos', { n: p.pos })} · {X().hero(p.hero)?.name}</small></span><em className="num"><i className="is-up">{a.k ?? 0}</i> / <i className="is-dn">{a.d ?? 0}</i> / {a.a ?? '—'}</em><Go /></button> })}</div></div>
    </>
  } else {
    const hk = X().hero(cur.id), on = hk ? m.players.find((p) => p.hero === hk.od) : undefined, pl = on ? X().player(on.steam) : null
    kind = t('match:razbor.kind.hero'); title = hk?.name ?? ''; page = ['hero', hk?.id ?? cur.id]; cta = t('match:razbor.cta.hero')
    pic = <HeroIcon hero={hk?.id} look="portrait" w={56} h={32} className="razbor-hi" />
    sub = on ? t('match:razbor.thisMatchNick', { nick: pl?.nick }) : t('match:razbor.notPicked')
    body = <>
      <Cover src={img(hk?.img)} kicker={on ? t('match:razbor.kickerPos', { n: on.pos }) : t('match:razbor.notPicked')} name={hk?.name} />
      {on && <div className="razbor-sec"><h4 className="razbor-h">{t('match:razbor.nickWhen', { nick: pl?.nick, when })}</h4>{playerNums(on.steam)}
        <button type="button" className="razbor-li" onClick={() => go({ kind: 'player', id: on.steam })}><span><b>{pl?.nick}</b><small>{t('match:razbor.playerPos', { n: on.pos, role: role(on.pos) })}</small></span><Go /></button></div>}
    </>
  }
  const to = page ? href(page[0], page[1]) : undefined
  return (
    <SidePanel className="razbor" label={`${kind}: ${title}`} title={title} sub={sub} pic={pic}
      onBack={c.stack.length > 1 ? c.back : undefined} onClose={c.close} cta={{ href: to, label: cta }} bodyKey={c.stack.length + ':' + String(cur.id)}>
      {body}
    </SidePanel>
  )
}
