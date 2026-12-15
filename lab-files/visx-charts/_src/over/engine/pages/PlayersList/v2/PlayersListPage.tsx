/** Страница «Все игроки» v2 (26.11, лаба players-list-26 v6; созвон 26.11, блоки 35–45, задачи 145-24 … 151-30; дирижёр 26.11: «переноси в продукт»). Было v1 — концепт: очки, карты, WR, KDA, GPM под «TI 2026», справа топы.
 *  · сегмент «Про · Паб» — колонки только выбранного; позиции сегментом, значки серые;
 *  · первая колонка «Место» — квадратиком, как место, под ним шеврон и на сколько сдвинулся; Про — по MMR, Паб — по «Очкам» (средние за рейтинговый матч, от 100 матчей);
 *  · игрок — фото, ник, во второй строке флаг и имя (длинное — троеточием); позиция серым и перед командой; лого команды 24;
 *  · Valve — одна колонка: место в лидерборде (1–5000), под ним регион коротко;
 *  · Про: MMR с изменением под цифрой, карты со спарклайном формы, WR, K, D, A, KDA, GPM, XPM, урон, герои с точкой по винрейту;
 *    Паб: очки, карты со спарклайном, WR, K, D, A, KDA, GPM, XPM, урон, герои; боковых виджетов нет; от краёв таблицы — 16 px с обеих сторон.
 *  Данные: Про — TI 2026 из базы; Паб, Valve, регион, форма — lab/players-engine/ext.json (OpenDota за всё время, лидерборд Valve 26.11). У места Паб движения нет — истории нет. */
import { scaleLinear } from '@visx/scale'
import { LinePath } from '@visx/shape'
import { curveLinear } from '@visx/curve'
import { useEffect, useMemo, useState } from 'react'
import { Segment } from '@/atoms/Segment'
import { POS_ROLE } from '@/atoms/PosIcon'
import { RoleIcon } from '@/atoms/RoleIcon'
import { Tooltip } from '@/atoms/Tooltip'
import { EntityTag } from '@/atoms/EntityTag'
import { TableWidget, type Column } from '@/common/DataTable'
import { DB, img } from '@/data/db'
import { ListPage, useFitRows } from '@/engine/common/ListPage'
import type { EntityHref } from '@/atoms/EntityTag'
import type { Viewer } from '@/match/state'
import './PlayersListPage.css'
import { t } from '@/i18n'
import { Icon } from '@/atoms/Icon'

