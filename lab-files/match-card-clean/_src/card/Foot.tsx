/** ЛАБА «(B) Карточка — чистовой вид» v18–v21 (дирижёр 09.12 по v17: «теги — плашками, при наведении — что в них; не делить на „в игре / не в игре“,
 *  всё одного плана: до игры одни, во время — другие, после — третьи; продумать кардинально»). Одна лента событий матча, 4 подачи — ?foot=1…4:
 *  1 — стопка плашек (новое слева выталкивает, важное ярче, проходное уходит первым); 2 — одна плашка + «+N» (наведение — весь список);
 *  3 — плашки на шкале минут (наведение — момент на графике); 4 — плашки-итоги («3 башни за 4 мин»; наведение — из чего сложено).
 *  5 (v22, дирижёр 09.12: «21 и 18 норм; нужна кнопка „полный список“ или прокрутка») — итоги как 4, все в ряд с прокруткой колесом, кнопка «Все · N» — полный список.
 *  Справа 128 px пусто — место под «Комментарии» / Twitch. ‼️ ЛАБА: тексты без ключей i18n, события до и после игры — из фактов примера. */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon, type IconName } from '@/atoms/Icon'
import { EntityTag } from '@/atoms/EntityTag'
import { DB } from '@/data/db'
import { type LiveMatch, clock, short, k1 } from '@/engine/schedule/liveData'
import './Foot.css'

/** v23 (дирижёр 09.12): все цифры — моноширинным (время, счёт, «×3 за 13 мин», перевес); v24 — ?mono=1: вся строка моноширинным */
const N = (tx: string) => tx.split(/(<?\d[\d:,.]*(?:k\b)?)/).map((p, i) => (i % 2 ? <span key={i} className="num">{p}</span> : p))
/** v27: названия команд на плашке — самым мелким тегом (s, лого + короткое имя из базы: PARI, Spirit, NGX…) */
const tagOf = (id: string) => ((DB().team(id) as { tag?: string } | null)?.tag) ?? short(id)
function TX({ m, tx }: { m: LiveMatch; tx: string }) {
  const names = ([m.a, m.b].flatMap((id) => [DB().team(id)?.name, short(id), tagOf(id)].filter(Boolean).map((n) => [n as string, id] as const)))
    .sort((x, y) => y[0].length - x[0].length)
  if (!names.length) return <>{N(tx)}</>
  const re = new RegExp('(' + names.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')')
  // пробел у тега — отступом тега (ровно 4 с каждой стороны, где в тексте был пробел), а не пробелом шрифта
  const P = tx.split(re), isT = (i: number) => i % 2 === 1 && names.some(([n]) => n === P[i])
  return <>{P.map((p, i) => { if (isT(i)) { const id = names.find(([n]) => n === p)![1]
      return <EntityTag key={i} kind="team" id={id} size="s" plain label={tagOf(id)} className={'lcf2-team' + (P[i - 1]?.endsWith(' ') ? ' has-l' : '') + (P[i + 1]?.startsWith(' ') ? ' has-r' : '')} /> }
    let q = p; if (isT(i - 1) && q.startsWith(' ')) q = q.slice(1); if (isT(i + 1) && q.endsWith(' ')) q = q.slice(0, -1)
    return q ? <span key={i}>{N(q)}</span> : null })}</>
}
export const MONO = new URLSearchParams(location.search).get('mono') === '1'
export const V27 = new URLSearchParams(location.search).get('v') === '27'
export const FOOT = Number(new URLSearchParams(location.search).get('foot') || 1)

type Phase = 'pre' | 'live' | 'post'
/** Событие ленты: важность 3 — меняет матч (бараки, Рошан, замена), 2 — заметное (башня, драка, задержка), 1 — проходное */
type FE = { id: string; icon: IconName; side: 0 | 1 | null; title: string; /** v27: коротко — на плашке (title — целиком, в окне) */ short?: string; imp: 1 | 2 | 3; t?: number; more: string[]; kind: string }

