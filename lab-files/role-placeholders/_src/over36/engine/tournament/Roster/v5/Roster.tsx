import type { ReactNode, PointerEvent } from 'react'
/** 25.11: minWidth 1040 → 1000 — таблица влезает в главную колонку (1038), шапка липнет к странице обычным способом, без сдвига (дирижёр: «у участников тупит»).
 *  «Участники» движка v5 (26.11): колонка «Паб» игрока → «Ранг» — медаль с местом в рейтинге Valve; подсказки на «Про» и рейтингах команды (лаба roster-medals v6, 135-14).
 *  Было v4 (25.11, лаба tour-roster v15; созвон 25.11: 108-1 … 111-4; дирижёр 25.11: «переносим в продукт»). Поверх v3:
 *  у каждой позиции — группа колонок «Игрок · Паб · Про» (108-1, 110-3: позиция в шапке группы значком и номером, у игрока два рейтинга — паб и про, одного вида);
 *  значки позиций — как в Доте, цветом позиции (RoleIcon, 111-4: без квадратиков); «Основной» не пишем, замена — фиолетовым значком в углу аватара,
 *  кольцом вокруг аватара и «N дн» (109-2); у команды Паб над Про; игрок — тегом (переход на страницу); текст на ступень мельче.
 *  Наведение, как у общей таблицы: «Игрок · Паб · Про» под мышью — ярче всех, колонка позиции светлее, остальные позиции — 30 %, строка команды — яркая и светлее. */
/** v3 (25.11, лаба tables-rules v22): общие правила таблиц (TableTools) — «i» → шестерёнка (сведения + колонки MMR и позиций + «Сбросить всё»),
 *  «На весь экран» окном (и карточками), 10 команд + «Показать ещё». Остальное — как v2. */
/** Лаба tour-chat-24 v1 (чат 24.11: 97-2, 98-3, 99-4) — копия Roster v1: роль словом рядом со значком; лого 22 и аватары 24; цифры — Geist Mono 12 (lab.css).
 *  «Участники» движка v1 (лаба tour-roster v7, дирижёр 20.11; созвон 20.11: 87-26, 88-27, 89-28) — без раскрытия, состав сразу в строке.
 *  Строка: # · команда (лого, название, форма точками под ним) · MMR (навёл — MMR и GL2) · пять игроков.
 *  Позиция — в заголовке колонки значком и цифрой. Игрок — тегом: круглый аватар 20, ник, значок статуса (основной — щит, запасной — игрок,
 *  замена — стрелки фиолетовым), MMR; навёл на тег — статус, MMR и GL2. ‼️ Дни замены — от даты в базе, нет даты — от начала турнира. */
import { DB } from '@/data/db'
import { t as tr } from '@/i18n'
import { tourData, type Team } from '@/tournament/data/teams'
import { TOUR_ID, type TourKey } from '@/tournament/state'
import { Widget } from '@/atoms/Widget'
import { PlayerPhoto } from '@/atoms/PlayerPhoto'
import { EntityTag } from '@/atoms/EntityTag'
import { Table, HeadCell } from '@/common/Table'
import { Icon } from '@/atoms/Icon'
import { Tooltip } from '@/atoms/Tooltip'
import { img } from '@/data/db'
import { valvePlace, medalSrc } from '@/tournament/data/ranks'
import { Segment } from '@/atoms/Segment'
import { Participants } from '@/recipes/Participants'
import { useState } from 'react'
import '@/recipes/Participants/index.css'   // сверка ДС 04.12: стили Participants — через index.css
import './Roster.css'
import { useRef } from 'react'
import { RoleIcon } from '@/atoms/RoleIcon'
import type { InfoTipData } from '@/atoms/InfoTip'
import { TableSettings, FullButton, FullFrame, ShowMore, useTableTools } from '@/common/TableTools'

export type RosterProps = { tour: TourKey }

/* eslint-disable @typescript-eslint/no-explicit-any */
// 98-3: роль словом — как просил начальник, по-английски (Carry, Support…)
const ROLE: Record<number, string> = { 1: 'Carry', 2: 'Mid', 3: 'Offlane', 4: 'Soft Support', 5: 'Hard Support' }
/** Статус — строка логики (по-русски: «Замена · N дн.»); показ — через перевод */
const swapDays = (st: string) => st.match(/(\d+)/)?.[1] ?? ''
const nk = (s: string) => s.replace(/[♠-♧\u{1F0A0}-\u{1F0FF}]/gu, '').trim()

