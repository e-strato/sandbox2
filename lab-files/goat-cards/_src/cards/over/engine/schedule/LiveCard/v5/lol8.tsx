/** ЛАБА card-cs-lol v26 — League of Legends в карточке матча по ТЗ «lol-card.md» 0.1 (18.12, GS-210…217). Сетка — как у Доты: команды, показатели, пять игроков по ролям, справа сменный виджет, снизу лента.
 *  Показатели: башни / ингибиторы · драконы · Барон · золото · убийства. Под числами — то, что действует сейчас: стихии драконов или Старший, усиление Барона, перевес золота.
 *  ‼️ Данные — пример (src/lol-data.ts). null — неизвестно, прочерк; 0 — подтверждённый ноль. */
import { useState, type ReactNode } from 'react'
import { Avatar } from '@/atoms/Avatar'
import { Button } from '@/atoms/Button'
import { EntityTag } from '@/atoms/EntityTag'
import { HeroIcon } from '@/atoms/HeroIcon'
import { ChipIcon, Goat, GoatOver, TINT, V13 } from '~goat'
import { Icon } from '@/atoms/Icon'
import { Kda } from '@/atoms/Kda'
import { MapChip } from '@/atoms/MapChip'
import { Popover } from '@/atoms/Popover'
import { Segment } from '@/atoms/Segment'
import { DraftSlot } from '@/engine/schedule/LiveCard/DraftSlot'
import { MiniGraph } from '@/engine/schedule/LiveCard/MiniGraph'
import { locale } from '@/i18n'
import type { SeriesView } from '@/engine/schedule/model'
import tower from '../../../../../src/lol/ic/tower.png'
import inhibitor from '../../../../../src/lol/ic/inhibitor.png'
import dragon from '../../../../../src/lol/ic/dragon.png'
import elder from '../../../../../src/lol/ic/elder.png'
import baron from '../../../../../src/lol/ic/baron.png'
import herald from '../../../../../src/lol/ic/herald.png'
import top from '../../../../../src/lol/ic/pos-top.svg'
import jungle from '../../../../../src/lol/ic/pos-jungle.svg'
import mid from '../../../../../src/lol/ic/pos-middle.svg'
import bot from '../../../../../src/lol/ic/pos-bottom.svg'
import support from '../../../../../src/lol/ic/pos-utility.svg'
import { Feed8, Mask } from './feed8'
import { H, ShowBtn, useHide } from './hide'
import { x8, p8 } from './tx8'
import './lol8.css'

export type Two<T> = [T, T]
export type Drake = 'infernal' | 'ocean' | 'mountain' | 'cloud' | 'hextech' | 'chemtech'
export type LolEv = { id: string; clock: number; team: 0 | 1; kind: 'tower' | 'inhib' | 'dragon' | 'elder' | 'baron' | 'herald' | 'kill' | 'pause'; text: string }
export type LolDraft = { picks: Two<string[]>; bans: Two<string[]>; next?: { team: 0 | 1; act: 'pick' | 'ban'; step: number; left: number | null } }
export type Lol8 = {
  stage: 'pre' | 'draft' | 'loading' | 'live' | 'await' | 'remake' | 'between' | 'fin'
  game: number
  /** игровое время, с; null — неизвестно */
  clock?: number | null
  side?: Two<'blue' | 'red'>
  firstPick?: 0 | 1
  draft?: LolDraft
  /** чемпионы по ролям Top…Support; null — распределение неизвестно */
  champs?: Two<(string | null)[]> | null
  /** Fearless: сыгранные чемпионы прошлых игр; нет поля — формат не подтверждён, блок скрыт */
  used?: { game: number; teams: Two<string[]> }[]
  partial?: boolean
  /** новая попытка той же игры после переигровки */
  again?: boolean
  /** когда появятся объекты: с до появления; 0 — источник подтвердил «доступен»; null — неизвестно, не показываем */
  next?: { baron?: number | null; dragon?: number | null; elder?: number | null }
  /** до восстановления ингибитора соперника, с */
  inhibBack?: Two<number | null>
  kills?: Two<number | null>; gold?: Two<number | null>; towers?: Two<number | null>; inhibs?: Two<number | null>
  drakes?: Two<Drake[] | null>; barons?: Two<number | null>
  soul?: { team: 0 | 1; type: Drake }
  /** действующие усиления, с до конца; null — срок неизвестен */
  elder?: { team: 0 | 1; left: number | null }
  baronBuff?: { team: 0 | 1; left: number | null }
  kda?: Two<([number, number, number] | null)[]>
  /** погибшие: место 0–4 → секунд до возрождения (null — неизвестно) */
  dead?: Two<Record<number, number | null>>
  /** золото первой строки минус второй */
  points?: { clock: number; lead: number }[] | null
  events?: LolEv[]
  pause?: { reason: string | null }
  winner?: 0 | 1
  view?: 'g' | 'h'
  feedOpen?: boolean
  usedOpen?: boolean
}