const EV: Record<string, { icon: IconName; imp: 1 | 2 | 3; tx: string; name: string }> = {
  rax: { icon: 'ev-barracks', imp: 3, tx: 'сломали бараки', name: 'Бараки' }, rosh: { icon: 'ev-roshan', imp: 3, tx: 'забрали Рошана', name: 'Рошан' },
  tower: { icon: 'ev-tower', imp: 2, tx: 'снесли башню', name: 'Башня' }, fight: { icon: 'ev-fight', imp: 2, tx: 'выиграли драку', name: 'Драка' },
  bb: { icon: 'bolt', imp: 1, tx: '— байбек', name: 'Байбек' },   // одиночные убийства в ленту не берём — их десятки, они на графике и в K/D/A
}
// v25 (дирижёр 09.12: «чтобы меньше прыгало»): секунд не считаем — «<1 мин назад», дальше целые минуты
const ago = (s: number) => (s < 60 ? '<1 мин назад' : `${Math.floor(s / 60)} мин назад`)
/** v27 (дирижёр 09.12: «не „5 мин назад“, а „меньше 5 мин“, значком»): часы + ступенька <1 / <5 / <10 / <15 / <30 мин, дальше «30+ мин» — меняется редко */
const AGO = [1, 5, 10, 15, 30], ago2 = (s: number) => { const k = AGO.find((x) => s < x * 60); return k ? `<${k} мин` : '30+ мин' }
const goldAt = (m: LiveMatch, t: number) => m.g[Math.min(m.g.length - 1, Math.max(0, Math.round(t / 30)))] ?? 0
const adv = (m: LiveMatch, v: number) => (v === 0 ? 'поровну' : `${short(v > 0 ? m.a : m.b)} +${k1(Math.abs(v))}`)

/** факт примера → событие: замена и задержка — важнее, остальное — проходное */
/** v27 (дирижёр 09.12: «короче; если молния — просто „победитель — в финал“»): короткие подписи фактов примера для плашки; целиком — в окне. ‼️ ЛАБА: вручную */
const SHORT: Record<string, string> = {
  'Решающая карта: победитель — в финал верхней сетки': 'Победитель — в финал', 'Spirit не проигрывали PARIVISION 6 матчей подряд': 'Spirit 6:0 PARIVISION подряд',
  'Yatoro — 3 серии подряд с 10+ убийствами': 'Yatoro — 10+ убийств 3 серии подряд', 'Сегодня замена: у Nigma вместо Gunnar играет GH': 'Nigma: GH вместо Gunnar',
  'Yandex проиграли первую карту за 24 минуты': 'Yandex проиграли Map 1 за 24 мин', 'SumaiL — 300-й матч на TI': 'SumaiL — 300-й матч на TI',
  'Карта 1 — BetBoom за 31 минуту': 'Map 1 — BetBoom за 31 мин', 'Liquid на нижней сетке TI — 5 серий без поражений': 'Liquid — 5 серий без поражений',
  'Pure: 14 убийств на первой карте': 'Pure — 14 убийств на Map 1', 'Перевес сменился на 30-й минуте: Aurora забрали Рошана и бараки': 'Aurora — Рошан и бараки на 30′',
  'Xtreme не проигрывали Aurora 4 матча': 'Xtreme 4:0 Aurora подряд', 'Победитель — во 2-й раунд нижней сетки': 'Победитель — во 2-й раунд',
  'Победитель — в гранд-финал TI 2026': 'Победитель — в гранд-финал', 'Последняя очная встреча — 2:1 Spirit, 3 месяца назад': 'Прошлая встреча — Spirit 2:1',
  'Collapse — лучший оффлейнер турнира по KDA': 'Collapse — лучший офлейнер по KDA', 'Время уточняется: зависит от матча выше': 'Время уточняется',
  'Liquid — 4 победы над PARIVISION из 5': 'Liquid 4:1 PARIVISION', 'Yandex и Nigma встречались на турнире: 2:1 Yandex': 'На турнире — Yandex 2:1 Nigma',
}
function factEv(f: string, i: number, ph: Phase): FE {
  const swap = /замен/i.test(f), late = /задерж|перенос|пауз/i.test(f)
  return { id: 'f' + i, kind: 'fact', short: SHORT[f], icon: swap ? 'swap' : late ? 'hourglass' : 'bolt', side: null, imp: swap ? 3 : late ? 2 : 1, title: f,
    more: [swap ? 'Состав на серию изменён' : late ? 'Время матча сдвинулось' : 'Факт о командах', ph === 'pre' ? 'До начала матча' : ph === 'live' ? 'Пришло во время карты' : 'После карты'] }
}