/** Данные «Участников» — общие для таблицы и карточек: составы, статусы, рейтинги; подсказка «i» одна на оба вида */
function useModel(tour: TourKey) {
  const D = tourData(tour), now = String((DB().data as any).now).slice(0, 10)
  const t0 = String((DB().data as any).tours?.[TOUR_ID[tour]]?.start ?? (DB().data as any).tours?.[TOUR_ID[tour]]?.from ?? now).slice(0, 10)
  const since = (s: string | undefined) => { const m = s?.match(/(\d{2})\.(\d{2})/); const d = m ? `${now.slice(0, 4)}-${m[2]}-${m[1]}` : t0; return Math.max(1, Math.round((Date.parse(now) - Date.parse(d)) / 864e5)) }
  const cur = (t: Team) => t.p.map((x, i) => { const s = (D.swaps0[t.id] || []).find((y) => y.pos === i + 1); return s ? { nick: s.who, sub: s } : { nick: x.nick, sub: undefined } })
  const status = (t: Team, x: ReturnType<typeof cur>[number]) => {
    if (!x.sub) { const mk = D.mark[x.nick] || ''; return mk.startsWith('стендин') ? `Замена · ${since(undefined)} дн.` : 'Основной' }
    if (t.subs.some((s) => s.nick === x.nick)) return 'Запасной'
    return `Замена · ${since(x.sub.why || D.mark[x.nick])} дн.`
  }
  const rt = (t: Team, k: 'b' | 'd') => Math.round(cur(t).reduce((a, x) => a + D.rate(t, x.nick)[k], 0) / 5)
  const form5 = (t: Team) => { const f = D.series(t).slice(0, 5); return <span className="t-part__f5">{Array.from({ length: 5 }, (_, j) => { const v = f[j]; return v ? <i key={j} className={'t-part__fd t-part__fd--' + (v[0] > v[1] ? 'w' : v[0] < v[1] ? 'l' : 'd')} title={`${t.name} — ${v[2]} · ${v[0]}:${v[1]} · ${v[3]}`} /> : <i key={j} className="t-part__fe">–</i> })}</span> }
  const teams = [...D.teams].sort((a, b) => rt(b, 'd') - rt(a, 'd'))
  // v8: «14 команд» из шапки — в подсказку, справа только «i»; там же — средний MMR и число замен
  const nSw = teams.reduce((a, t) => a + cur(t).filter((x) => status(t, x).startsWith('Замена')).length, 0)
  const info: InfoTipData = { title: tr('tournament:roster.title'), rows: [[tr('tournament:roster.info.teams'), String(teams.length)], [tr('tournament:roster.info.avgMmr'), String(Math.round(teams.reduce((a, t) => a + rt(t, 'b'), 0) / Math.max(1, teams.length)))],
        [tr('tournament:roster.info.swaps'), String(nSw)]],
        legend: [{ mark: 'swap', text: tr('tournament:roster.info.legendSwap') }] }
  return { D, cur, status, rt, form5, teams, info }
}