const heroName = (id: string) => (DB() as unknown as { hero: (x: string) => { name: string } | null }).hero(id)?.name ?? id
type Stat = { player: string; team: string; maps: number; wins: number; k: number; d: number; a: number; kda: number; gpm: number; xpm: number; lh: number; heroDmg: number; pts: number; ptsDayAgo: number; rank: number; prevRank: number; heroes: { hero: string; maps: number; wins: number }[] }
type Pub = { maps: number; wins: number; k: number; d: number; a: number; gpm: number; xpm: number; dmg: number; rank?: number; pts?: number }
type Ext = { pubHeroes?: Stat['heroes']; region?: string; valve?: number; pub?: Pub; pubForm?: [number, number][]; proForm?: [number, number][] }
type P = { id: string; nick: string; name?: string; role?: number | string; team?: string; flag?: string; st?: Stat; x: Ext }
const POS_OPTS = [{ value: 0, label: t('pages:common.all') }, ...([1, 2, 3, 4, 5] as const).map((p) => ({ value: p, label: <RoleIcon pos={p} size={16} className="list-page-seg-position" />, title: POS_ROLE[p] }))]
const has = (p: P) => !!p.st?.maps
const fx = (v: number, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toString().replace('.', ',')
const E = { main: { t: 'empty' as const } }
const num = (v: number | string | null | undefined) => (v == null ? E : { main: { t: 'num' as const, value: typeof v === 'number' ? fx(v) : v } })

/** v3 (дирижёр 26.11: «номер не нужен — вместо номера рейтинг, в стиле номера; под ним движение, не стрелкой, а шевроном»): место рейтинга квадратиком (1–3 выделены), под ним шеврон и на сколько */
const Chev = ({ up }: { up: boolean }) => <Icon name={up ? 'chevron-up' : 'chevron-down'} size={12} />   // 03.12: из набора
const Rank = ({ n, d }: { n?: number; d?: number | null }) => n ? (
  <span className="players-list-rank"><span className={'table-cell__place' + (n <= 3 ? ' table-cell__place--top' : '')}>{n}</span>{d ? <small className={'num ' + (d > 0 ? 'is-up' : 'is-down')}><Chev up={d > 0} />{Math.abs(d)}</small> : <small className="num is-0">—</small>}</span>) : <span className="players-list-rank"><span className="players-list-rank__0">—</span></span>
/** Число и под ним мелко — изменение ↑↓ (146-25) */
const Up = ({ v, d, better = 1 }: { v: number | string; d?: number | null; better?: 1 | -1 }) => (
  <span className="players-list-up"><b className="num">{v}</b>{d ? <small className={'num ' + (d * better > 0 ? 'is-up' : 'is-down')}><Chev up={d * better > 0} />{Math.abs(d)}</small> : <small className="num is-0">—</small>}</span>)

/** Форма — спарклайн очков за карту (149-28): последние 10 карт, последняя точка — победа / поражение */
function Spark({ f }: { f?: [number, number][] }) {
  if (!f || f.length < 2) return null
  const L = f.slice(-10), vs = L.map((x) => x[0]), lo = Math.min(...vs), hi = Math.max(...vs), W = 44, H = 16
  // лаба visx-charts (15.12): шкалы scaleLinear и линия LinePath (@visx)
  const sx = scaleLinear<number>({ domain: [0, L.length - 1], range: [2, W - 2] }), sy = scaleLinear<number>({ domain: [lo, lo + (hi - lo || 1)], range: [H - 2, 2] })
  const lx = sx(L.length - 1), ly = sy(vs[L.length - 1])
  // svg: спарклайн формы
  return <svg className="players-list-spark" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-label={t('pages:players.formAria', { s: L.map((x) => (x[1] ? t('pages:players.formW') : t('pages:players.formL'))).join('') })}>
    <LinePath data={vs} x={(_, i) => sx(i)} y={(v) => sy(v)} curve={curveLinear} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" /><circle cx={lx} cy={ly} r="2.5" className={L[L.length - 1][1] ? 'is-w' : 'is-l'} /></svg>
}
const Maps = ({ n, f }: { n: number; f?: [number, number][] }) => <span className="players-list-maps"><span className="num">{n}</span><Spark f={f} /></span>

/** Герои с точкой под иконкой (148-27): зелёная ≥ 60 %, жёлтая 40–59, красная < 40; наведение — винрейт */
function Heroes({ hs }: { hs: Stat['heroes'] }) {
  return <span className="list-page-ics players-list-hs">{hs.slice(0, 3).map((h) => { const wr = Math.round((h.wins / h.maps) * 100)
    return <Tooltip key={h.hero} side="top" content={<span className="list-page-tip"><b>{heroName(h.hero)}</b><small>{t('pages:players.heroTip', { wr, maps: t('pages:heroes.mapsN', { count: h.maps }), w: h.wins, l: h.maps - h.wins })}</small></span>}>
      <span className="list-page-ics__w players-list-h" tabIndex={-1}><EntityTag kind="hero" id={h.hero} size="s" className="list-page-icon list-page-icon--hero" /><i className={'players-list-dot ' + (wr >= 60 ? 'is-g' : wr >= 40 ? 'is-y' : 'is-r')} /></span>
    </Tooltip> })}</span>
}

// v2 (дирижёр 26.11: «Про / Паб — сегментом; регион занимает много места; иконки позиций в сегменте — серые»; начальник 26.11, 45: разделение «TI 2026» не нужно):
// Про и Паб — не группами рядом, а сегментом «Про · Паб» над таблицей; Valve — одна колонка: место, под ним регион коротко
const PRO = 'Про', PUB = 'Паб'
const REG: Record<string, [string, string]> = { 'Европа': ['EU', 'Европа'], 'Китай': ['CN', 'Китай'], 'Юго-Восточная Азия': ['SEA', 'Юго-Восточная Азия'], 'Америка': ['AM', 'Америка'] }
/** Регион полностью — для показа (ключ REG — строка из данных) */
const regName = (r?: string) => { const k = REG[r ?? '']?.[0]; return k ? t('pages:region.' + k) : r ?? '' }
const RK: Record<'pro' | 'pub', Column<P>> = {
  pro: { key: 'prank', label: t('pages:players.col.place'), width: 56, pin: true, align: 'left', sort: (r) => -(r.st?.rank ?? 9999), cell: (r) => ({ main: { t: 'text', text: <Rank n={r.st?.rank} d={r.st ? r.st.prevRank - r.st.rank : null} /> }, align: 'left' }) },
  pub: { key: 'urank', label: t('pages:players.col.place'), width: 56, pin: true, align: 'left', sort: (r) => -(r.x.pub?.rank ?? 9999), cell: (r) => ({ main: { t: 'text', text: <Rank n={r.x.pub?.rank} /> }, align: 'left' }) },
}
const cols: Column<P>[] = [
  // 145-24: флаг — перед ником, меньше
  { key: 'who', label: t('pages:players.col.player'), width: 200, pin: true, sort: (r) => r.nick.toLowerCase(), cell: (r) => ({ start: { t: 'photo', player: r.id }, main: { t: 'text', text: r.nick, sub: <span className="players-list-nick" title={r.name}>{r.flag && <img className="players-list-flag" src={img(r.flag)} alt="" />}<span className="players-list-name">{r.name}</span></span> } }) },   // v4: длинное имя — троеточием   // v3: флаг — во второй строке, у имени
  // 145-24: позиция — серым, перед командой
  { key: 'pos', label: t('pages:players.col.pos'), width: 52, sort: (r) => (typeof r.role === 'number' ? r.role : 9), cell: (r) => (typeof r.role === 'number' ? { main: { t: 'text', text: <span className="list-page-role players-list-position" title={POS_ROLE[r.role]}><RoleIcon pos={r.role as 1} size={16} /></span> }, align: 'center' } : E) },
  { key: 'team', label: t('pages:players.col.team'), width: 116, sort: (r) => (r.team ? DB().team(r.team)?.name ?? '' : 'я'), cell: (r) => (r.team ? { start: { t: 'logo', team: r.team, size: 24 }, main: { t: 'text', text: DB().team(r.team)?.mid ?? DB().team(r.team)?.name } } : { main: { t: 'text', text: t('pages:players.noTeam') } }) },
  // 150-29: Valve-рейтинг и регион — одной колонкой: место, под ним регион коротко (наведение — полностью)
  { key: 'valve', label: 'Valve', width: 64, sort: (r) => -(r.x.valve ?? 99999), cell: (r) => (r.x.valve ? { main: { t: 'text', text: <span className="players-list-up" title={t('pages:players.valveTitle', { region: regName(r.x.region) })}><b className="num">{r.x.valve}</b><small className="players-list-region">{REG[r.x.region ?? '']?.[0] ?? r.x.region}</small></span> }, align: 'center' } : E) },
  // 146-25, 147-26: Про
  { key: 'mmr', label: 'MMR', group: PRO, width: 76, sort: (r) => r.st?.pts ?? -1, cell: (r) => (has(r) ? { main: { t: 'text', text: <Up v={r.st!.pts} d={r.st!.pts - r.st!.ptsDayAgo} /> }, align: 'center' } : E) },
  { key: 'maps', label: t('pages:players.col.maps'), group: PRO, width: 92, sort: (r) => r.st?.maps ?? -1, cell: (r) => (has(r) ? { main: { t: 'text', text: <Maps n={r.st!.maps} f={r.x.proForm} /> } } : E) },
  { key: 'wr', label: 'WR', group: PRO, width: 64, sort: (r) => (has(r) ? r.st!.wins / r.st!.maps : -1), cell: (r) => (has(r) ? { main: { t: 'pct', value: (r.st!.wins / r.st!.maps) * 100 } } : E) },
  { key: 'k', label: 'K', group: PRO, width: 52, sort: (r) => (has(r) ? r.st!.k / r.st!.maps : -1), cell: (r) => (has(r) ? num(r.st!.k / r.st!.maps) : E) },
  { key: 'd', label: 'D', group: PRO, width: 52, sort: (r) => (has(r) ? -r.st!.d / r.st!.maps : -99), cell: (r) => (has(r) ? num(r.st!.d / r.st!.maps) : E) },
  { key: 'a', label: 'A', group: PRO, width: 52, sort: (r) => (has(r) ? r.st!.a / r.st!.maps : -1), cell: (r) => (has(r) ? num(r.st!.a / r.st!.maps) : E) },
  { key: 'kda', label: 'KDA', group: PRO, width: 56, sort: (r) => r.st?.kda ?? -1, cell: (r) => (has(r) ? num(r.st!.kda) : E) },
  { key: 'gpm', label: 'GPM', group: PRO, width: 60, sort: (r) => r.st?.gpm ?? -1, cell: (r) => (has(r) ? num(r.st!.gpm) : E) },
  { key: 'xpm', label: 'XPM', group: PRO, width: 60, sort: (r) => r.st?.xpm ?? -1, cell: (r) => (has(r) ? num(r.st!.xpm) : E) },
  { key: 'dmg', label: t('pages:players.col.dmg'), group: PRO, width: 72, sort: (r) => r.st?.heroDmg ?? -1, cell: (r) => (has(r) ? num((r.st!.heroDmg / 1000).toFixed(1) + 'k') : E) },
  { key: 'heroes', label: t('pages:players.col.heroes'), group: PRO, width: 120, phoneHide: true, cell: (r) => (has(r) ? { main: { t: 'text', text: <Heroes hs={r.st!.heroes} /> } } : E) },
  // 146-25, 147-26: Паб
  // v6 (дирижёр 26.11: «в пабе тоже должен быть показатель, по которому меняется место»): «Очки» — средние за рейтинговый матч, по ним место; как MMR у Про
  { key: 'upts', label: t('pages:players.col.pts'), group: PUB, width: 76, sort: (r) => r.x.pub?.pts ?? -1, cell: (r) => (r.x.pub?.pts != null ? { main: { t: 'text', text: <Up v={fx(r.x.pub.pts)} /> }, align: 'center' } : r.x.pub ? { main: { t: 'text', text: <span className="players-list-few" title={t('pages:players.fewTitle')}>{t('pages:players.few')}</span> }, align: 'center' } : E) },
  { key: 'umaps', label: t('pages:players.col.maps'), group: PUB, width: 104, sort: (r) => r.x.pub?.maps ?? -1, cell: (r) => (r.x.pub ? { main: { t: 'text', text: <Maps n={r.x.pub.maps} f={r.x.pubForm} /> } } : E) },
  { key: 'uwr', label: 'WR', group: PUB, width: 64, sort: (r) => (r.x.pub ? r.x.pub.wins / r.x.pub.maps : -1), cell: (r) => (r.x.pub ? { main: { t: 'pct', value: (r.x.pub.wins / r.x.pub.maps) * 100 } } : E) },
  { key: 'uk', label: 'K', group: PUB, width: 52, sort: (r) => r.x.pub?.k ?? -1, cell: (r) => num(r.x.pub?.k) },
  { key: 'ud', label: 'D', group: PUB, width: 52, sort: (r) => -(r.x.pub?.d ?? 99), cell: (r) => num(r.x.pub?.d) },
  { key: 'ua', label: 'A', group: PUB, width: 52, sort: (r) => r.x.pub?.a ?? -1, cell: (r) => num(r.x.pub?.a) },
  { key: 'ukda', label: 'KDA', group: PUB, width: 56, sort: (r) => (r.x.pub ? (r.x.pub.k + r.x.pub.a) / Math.max(1, r.x.pub.d) : -1), cell: (r) => (r.x.pub ? num((r.x.pub.k + r.x.pub.a) / Math.max(1, r.x.pub.d)) : E) },
  { key: 'ugpm', label: 'GPM', group: PUB, width: 60, sort: (r) => r.x.pub?.gpm ?? -1, cell: (r) => num(r.x.pub?.gpm != null ? Math.round(r.x.pub.gpm) : null) },
  { key: 'uxpm', label: 'XPM', group: PUB, width: 60, sort: (r) => r.x.pub?.xpm ?? -1, cell: (r) => num(r.x.pub?.xpm != null ? Math.round(r.x.pub.xpm) : null) },
  { key: 'udmg', label: t('pages:players.col.dmg'), group: PUB, width: 72, sort: (r) => r.x.pub?.dmg ?? -1, cell: (r) => (r.x.pub?.dmg ? num((r.x.pub.dmg / 1000).toFixed(1) + 'k') : E) },
  { key: 'uheroes', label: t('pages:players.col.heroes'), group: PUB, width: 120, phoneHide: true, cell: (r) => (r.x.pubHeroes?.length ? { main: { t: 'text', text: <Heroes hs={r.x.pubHeroes} /> } } : E) },   // v4: герои и в пабе — 3 самых частых, точка — винрейт
]

export type PlayersListPageProps = { viewer?: Viewer; entityHref?: EntityHref }
export function PlayersListPage({ viewer = 'in', entityHref }: PlayersListPageProps) {
  const [side, setSide] = useState<'pro' | 'pub'>('pro')
  const [ext, setExt] = useState<Record<string, Ext>>({})
  useEffect(() => { fetch(window.DB.url('players-engine/ext.json')!).then((r) => r.json()).then(setExt).catch(() => {}) }, [])
  const all = useMemo<P[]>(() => {
    const D = DB() as unknown as { players: () => P[]; playerStats: (t: string) => Stat[] }
    const st = Object.fromEntries(D.playerStats('ti-2026').map((s) => [s.player, s]))
    return D.players().filter((p) => p.role !== 'coach').map((p) => ({ ...p, st: st[p.id], x: ext[p.id] ?? {} }))
  }, [ext])
  const [pos, setPos] = useState(0)
  const list = useMemo(() => all.filter((p) => !pos || p.role === pos), [all, pos])
  const { box, fit } = useFitRows()
  return (
    <div className="players-list">
    <ListPage viewer={viewer} entityHref={entityHref} section="players" title={t('pages:players.title')} crumb={t('pages:players.crumb')} about={[{ k: t('pages:players.about.players'), v: String(all.length) }, { k: t('pages:players.pro'), v: t('pages:players.about.pro') }, { k: t('pages:players.pub'), v: t('pages:players.about.pub') }, { k: 'Valve', v: t('pages:players.about.valve') }]}>
      <div ref={box}><TableWidget key={fit + ':' + Object.keys(ext).length + side} rows0={fit} title={t('pages:players.all')}
        info={{ title: t('pages:players.all'), rows: [[t('pages:players.about.players'), String(list.length)], [t('pages:players.pro'), t('pages:players.info.pro')], ['MMR', t('pages:players.info.mmr')], [t('pages:players.info.changeK'), t('pages:players.info.change')], [t('pages:players.pub'), t('pages:players.info.pub')], [t('pages:players.info.pubRankK'), t('pages:players.info.pubRank')], ['Valve', t('pages:players.info.valve')], [t('pages:players.info.formK'), t('pages:players.info.form')], [t('pages:players.info.dotK'), t('pages:players.info.dot')]], note: t('pages:players.info.note') }}
        rows={list} columns={[RK[side], ...cols].filter((c) => !c.group || c.group === (side === 'pro' ? PRO : PUB)).map((c) => ({ ...c, group: undefined }))} rowKey={(r) => r.id} def={side === 'pro' ? { key: 'prank', dir: -1 } : { key: 'urank', dir: -1 }}
        actions={<><Segment<'pro' | 'pub'> size="sm" value={side} onChange={setSide} options={[{ value: 'pro', label: t('pages:players.pro') }, { value: 'pub', label: t('pages:players.pub') }]} /><Segment<number> size="sm" className="players-list-posseg" value={pos} onChange={setPos} options={POS_OPTS} /></>} /></div>
    </ListPage>
    </div>
  )
}