/** Лента по фазе матча: до игры — факты; в игре — события карты из лога + факты; после — итог карты + факты */
function feed(m: LiveMatch): { ph: Phase; list: FE[] } {
  const ph: Phase = m.state === 'live' ? 'live' : m.state === 'done' ? 'post' : 'pre'
  const facts = m.facts.map((f, i) => factEv(f, i, ph))
  if (ph === 'pre') return { ph, list: facts }
  const game: FE[] = [...m.ev].reverse().filter((e) => EV[e.kind]).map((e) => { const d = EV[e.kind], before = goldAt(m, e.t - 30), after = goldAt(m, e.t)
    return { id: 'e' + e.id, kind: e.kind, icon: d.icon, side: e.side, imp: d.imp, t: e.t, title: e.text || `${short(e.side ? m.b : m.a)} ${d.tx}`,
      more: [`${d.name} · ${clock(e.t)} карты · ${ago(m.t - e.t)}`, `Перевес: ${adv(m, before)} → ${adv(m, after)}`] } })
  if (ph === 'post') {
    const w = m.series[0] >= m.series[1] ? m.a : m.b
    return { ph, list: [{ id: 'sum', kind: 'sum', icon: 'flag', side: w === m.a ? 0 : 1, imp: 3, title: `${short(w)} взяли серию ${Math.max(...m.series)}:${Math.min(...m.series)}`, more: ['Итог серии'] }, ...facts] }
  }
  return { ph, list: [...game, ...facts] }
}

/** плашка события; наведение — окно с подробностями над строкой */
function Tag({ e, m, big, onHover, iconOnly, style }: { e: FE; m: LiveMatch; big?: boolean; onHover: (e: FE | null, el: HTMLElement | null) => void; iconOnly?: boolean; style?: React.CSSProperties }) {
  return <span className={'lcf2-tag is-imp' + e.imp + (e.side != null ? ' is-' + (e.side ? 'b' : 'a') : '') + (big ? ' is-big' : '') + (iconOnly ? ' is-ic' : '')} style={style}
    onMouseEnter={(ev) => onHover(e, ev.currentTarget)} onMouseLeave={() => onHover(null, null)}>
    <Icon name={e.icon} size={12} />{!iconOnly && <span className="lcf2-tag__tx">{V27 ? <TX m={m} tx={e.short ?? e.title} /> : N(e.title)}{e.t != null && (V27 ? <span className="lcf2-tag__ago"><Icon name="clock" size={10} />{N(ago2(m.t - e.t))}</span> : <>{' '}<span className="lcf2-tag__ago">{N(ago(m.t - e.t))}</span></>)}</span>}
  </span>
}
function Tip({ e, m, x, list }: { e: FE | null; m: LiveMatch; x: number; list?: FE[] }) {
  if (!e && !list) return null
  return <div className="lcf2-tip" style={{ left: x }}>
    {list ? <><b className="lcf2-tip__h">Все события · <span className="num">{list.length}</span></b>{list.slice(0, 8).map((q) => <span key={q.id} className={'lcf2-tip__row is-imp' + q.imp + (q.side != null ? ' is-' + (q.side ? 'b' : 'a') : '')}><Icon name={q.icon} size={12} /><span>{N(q.title)}</span>{q.t != null && <i className="num">{clock(q.t)}</i>}</span>)}</>
      : <>{e!.side != null && <EntityTag kind="team" id={e!.side ? m.b : m.a} size="s" label={short(e!.side ? m.b : m.a)} />}<b className="lcf2-tip__h">{N(e!.title)}</b>{e!.more.map((s, i) => <span key={i} className="lcf2-tip__sub">{N(s)}</span>)}</>}
  </div>
}

/** подсветка момента на графике (вариант 3): карточка шлёт время, MiniGraphVx рисует черту */
export const HL = 'lcf-hl'
const hl = (m: LiveMatch, t: number | null) => dispatchEvent(new CustomEvent(HL, { detail: { id: m.id, t } }))

/** v4: сводки — события одного рода одной стороны за последние 15 мин карты */
function summaries(m: LiveMatch, list: FE[]): FE[] {
  const game = list.filter((e) => e.t != null && m.t - e.t! <= 900), out: FE[] = []
  for (const k of ['rax', 'rosh', 'tower', 'fight', 'bb']) for (const s of [0, 1] as const) {
    const g = game.filter((e) => e.kind === k && e.side === s); if (!g.length) continue
    const span = Math.max(1, Math.ceil((m.t - g[g.length - 1].t!) / 60)), d = EV[k], n = g.length
    out.push({ id: 's' + k + s, kind: k, icon: d.icon, side: s, imp: n > 1 ? 3 : d.imp, t: g[0].t,
      title: n > 1 ? `${short(s ? m.b : m.a)}: ${d.name.toLowerCase()} ×${n} за ${span} мин` : g[0].title, short: n > 1 ? `${short(s ? m.b : m.a)} — ${d.name.toLowerCase()} ×${n} за ${span} мин` : undefined, more: g.map((e) => `${clock(e.t!)} · ${e.title}`) })
  }
  return [...out.sort((a, b) => b.imp - a.imp || b.t! - a.t!), ...list.filter((e) => e.t == null)]
}