const ROLES = [['Top', top], ['Jungle', jungle], ['Mid', mid], ['Bot', bot], ['Support', support]] as const
const DRAKE: Record<Drake, string> = { infernal: 'Огненный', ocean: 'Морской', mountain: 'Горный', cloud: 'Воздушный', hextech: 'Хекстековый', chemtech: 'Химтековый' }
const IMG: Record<LolEv['kind'], string> = { tower, inhib: inhibitor, dragon, elder, baron, herald, kill: '', pause: '' }
const dash = <span className="live-card-dim">—</span>
const names = (s: SeriesView) => s.teams.map((x) => (x.known ? x.value.name : 'TBD')) as Two<string>
const clk = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
const k1 = (n: number) => (n / 1000).toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + 'k'
const ch = (x: string | null | undefined) => (x ? 'lol:' + x : null)
const inGame = (c: Lol8) => c.stage === 'live' || c.stage === 'await'
const over = (c: Lol8) => c.stage === 'between' || c.stage === 'fin'

/* ── слева ── */
export function Lol8Head() {
  const ic = (img: string, title: string) => <span className="live-card-head__lb live-card-head__ic" title={title}><Mask img={img} size={14} /></span>
  return <>
    <span className="live-card-head__lb live-card-head__tb" title={x8('Разрушенные башни / ингибиторы соперника, что лежат сейчас')}><Mask img={tower} size={14} /><i>/</i><Mask img={inhibitor} size={14} /></span>
    {ic(dragon, x8('Стихийные драконы — сколько взяла команда'))}
    {ic(baron, x8('Барон Нашор — сколько раз взяла команда'))}
    <span className="live-card-head__lb live-card-head__ic" title={x8('Всего золота и перевес')}><Icon name="gold" size={14} /></span>
    <span className="live-card-head__lb live-card-head__ic" title={x8('Убийства')}><Icon name="skull" size={14} /></span>
    <span className="live-card-head__pos">{ROLES.map(([n, img]) => <span key={n} title={n}><Mask img={img} size={16} /></span>)}</span>
  </>
}