function RosterTable({ tour, extra }: RosterProps & { extra?: ReactNode }) {
  // крест: колонка и ячейка под мышью — классами, без перерисовки (строку подсвечивает CSS .table-row:hover)
  const box = useRef<HTMLDivElement>(null)
  const CLS = ['table-cell--col', 'table-cell--hit', 'table-header-cell--col', 'table-cell--dim', 'table-header-cell--dim']
  const clear = () => box.current?.querySelectorAll('.table-cell--col, .table-cell--hit, .table-header-cell--col, .table-cell--dim, .table-header-cell--dim').forEach((x) => x.classList.remove(...CLS))
  const over = (e: PointerEvent) => {
    const root = box.current; if (!root || e.pointerType !== 'mouse') return
    clear()
    const td = (e.target as HTMLElement).closest('tbody td[data-g]') as HTMLElement | null; if (!td) return
    const g = td.dataset.g!, tr = td.parentElement!
    root.querySelectorAll(`tbody td[data-g="${g}"]`).forEach((x) => x.classList.add('table-cell--col'))
    root.querySelectorAll(`thead th[data-g="${g}"]`).forEach((x) => x.classList.add('table-header-cell--col'))
    tr.querySelectorAll(`td[data-g="${g}"]`).forEach((x) => x.classList.add('table-cell--hit'))
    // фокус: навели на позицию — остальные позиции тише (команда и # — нет)
    if (g !== 'team') {
      root.querySelectorAll(`tbody td[data-g^="p"]:not([data-g="${g}"])`).forEach((x) => { if (x.parentElement !== tr) x.classList.add('table-cell--dim') })   // строка под мышью не гаснет
      root.querySelectorAll(`thead th[data-g^="p"]:not([data-g="${g}"])`).forEach((x) => x.classList.add('table-header-cell--dim'))
    }
  }
  const leave = clear
  const { D, cur, status, rt, form5, teams, info } = useModel(tour)
  const T = useTableTools(teams.length), on = (k: string) => !T.hidden.includes(k)
  const POS = [1, 2, 3, 4, 5].filter((p) => on('p' + p))
  const shown = T.more.limit !== undefined ? teams.slice(0, T.more.limit) : teams
  return (
    <FullFrame full={T.full} onClose={() => T.setFull(false)}>
    <Widget head="line" fluid title={tr('tournament:roster.title')} className={T.more.cut ? 'tt-cut' : undefined} actions={<>{extra}
      <TableSettings info={info} columns={[{ key: 'mmr', label: 'MMR' }, ...[1, 2, 3, 4, 5].map((p) => ({ key: 'p' + p, label: tr('tournament:roster.posN', { n: p }) }))]} hidden={T.hidden} onToggle={T.toggle} dirty={T.dirty} onResetAll={T.reset} />
      <FullButton full={T.full} onChange={T.setFull} /></>}>
      <div className="roster roster--v2 roster--v3 roster--big roster roster roster roster roster" ref={box}>
        <Table label={tr('tournament:roster.title')} minWidth={1000} onPointerOver={over} onPointerLeave={leave}>
          <colgroup><col style={{ width: 28 }} /><col style={{ width: 132 }} />{on('mmr') && <col style={{ width: 52 }} />}{POS.map((p) => <><col key={'a' + p} /><col key={'b' + p} style={{ width: 38 }} /><col key={'c' + p} style={{ width: 38 }} /></>)}</colgroup>
          <thead>
            <tr><th className="table-header-cell table-header-cell--group" colSpan={2} />{on('mmr') && <th className="table-header-cell table-header-cell--group" />}
              {POS.map((p, n) => <th key={p} data-g={'p' + p} className={'table-header-cell table-header-cell--group roster__g' + (n % 2 ? '' : ' roster--alt')} colSpan={3} title={ROLE[p]}><span className="roster__gt"><RoleIcon pos={p as 1} />{p}</span></th>)}</tr>
            <tr><HeadCell>#</HeadCell><HeadCell align="left" data={{ g: 'team' }}>{tr('tournament:roster.col.team')}</HeadCell>{on('mmr') && <HeadCell data={{ g: 'team' }}><span className="roster__r2h">{tr('tournament:roster.col.pub')}<br />{tr('tournament:roster.col.pro')}</span></HeadCell>}
              {POS.map((p, n) => { const c = n % 2 ? undefined : 'roster--alt'; return [<HeadCell key={'a' + p} align="left" className={c} data={{ g: 'p' + p }}>{tr('tournament:roster.col.player')}</HeadCell>, <HeadCell key={'b' + p} className={c} data={{ g: 'p' + p }}>{tr('tournament:roster.col.rank')}</HeadCell>, <HeadCell key={'c' + p} className={c} data={{ g: 'p' + p }}>{tr('tournament:roster.col.pro')}</HeadCell>] })}</tr>
          </thead>
          <tbody>{shown.map((t, k) => (
            <tr key={t.id} className="roster__r table-row">
              <td className="table-cell roster__k num">{k + 1}</td>
              <td className="table-cell table-cell--left" data-g="team"><span className="roster__t"><EntityTag kind="team" id={t.dbId || t.id} size="l" pic={t.logo ? <img className="entity-tag__logo" src={t.logo} alt="" /> : undefined} label={<b>{t.name}</b>} />{form5(t)}</span></td>
              {on('mmr') && <td className="table-cell roster__num" data-g="team"><Tip b={tr('tournament:roster.tip.avg')} s={tr('tournament:roster.tip.avgSub', { pub: rt(t, 'b'), pro: rt(t, 'd') })}><span className="roster__r2"><span>{rt(t, 'b')}</span><span>{rt(t, 'd')}</span></span></Tip></td>}
              {cur(t).map((x, j) => { if (!on('p' + (j + 1))) return null; const st = status(t, x), r = D.rate(t, x.nick), sw = st.startsWith('Замена'), c = j % 2 ? '' : ' roster--alt'; return [
                <td key={'a' + j} className={'table-cell table-cell--left roster__pc' + c} data-g={'p' + (j + 1)}>
                  <Tooltip side="top" content={<span className="roster__tip"><b>{x.nick}</b>{sw && <span>{tr('tournament:roster.swapTip', { n: swapDays(st) })}</span>}</span>}>
                    <span className="roster__tw" tabIndex={-1}>
                      <EntityTag kind="player" id={x.nick} size="l" className="roster__tag"
                        pic={<span className={'roster__avatar' + (sw ? ' roster__avatar--sw' : '')}><PlayerPhoto player={x.nick} role={j + 1} size={22} radius={11} />{sw && <i className="roster__sw" role="img" aria-label={tr('tournament:roster.swap')}><Icon name="swap" size={10} /></i>}</span>}
                        label={<span className="roster__name"><b>{nk(x.nick)}</b>{sw && <small className="roster__swd">{tr('tournament:roster.days', { n: swapDays(st) })}</small>}</span>} />
                    </span>
                  </Tooltip>
                </td>,
                <td key={'b' + j} className={'table-cell roster__num roster__rank' + c} data-g={'p' + (j + 1)}><Medal nick={x.nick} /></td>,
                <td key={'c' + j} className={'table-cell roster__num' + c} data-g={'p' + (j + 1)}><Tip b={tr('tournament:roster.tip.pro', { n: r.d })} s={tr('tournament:roster.tip.proSub')}><span>{r.d}</span></Tip></td>] })}
            </tr>))}
          </tbody>
        </Table>
      </div>
      <ShowMore total={teams.length} limit={T.more.limit} full={T.full} onChange={T.more.setOpen} />
    </Widget>
    </FullFrame>
  )
}

