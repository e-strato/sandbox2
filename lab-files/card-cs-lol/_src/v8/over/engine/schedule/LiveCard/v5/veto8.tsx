/** ЛАБА card-cs-lol v10–v13 — четыре вида вето CS2 (дирижёр 18.12 про v8: «перебор, не читается»). Везде: названия по горизонтали, бан — серым и зачёркнут, игровая карта — фото и «Map N».
 *  draft — как драфт Доты: выбор команды на её строке · list — ходы списком · maps — главное, что сыграют · grid — семь карт плитками */
import type { ReactNode } from 'react'
import { Avatar } from '@/atoms/Avatar'
import { Icon } from '@/atoms/Icon'
import { MapChip } from '@/atoms/MapChip'
import type { SeriesView } from '@/engine/schedule/model'
import type { Cs8Step, Cs8Veto } from './cs8'
import './veto8.css'

export type VetoLook = 'draft' | 'list' | 'maps' | 'grid' | 'final' | 'red' | 'b-tiles' | 'b-teams' | 'b-text' | 'b-feed'
type P = { s: SeriesView; v: Cs8Veto; img: Record<string, string> }
const ACT = { ban: 'Бан', pick: 'Пик', left: 'Решающая' } as const
const tm = (s: SeriesView, i: 0 | 1) => { const t = s.teams[i]; return t.known ? t.value : { id: '', name: 'TBD', logo: null } }
const Logo = ({ s, i, size = 16 }: { s: SeriesView; i: 0 | 1; size?: number }) => { const t = tm(s, i); return <Avatar kind="team" id={t.id} src={t.logo ?? undefined} size={size} fallback="icon" alt={t.name} /> }
const boOf = (s: SeriesView) => (s.bestOf.known ? s.bestOf.value : 3)
const played = (v: Cs8Veto) => v.steps.filter((x) => x.map).sort((a, b) => a.map! - b.map!)
const time = (n: number | null) => (n == null ? null : <b className="num v8-time">0:{String(n).padStart(2, '0')}</b>)
/** чей ход: «FaZe Clan банит  0:18» */
const Turn = ({ s, v }: { s: SeriesView; v: Cs8Veto }) => v.next && <span className="v8-turn"><Logo s={s} i={v.next.team} /><b>{tm(s, v.next.team).name}</b><span>{v.next.act === 'ban' ? 'банит' : 'выбирает'}</span>{time(v.next.left)}</span>
const Chip = ({ s, v }: { s: SeriesView; v: Cs8Veto }) => <MapChip live={!!v.next}>Вето · Bo{boOf(s)}</MapChip>
/** карта, на которой сыграют: фото, «Map N», название */
const Photo = ({ st, img, children, cls }: { st: Cs8Step; img: Record<string, string>; children?: ReactNode; cls?: string }) => <span className={'v8-photo' + (cls ? ' ' + cls : '')}>{img[st.name] && <img src={img[st.name]} alt="" />}<span className="v8-photo__tx"><small>Map {st.map}</small><b>{st.name}</b></span>{children}</span>

export function Veto8({ look, ...p }: P & { look: VetoLook }) { return look === 'draft' ? <Draft {...p} /> : look === 'list' ? <List {...p} /> : look === 'maps' ? <Maps {...p} /> : look === 'final' ? <Maps {...p} plain /> : look === 'red' ? <Maps {...p} red /> : look.startsWith('b-') ? <Maps2 {...p} bans={look.slice(2) as Bans} /> : <Grid {...p} /> }