export function Lol8Row({ s, c, i, head }: { s: SeriesView; c: Lol8; i: 0 | 1; head: (side: ReactNode) => ReactNode }) {
  const hide = useHide().hide, o = (i ? 0 : 1) as 0 | 1, tm = s.teams[i], id = tm.known ? tm.value.id : ''
  const on = inGame(c) || over(c), live = inGame(c) && !hide, n = (p?: Two<number | null>) => (on ? p?.[i] ?? null : null)
  const gold = n(c.gold), rival = on ? c.gold?.[o] ?? null : null, up = gold != null && rival != null && gold > rival ? gold - rival : 0
  const dr = on ? c.drakes?.[i] ?? null : null, tw = n(c.towers), inh = n(c.inhibs), br = n(c.barons), kl = n(c.kills)
  const eld = live && c.elder?.team === i ? c.elder : null, buff = live && c.baronBuff?.team === i ? c.baronBuff : null, soul = on && !hide && c.soul?.team === i ? c.soul : null
  const slots = s.roster.known && id ? s.roster.value.filter((r) => r.team === id).sort((a, b) => a.slot - b.slot) : []
  // стороны — только в этой игре; после неё вместо стороны — чей это итог
  const side = over(c) ? <span className="lol8-res">{x8(c.winner === i && !hide ? 'Игра {n} · победа' : 'Игра {n}', { n: c.game })}</span>
    : c.side && c.stage !== 'pre' ? <span className={'live-card-side-name is-' + c.side[i]}>{c.side[i] === 'blue' ? 'Blue' : 'Red'}{c.firstPick === i && (c.stage === 'draft' || c.stage === 'loading') && <span className="lol8-fp"> · {x8('Первый пик')}</span>}</span> : null
  return <div className="live-card-team">
    {head(side)}
    <span className="live-card-num live-card-cell num live-card-tb lol8-st">{tw == null && inh == null ? dash : <H v={<>{tw ?? '—'}<i>/</i>{inh ?? '—'}</>} />}{live && !!inh && c.inhibBack?.[i] != null && <small title={x8('Ингибитор соперника восстановится через {n}', { n: clk(c.inhibBack[i]!) })}><Icon name="clock" size={10} /><span className="num">{clk(c.inhibBack[i]!)}</span></small>}</span>
    <span className="live-card-cell lol8-st">{dr ? <><b className="num"><H v={dr.length} /></b>
      {hide ? null : eld ? <small className="is-buff" title={x8('Усиление Старшего дракона')}><Mask img={elder} size={10} tone="gold" />{eld.left != null && <span className="num">{clk(eld.left)}</span>}</small>
        : soul ? <small className={'lol8-soul is-' + soul.type} title={`${x8('Душа дракона')} · ${x8(DRAKE[soul.type])}`}>{x8('Душа')}</small>
        : <small className="lol8-pips" title={dr.length ? dr.map((x) => x8(DRAKE[x])).join(' · ') + (dr.length === 3 ? ' · ' + x8('до Души 1') : '') : x8('Драконов нет')}>{[0, 1, 2, 3].map((k) => <i key={k} className={dr[k] ? 'is-' + dr[k] : dr.length === 3 ? 'is-next' : undefined} />)}</small>}</> : dash}</span>
    <span className="live-card-cell lol8-st">{br != null ? <><b className="num"><H v={br} /></b><small className={buff ? 'is-buff' : undefined} title={buff ? x8('Усиление Барона действует') : undefined}>{buff ? (buff.left != null ? <span className="num">{clk(buff.left)}</span> : x8('Баф')) : null}</small></> : dash}</span>
    <span className="live-card-cell lol8-st">{gold != null ? <><b className="num"><H v={k1(gold)} /></b><small className="is-buff num">{up > 0 && !hide ? '+' + k1(up) : null}</small></> : dash}</span>
    <span className="live-card-num live-card-cell num">{kl != null ? <H v={kl} /> : dash}</span>
    <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map((k) => {
      const r = slots[k], who = r?.sub?.applied ? r.sub.to : r?.player, ok = !!r && r.confirmed.known && r.confirmed.value, hero = c.stage === 'pre' || c.stage === 'draft' || c.stage === 'remake' ? null : c.champs?.[i]?.[k] ?? null
      const dead = live && !!c.dead && k in c.dead[i], back = dead ? c.dead![i][k] : null, kda = on ? c.kda?.[i]?.[k] : null, sub = r?.sub?.applied ? r.sub : null
      return <span key={k} className={'live-card-pl' + (sub ? ' is-sub' : '')}>
        <span className="live-card-pl__hero" title={[sub && x8(sub.kind === 'standin' ? 'Стенд-ин: {a} вместо {b}' : 'Замена: {a} вместо {b}', { a: sub.to.nick, b: sub.from.nick }), dead && (back != null ? x8('Погиб · вернётся через {n} с', { n: back }) : x8('Погиб'))].filter(Boolean).join(' · ') || undefined}>
          {hero ? <HeroIcon hero={ch(hero)} size={28} skull={dead} pos={back ?? undefined} posNum posTone="bad" /> : <Avatar kind="player" id={who?.id ?? ''} src={who?.photo ?? undefined} pos={k + 1} size={28} radius={8} alt="" />}{sub && <i className="sub8"><Icon name={sub.kind === 'standin' ? 'person-add' : 'swap'} size={14} /></i>}</span>
        {who ? <EntityTag kind="player" id={who.id} size="s" label={who.nick} dot={{ ok, title: x8(ok ? 'Подтверждён' : 'Ждём подтверждения') }} /> : dash}
        {kda ? <H v={<Kda mono k={kda[0]} d={kda[1]} a={kda[2]} />} /> : <Kda />}
      </span> })}</span>
  </div>
}