/** v5 (26.11, лаба roster-medals v6, 135-14; начальник: «медали рейтинга + номер — забрать»): в колонке «Ранг» — медаль Immortal 20 и место в рейтинге Valve под ней.
 *  Наведение — подсказка плашкой, как у игрока. Нет данных — пусто. Расчётный «Паб» — в подсказке команды и в шестерёнке («Средний MMR») */
function Medal({ nick }: { nick: string }) {
  const n = valvePlace(nick); if (!n) return null
  return <Tip b={tr('tournament:roster.tip.medal', { n })} s={tr('tournament:roster.tip.medalSub')}><span className="roster__medal"><img src={img(medalSrc(n))} alt="" /><b className="num">{n}</b></span></Tip>
}
/** Подсказка плашкой (Tooltip) — строка жирно и строка мельче, как у игрока */
const Tip = ({ b, s, children }: { b: string; s: string; children: ReactNode }) => <Tooltip side="top" content={<span className="roster__tip"><b>{b}</b><span>{s}</span></span>}><span className="roster__hv" tabIndex={-1}>{children}</span></Tooltip>

/** «Участники» — два вида (лаба tour-chat-24 v18, дирижёр 24.11: «должны переключаться — таблицей и карточками»; потеряли 20.11):
 *  сегмент «Карточками / Строками» справа в шапке перед «i»; карточками — карточки команд Participants (без порядка «Посев / Рейтинг / А–Я»). */
export function Roster({ tour }: RosterProps) {
  const { info } = useModel(tour)
  const [view, setView] = useState<'list' | 'teams'>('list')
  const seg = <Segment<'list' | 'teams'> value={view} onChange={setView} aria-label={tr('tournament:roster.view')}
    options={[{ value: 'teams', label: <Icon name="grid" />, title: tr('tournament:roster.cards') }, { value: 'list', label: <Icon name="list" />, title: tr('tournament:roster.rows') }]} />
  if (view === 'teams') return <RosterCards tour={tour} info={info} seg={seg} onList={() => setView('list')} />
  return <RosterTable tour={tour} extra={seg} />
}

/** Карточками: шестерёнка — только сведения; «На весь экран» — окном */
function RosterCards({ tour, info, seg, onList }: { tour: TourKey; info: InfoTipData; seg: ReactNode; onList: () => void }) {
  const [full, setFull] = useState(false)
  return <FullFrame full={full} onClose={() => setFull(false)}>
    <Participants tour={tour} who="fan" view="teams" onView={onList} sw={seg} extra={<><TableSettings info={info} /><FullButton full={full} onChange={setFull} /></>} />
  </FullFrame>
}