/* ── A. Как драфт Доты: пик команды — плиткой на её строке, баны — мелко над / под, посередине — чей ход или решающая ── */
function Draft({ s, v, img }: P) {
  const bo = boOf(s), one = bo === 1, need = one ? 3 : bo === 5 ? 2 : 1, left = v.steps.find((x) => x.act === 'left')
  const of = (i: 0 | 1, act: 'ban' | 'pick') => v.steps.filter((x) => x.team === i && x.act === act)
  const bans = (i: 0 | 1) => <span className="v8-bans">{of(i, 'ban').map((x) => <s key={x.name}>{x.name}</s>)}{v.next?.team === i && v.next.act === 'ban' && <i>Банит…</i>}</span>
  const row = (i: 0 | 1) => { const L = of(i, one ? 'ban' : 'pick'), on = v.next?.team === i && v.next.act === (one ? 'ban' : 'pick')
    return <span className="v8-tiles">{Array.from({ length: Math.max(need, L.length) }, (_, k) => L[k] ? (one ? <span key={k} className="v8-photo is-ban"><img src={img[L[k].name]} alt="" /><span className="v8-photo__tx"><s>{L[k].name}</s></span></span> : <Photo key={k} st={L[k]} img={img} />)
      : !v.next && one ? null : <span key={k} className={'v8-slot' + (on && k === L.length ? ' is-now' : '')}>{on && k === L.length ? time(v.next!.left) : null}</span>)}</span> }
  return <div className="live-card-side v8 v8-draft">
    <div className="v8-r is-1">{one ? <span /> : bans(0)}<Chip s={s} v={v} /></div>
    <div className="v8-r is-2">{row(0)}</div>
    <div className="v8-r is-3"><span className="v8-mid">{v.next ? <Turn s={s} v={v} /> : left && <><small>Map {left.map}</small><b>{left.name}</b><span>{one ? 'играют' : 'решающая'}</span></>}</span></div>
    <div className="v8-r is-4">{row(1)}</div>
    <div className="v8-r is-5">{one ? <span /> : bans(1)}</div>
  </div>
}

/* ── B. Ходы списком: строка — ход; читается сверху вниз ── */
function List({ s, v }: P) {
  const ordered = v.steps.every((x) => x.n != null), L = ordered ? v.steps : [...played(v), ...v.steps.filter((x) => !x.map)]
  return <div className="live-card-side v8 v8-list">
    <div className="live-card-side__hd"><Chip s={s} v={v} /></div>
    <ol>{L.map((x) => <li key={x.name} className={'is-' + x.act}>{ordered && <i className="num">{x.n}</i>}<span className="v8-list__lg">{x.team != null ? <Logo s={s} i={x.team} /> : <Icon name="flag" size={14} />}</span><em>{x.act === 'left' && v.steps.filter((q) => q.map).length === 1 ? 'Играют' : ACT[x.act]}</em>{x.act === 'ban' ? <s>{x.name}</s> : <b>{x.name}</b>}{x.map && <span className="v8-list__m">Map {x.map}</span>}</li>)}
      {v.next && <li className="is-now"><i className="num">{v.next.n}</i><span className="v8-list__lg"><Logo s={s} i={v.next.team} /></span><em>{v.next.act === 'ban' ? 'Банит' : 'Выбирает'}</em><span className="v8-list__m">{time(v.next.left)}</span></li>}</ol>
  </div>
}

/* ── C. Главное — что сыграют: крупные фото карт по порядку, баны — одной строкой ── */
/** plain (v14, дирижёр 18.12): баны — просто перечисление, без слова «Бан». В наборе CS2 семь карт, больше шести банов не бывает; у турнира со своим набором не влезшие — «+N» */
const FIT = 6
/** red (v15, дирижёр 18.12): по центру, перед названиями красный значок бана, зачёркнуто красным; «+N» нет — больше шести банов не бывает */
function Maps({ s, v, img, plain, red }: P & { plain?: boolean; red?: boolean }) {
  const bo = boOf(s), M = played(v), bans = v.steps.filter((x) => x.act === 'ban')
  return <div className={'live-card-side v8 v8-maps is-bo' + bo + (bans.length > 4 ? ' is-many' : '') + (red ? ' is-red' : '')}>
    <div className="live-card-side__hd"><Chip s={s} v={v} /><Turn s={s} v={v} /></div>
    <div className="v8-maps__l">{Array.from({ length: bo }, (_, k) => { const st = M.find((x) => x.map === k + 1)
      return st ? <Photo key={k} st={st} img={img}><span className="v8-by" title={st.team != null ? `Выбор ${tm(s, st.team).name}` : 'Решающая'}>{st.team != null ? <Logo s={s} i={st.team} size={bo === 5 ? 14 : 18} /> : <Icon name="flag" size={14} />}</span></Photo>
        : <span key={k} className="v8-slot"><small>Map {k + 1}</small></span> })}</div>
    <div className="v8-maps__b">{red && bans.length > 0 && <span className="v8-ban" role="img" aria-label="Забанены" title="Забанены"><Icon name="cancel" size={14} /></span>}{!plain && !red && <span>{bans.length ? 'Бан' : 'Банов пока нет'}</span>}{(plain && bans.length > FIT ? bans.slice(0, FIT - 1) : bans).map((x) => <s key={x.name} title="Забанена">{x.name}</s>)}
      {plain && bans.length > FIT && <span className="num" title={bans.slice(FIT - 1).map((x) => x.name).join(', ')}>+{bans.length - FIT + 1}</span>}</div>
  </div>
}