export function Lol8Feed({ s, c }: { s: SeriesView; c: Lol8 }) {
  const on = inGame(c) || over(c), ev = on ? [...(c.events ?? [])].sort((a, b) => b.clock - a.clock) : []
  // скоро на карте: отсчёт — «через», 0 — подтверждено «доступен»; усиление (сколько ещё действует) — отдельно, под числом в строке команды
  const N = c.stage === 'live' ? c.next : undefined, nx = ([['baron', 'Барон', baron], ['dragon', 'Дракон', dragon], ['elder', 'Старший дракон', elder]] as const).flatMap(([k, n, img]) => { const v = N?.[k]; return v == null ? [] : [{ id: 'n-' + k, img, text: x8(n + (v > 0 ? ' через' : ' доступен')), left: v > 0 ? clk(v) : undefined }] })
  return <Feed8 next={nx} open={c.feedOpen} prefix={over(c) ? x8('Игра {n}', { n: c.game }) : undefined} items={ev.map((e) => ({ id: e.id, img: IMG[e.kind] || dragon, tone: e.kind === 'elder' || e.kind === 'baron' ? 'gold' as const : c.side?.[e.team], at: clk(e.clock), text: `${names(s)[e.team]} · ${p8(e.text)}`, strong: e.kind === 'baron' || e.kind === 'elder' || e.kind === 'inhib' }))} />
}