/** v22: полный список — по кнопке «Все · N»: окно над строкой, всё по времени, прокрутка внутри; закрыть — снова кнопкой, Esc или кликом мимо */
function All({ m, list, onClose }: { m: LiveMatch; list: FE[]; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }, c = (e: MouseEvent) => { const t = e.target as HTMLElement; if (!ref.current?.contains(t) && !t.closest('.lcf2-all')) onClose() }
    addEventListener('keydown', k); addEventListener('mousedown', c); return () => { removeEventListener('keydown', k); removeEventListener('mousedown', c) } }, [onClose])
  return <div ref={ref} className="lcf2-tip lcf2-list">
    <b className="lcf2-tip__h">Все события · <span className="num">{list.length}</span></b>
    <div className="lcf2-list__sc">{list.map((q) => <div key={q.id} className={'lcf2-list__it is-imp' + q.imp + (q.side != null ? ' is-' + (q.side ? 'b' : 'a') : '')}>
      <Icon name={q.icon} size={12} /><span className="lcf2-list__tx"><span>{N(q.title)}</span><small>{N((q.t != null ? q.more.slice(1) : q.more.slice(0, 1)).join(' · '))}</small></span>{q.t != null && <i className="num">{clock(q.t)}</i>}</div>)}</div>
  </div>
}

export function Foot({ m }: { m: LiveMatch }) {
  const { ph, list } = feed(m), ref = useRef<HTMLDivElement>(null)
  const [hov, setHov] = useState<{ e: FE | null; x: number; all?: boolean } | null>(null)
  const row = useRef<HTMLDivElement>(null), [open, setOpen] = useState(false)
  const on = (e: FE | null, el: HTMLElement | null, all?: boolean) => {
    if (!el || !ref.current) { setHov(null); if (FOOT === 3) hl(m, null); return }
    const r = ref.current.getBoundingClientRect(), b = el.getBoundingClientRect(); setHov({ e, x: b.left - r.left, all })
    if (FOOT === 3 && e?.t != null) hl(m, e.t)
  }
  useEffect(() => () => { if (FOOT === 3) hl(m, null) }, [m.id])   // eslint-disable-line react-hooks/exhaustive-deps
  let body: ReactNode
  if (FOOT === 2) {
    const top = list.find((e) => e.imp >= 2) ?? list[0], rest = list.length - (top ? 1 : 0)
    body = <>{top && <Tag e={top} m={m} big onHover={on} />}{rest > 0 && <span className="lcf2-tag lcf2-more" onMouseEnter={(ev) => on(null, ev.currentTarget, true)} onMouseLeave={() => on(null, null)}>+{rest}</span>}</>
  } else if (FOOT === 3 && ph === 'live') {
    const T = Math.max(m.t, 600)
    body = <div className="lcf2-line">
      {[0, 1].map((p) => <span key={p} className="lcf2-line__t" style={{ left: p * 100 + '%' }}>{Math.round((T * p) / 60)}′</span>)}
      {list.filter((e) => e.t != null).map((e) => <Tag key={e.id} e={e} m={m} iconOnly onHover={on} style={{ left: (e.t! / T) * 100 + '%' }} />)}
    </div>
  } else {
    // 1 (и 3 до/после игры): стопка — новое слева; проходных (важность 1) не больше 2, они уходят первыми
    const src = FOOT === 4 || FOOT === 5 ? summaries(m, list) : list
    let low = 0; const shown = FOOT === 5 ? src : src.filter((e) => e.imp > 1 || ++low <= 2).slice(0, 8)
    body = shown.map((e) => <Tag key={e.id} e={e} m={m} onHover={on} />)
  }
  return <div ref={ref} className={'live-card-foot lcf2 lcf2--v' + FOOT + (MONO ? ' lcf2--mono' : '')}>
    <div className="lcf2__area" ref={row} onWheel={FOOT === 5 ? (ev) => { const el = row.current; if (el && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) el.scrollLeft += ev.deltaY } : undefined}>{body}</div>
    {FOOT === 5 && list.length > 0 && <button type="button" className={'lcf2-tag lcf2-all' + (open ? ' is-on' : '')} onClick={() => { setOpen((o) => !o); setHov(null) }}>Все · <span className="num">{list.length}</span><Icon name={open ? 'chevron-up' : 'chevron-down'} size={12} /></button>}
    {open && <All m={m} list={list} onClose={() => setOpen(false)} />}
    {hov && !open && <Tip e={hov.e} m={m} x={hov.x} list={hov.all ? list : undefined} />}
  </div>
}