/* ── v16–v19 (дирижёр 18.12 про v15: «отступы странные, красный плохо»): без красного и зачёркивания, баны привязаны к краям фото ──
   tiles — плитками той же сетки · teams — у каждой команды свои · text — одной тихой строкой · feed — в ленте карточки, справа только игровые карты */
type Bans = 'tiles' | 'teams' | 'text' | 'feed'
function Maps2({ s, v, img, bans: look }: P & { bans: Bans }) {
  const bo = boOf(s), M = played(v), B = v.steps.filter((x) => x.act === 'ban'), all = v.pool.length - bo   // сколько банов будет всего: 6 / 4 / 2
  return <div className={'live-card-side v8 v8-maps v8-m2 is-bo' + bo}>
    <div className="live-card-side__hd"><Chip s={s} v={v} /><Turn s={s} v={v} /></div>
    <div className="v8-maps__l">{Array.from({ length: bo }, (_, k) => { const st = M.find((x) => x.map === k + 1)
      return st ? <Photo key={k} st={st} img={img}><span className="v8-by" title={st.team != null ? `Выбор ${tm(s, st.team).name}` : 'Решающая'}>{st.team != null ? <Logo s={s} i={st.team} size={bo === 5 ? 14 : 18} /> : <Icon name="flag" size={14} />}</span></Photo>
        : <span key={k} className="v8-slot"><small>Map {k + 1}</small></span> })}</div>
    {look === 'tiles' && <div className={'v8-bt' + (all > 4 ? ' is-many' : '')}>{Array.from({ length: all }, (_, k) => B[k] ? <span key={k} title={`Бан · ${B[k].name}`}><img src={img[B[k].name]} alt="" /><b>{B[k].name}</b></span> : <span key={k} />)}</div>}
    {look === 'teams' && <div className="v8-bm">{([0, 1] as const).map((i) => <span key={i} title={`Баны ${tm(s, i).name}`}><Logo s={s} i={i} size={14} /><span>{B.filter((x) => x.team === i).map((x) => x.name).join(', ') || '—'}</span></span>)}</div>}
    {look === 'text' && <div className="v8-bx" title="Забанены">{B.map((x) => x.name).join(' · ')}</div>}
  </div>
}
/** ходы вето для ленты карточки (v19): свежие первыми */
export const vetoFeed = (s: SeriesView, v: Cs8Veto) => [...v.steps].reverse().map((x) => ({ id: 'v' + x.name, img: '', ic: x.team != null ? <Logo s={s} i={x.team} size={12} /> : <Icon name="flag" size={12} />, text: `${x.act === 'ban' ? 'Бан' : x.act === 'pick' ? 'Пик' : 'Решающая'} · ${x.name}`, strong: x.act !== 'ban' }))

/* ── D. Семь карт плитками: у каждой — кто и что с ней сделал; восьмая клетка — чей ход ── */
function Grid({ s, v, img }: P) {
  return <div className="live-card-side v8 v8-grid">
    <div className="live-card-side__hd"><Chip s={s} v={v} /><Turn s={s} v={v} /></div>
    <div className="v8-grid__l">{v.pool.map((m) => { const st = v.steps.find((x) => x.name === m)
      return <span key={m} className={'v8-photo' + (st ? ' is-' + st.act : ' is-free')}><img src={img[m]} alt="" />
        {st && <span className="v8-grid__by">{st.team != null && <Logo s={s} i={st.team} size={14} />}<em>{st.map ? `Map ${st.map}` : ACT[st.act]}</em></span>}
        <span className="v8-photo__tx">{st?.act === 'ban' ? <s>{m}</s> : <b>{m}</b>}</span></span> })}</div>
  </div>
}