/* ── справа ── */
export function Lol8Side({ s, c }: { s: SeriesView; c: Lol8 }) {
  const { hide } = useHide()
  const [view, setView] = useState<'g' | 'h'>(c.view ?? 'g'), nm = names(s)
  if (c.stage === 'draft' || c.stage === 'loading') return <Draft s={s} c={c} />
  if (c.stage === 'remake') return <div className="live-card-side live-card-st is-warn"><div className="live-card-st__body">
    <span className="live-card-st__main live-card-st__ic"><Icon name="reset" size={28} /></span>
    <b className="live-card-st__t">{x8('Игра {n} не засчитана', { n: c.game })}</b><span className="live-card-st__l">{x8('Переиграют с начала, счёт серии прежний')}</span></div></div>
  const ev = (c.events ?? []).filter((e) => IMG[e.kind] && e.kind !== 'herald').map((e) => ({ id: e.id, clock: e.clock, kind: e.kind === 'baron' || e.kind === 'elder' ? 'rosh' as const : 'tower' as const, top: e.team === 0, title: hide ? '' : `${clk(e.clock)} · ${nm[e.team]} · ${p8(e.text)}`,
    icon: <Mask img={IMG[e.kind]} size={10} tone={e.kind === 'baron' || e.kind === 'elder' ? 'gold' : c.side?.[e.team]} /> }))
  const graph = c.points && c.points.length > 1 ? <MiniGraph points={c.points} clock={c.clock ?? c.points.at(-1)!.clock} topSide={c.side?.[0] === 'red' ? 'dire' : 'radiant'} events={ev} /> : null
  if (over(c)) { const w = c.stage === 'fin' && s.phase.kind === 'finished' && s.phase.winner.known ? s.phase.winner.value : null, win = w ?? (c.winner != null && s.teams[c.winner].known ? (s.teams[c.winner] as { value: { id: string; name: string; logo: string | null } }).value : null)
    const rest = (c.stage === 'between' || (V13 && !!win)) && !hide   // перерыв — с козлом, финал — с логотипом победителя
    return <div className={'live-card-side live-card-st is-on' + (rest ? ' is-goat' : '')}>{rest && <Goat pose={c.stage === 'fin' ? 'f3a' : 'break'} />}<div className="live-card-st__body">
      {graph && !hide && <span className="live-card-st__graph">{graph}</span>}
      {win && !hide && <span className="live-card-st__main live-card-st__lg"><Avatar kind="team" id={win.id} src={win.logo ?? undefined} size={48} fallback="icon" alt="" /><span className="live-card-st__bd"><Icon name={c.stage === 'fin' ? 'trophy' : 'flag'} size={14} /></span></span>}
      <b className="live-card-st__t">{hide ? x8('Итог скрыт') : c.stage === 'fin' ? x8('{t} выиграла серию', { t: win?.name ?? '—' }) : x8('Игра {n} · Победа {t}', { n: c.game, t: win?.name ?? '—' })}</b>
      {!(hide && c.stage === 'fin') && <span className="live-card-st__l">{c.stage === 'fin' ? <><span className="num">{s.score.known ? [...s.score.value].sort((a, b) => b - a).join(' : ') : '—'}</span> · {x8('Последняя — игра {n}', { n: c.game })}</> : x8('Ожидаем начала игры {n}', { n: c.game + 1 })}</span>}
      {hide && <span className="live-card-st__show"><ShowBtn /></span>}
    </div></div> }
  const chip = c.pause ? <MapChip icon={TINT === 'chip' ? <ChipIcon /> : undefined} minute={c.clock != null ? c.clock / 60 : null}>{x8('Игра {n}', { n: c.game })}</MapChip>
    : c.stage === 'await' ? <MapChip>{x8('Игра {n}', { n: c.game })}</MapChip>
    : <MapChip live minute={c.clock != null ? c.clock / 60 : null}>{x8('Игра {n}', { n: c.game })}</MapChip>
  const lead = c.gold?.[0] != null && c.gold[1] != null ? c.gold[0] - c.gold[1] : null
  return <div className={'live-card-side live-card-live lol8-live' + (c.pause || c.stage === 'await' ? ' is-still' + (hide ? '' : ' is-goated') : '') + (hide ? ' is-hidden' : '')}>
    <div className="live-card-side__hd">{chip}
      {c.draft && <Segment size="xs" value={view} onChange={setView} aria-label={x8('Вид')} options={[{ value: 'g', label: <Icon name="trending" size={14} />, title: x8('График золота') }, { value: 'h', label: <Icon name="grid" size={14} />, title: x8('Чемпионы') }]} />}</div>
    <div className="live-card-side__body">
      {view === 'h' && c.draft ? <Board c={c} />
        : graph ?? <div className={'lol8-nog' + (hide ? ' live-card-blur' : '')}><b className="num">{lead == null ? '—' : lead === 0 ? '0' : '+' + k1(Math.abs(lead))}</b><span>{lead == null ? x8('Золото второй команды неизвестно') : lead === 0 ? x8('Золото поровну') : x8('Золото · {t}', { t: hide ? '' : nm[lead > 0 ? 0 : 1] })}</span><span>{x8('Истории для графика нет')}</span></div>}
    </div>
    {hide && view === 'g' && <span className="live-card-st__show live-card-st__show--over"><ShowBtn /></span>}
    {!hide && (c.pause || c.stage === 'await') && (c.stage === 'await' ? <GoatOver pose="hourglass" title={x8('Ждём результат')} /> : <GoatOver pose="pause" warn title={x8('Пауза · Игра {n}', { n: c.game })} line={x8(c.pause!.reason ?? 'Причина не сообщается')} />)}
  </div>
}

/** пики и баны готовой игры — вид «Чемпионы» */
function Board({ c }: { c: Lol8 }) {
  const d = c.draft!, row = (i: 0 | 1) => [<span key="b" className="live-card-draft__bn">{d.bans[i].map((h, k) => <DraftSlot key={k} hero={ch(h)} ban size={20} />)}</span>, <span key="p" className="live-card-draft__pk">{d.picks[i].map((h, k) => <DraftSlot key={k} hero={ch(h)} size={36} />)}</span>]
  const a = row(0), b = row(1)
  return <div className="lol8-board live-card-draft">{a[0]}{a[1]}{b[1]}{b[0]}</div>
}

/** Драфт: пики — на строках команд, баны — над и под ними, между командами — чей ход; справа у банов — Fearless и номер игры */
function Draft({ s, c }: { s: SeriesView; c: Lol8 }) {
  const d = c.draft!, x = d.next, nm = names(s)
  const picks = (i: 0 | 1) => <span className="live-card-draft__pk">{[0, 1, 2, 3, 4].map((k) => <DraftSlot key={k} hero={ch(d.picks[i][k])} now={x?.act === 'pick' && x.team === i && k === d.picks[i].length} left={x?.left} size={44} />)}</span>
  const bans = (i: 0 | 1) => <span className="live-card-draft__bn">{[0, 1, 2, 3, 4].map((k) => <DraftSlot key={k} hero={ch(d.bans[i][k])} ban now={x?.act === 'ban' && x.team === i && k === d.bans[i].length} left={x?.left} size={20} />)}</span>
  const wait = !c.champs
  return <div className="live-card-side live-card-draft lol8-draft">
    <div className="lol8-draft__r is-1">{bans(0)}<MapChip live={c.stage === 'draft'}>{x8(c.again ? 'Игра {n} · переигровка' : 'Игра {n}', { n: c.game })}</MapChip></div>
    <div className="lol8-draft__r is-2">{picks(0)}</div>
    <div className="lol8-draft__r is-3"><div className="live-card-draft__turn"><span className="live-card-draft__st">
      {c.stage === 'loading' ? <><Icon name="hourglass" size={14} />{x8(wait ? 'Ждём распределения чемпионов' : 'Загрузка игры')}</>
        : x ? <><b className="lol8-who">{nm[x.team]}</b><span>{x8(x.act === 'ban' ? 'Бан' : 'Пик')} · {x.step}</span>{x.left != null && <b className="live-card-draft__left num">{clk(x.left)}</b>}</> : x8('Драфт завершён')}</span></div></div>
    <div className="lol8-draft__r is-4">{picks(1)}</div>
    <div className="lol8-draft__r is-5">{bans(1)}<Used c={c} nm={nm} /></div>
  </div>
}

/** Fearless: чемпионы прошлых игр, недоступные обеим командам */
function Used({ c, nm }: { c: Lol8; nm: Two<string> }) {
  if (!c.used) return null
  const n = new Set(c.used.flatMap((g) => g.teams.flat())).size; if (!n && !c.partial) return null
  return <Popover side="top" align="end" label={x8('Недоступно из прошлых игр')} className="lol8-used" autoFocus={false} defaultOpen={c.usedOpen}
    trigger={<Button variant="ghost" size="xs" className="lol8-used-btn" iconStart="lock" title={x8('Fearless: чемпионы прошлых игр недоступны обеим командам')}>{x8('Недоступно · {n}', { n: n + (c.partial ? '+' : '') })}</Button>}>
    <b className="event-feed__h">{x8('Недоступно из прошлых игр')} · <span className="num">{n}{c.partial ? '+' : ''}</span></b>
    {c.partial && <span className="lol8-used__p">{x8('Список неполный')}</span>}
    <div className="lol8-used__l">{c.used.map((g) => <div key={g.game} className="lol8-used__g"><span>{x8('Игра {n}', { n: g.game })}</span>
      {([0, 1] as const).map((i) => <div key={i} className="lol8-used__t"><small>{nm[i]}</small><span>{g.teams[i].map((h) => <HeroIcon key={h} hero={ch(h)} size={28} />)}</span></div>)}</div>)}</div>
  </Popover>
}
