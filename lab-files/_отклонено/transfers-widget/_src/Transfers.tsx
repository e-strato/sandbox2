/** Лаба transfers-widget: три вида виджета «Трансферы». v0 — компонент продукта как есть.
 *  Общее: строки одной высоты, команды на одной линии; «Без команды» и «Запас» словами; строк столько, сколько целиком помещается,
 *  остаток высоты поровну уходит в строки — пустоты над кнопкой нет. На странице команды — своей высоты.
 *  v1 — ровная таблица · v2 — по дням, переход словами · v3 — события: кто перешёл вместе — одной строкой. */
import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { t, locale } from '@/i18n'
import { Avatar } from '@/atoms/Avatar'
import { Button } from '@/atoms/Button'
import { EntityTag } from '@/atoms/EntityTag'
import { Icon } from '@/atoms/Icon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { Widget } from '@/atoms/Widget'
import { DB, img, type Transfer } from '@/data/db'
import { Transfers as Product } from '@/engine/common/Transfers/v3/Transfers'
import './Transfers.css'

const V = document.body.dataset.v ?? 'v0'
type Props = { team?: string; limit?: number; allHref?: string }
/** Один переход: те же день, откуда и куда — вместе */
type Move = { key: string; date: string; from: string | null; to: string | null; who: Transfer[]; /** ушёл в запас или без команды */ out: boolean }
type Line = { h: number; key: string; node: ReactNode; head?: boolean }

const ROLE: Record<string, string> = { coach: 'Тренер', loan: 'Аренда', standin: 'Замена', inactive: 'Запас' }
const player = (id: string) => DB().player(id) as { nick?: string; flag?: string; role?: number | string } | null
const nick = (x: Transfer) => player(x.player)?.nick ?? x.nick
const name = (id: string) => DB().team(id)?.name ?? id
const dm = (d: string) => d.split('-').slice(1).reverse().join('.')
const day = (d: string) => new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'))
/** Чем кончился переход, если новой команды нет */
const nowhere = (x: Transfer) => (x.kind === 'inactive' ? 'Запас' : 'Без команды')
/** Роль словом — когда её не видно по «куда» */
const role = (x: Transfer) => (x.kind === 'inactive' && !x.to ? undefined : ROLE[x.kind] ?? (player(x.player)?.role === 'coach' ? ROLE.coach : undefined))

function moves(list: Transfer[], together: boolean): Move[] {
  const out = new Map<string, Move>()
  for (const x of list) {
    const key = together ? [x.date, x.from, x.to, x.to ? '' : x.kind].join('|') : x.id
    const m = out.get(key)
    if (m) m.who.push(x); else out.set(key, { key, date: x.date, from: x.from, to: x.to, who: [x], out: !x.to })
  }
  return [...out.values()]
}

const Who = ({ x, size = 's' }: { x: Transfer; size?: 's' | 'm' }) => { const p = player(x.player), f = img(p?.flag)
  return <EntityTag kind="player" id={x.player} size={size} label={nick(x)} pos={typeof p?.role === 'number' ? p.role : undefined} end={f ? <img className="tr-flag" src={f} alt="" /> : undefined} /> }
const Arrow = () => <Icon name="arrow-right" size={14} className="tr-arrow" />
/** Команда логотипом; нет — тихий прочерк, смысл — подсказкой */
const Logo = ({ id, none }: { id: string | null; none: string }) => id ? <span className="tr-logo" title={name(id)}><TeamLogo team={id} size={20} alt={name(id)} /></span> : <span className="tr-logo is-none" title={none}>—</span>
/** Команда словом */
const Team = ({ id, none, main, logo }: { id: string | null; none: string; main?: boolean; logo?: boolean }) => <span className={'tr-team' + (main && id ? ' is-main' : '')}>{id && logo && <TeamLogo team={id} size={14} alt="" />}<span>{id ? name(id) : none}</span></span>
const Way = ({ m, logo }: { m: Move; /** v3 — без: логотип уже стоит слева */ logo?: boolean }) => <span className="tr-way"><Team id={m.from} none="Без команды" logo={logo} /><Arrow /><Team id={m.to} none={nowhere(m.who[0])} main logo={logo} /></span>

function lines(list: Transfer[]): Line[] {
  if (V === 'v1') return list.map((x, i) => ({ h: 36, key: x.id, node: <div className="tr-row tr-row--table">
    <time className={list[i - 1]?.date === x.date ? 'is-same' : undefined} dateTime={x.date}>{dm(x.date)}</time>
    <span className="tr-who"><Who x={x} />{(role(x) || x.kind === 'inactive') && <small>{role(x) ?? 'Запас'}</small>}</span>
    <Logo id={x.from} none="Без команды" /><Arrow /><Logo id={x.to} none={nowhere(x)} /></div> }))
  const ms = moves(list, V === 'v3')
  if (V === 'v2') return ms.flatMap((m, i) => { const x = m.who[0], r = role(x), p = player(x.player), row: Line = { h: 48, key: m.key, node: <div className="tr-row tr-row--day">
    <Avatar kind="player" id={x.player} size={28} pos={typeof p?.role === 'number' ? p.role : undefined} alt="" />
    <span className="tr-text"><span className="tr-name"><b>{nick(x)}</b>{p?.flag && <img className="tr-flag" src={img(p.flag)} alt="" />}{r && <small>{r}</small>}</span><Way m={m} logo /></span></div> }
    return ms[i - 1]?.date === m.date ? [row] : [{ h: 28, key: 'd' + m.date, head: true, node: <time dateTime={m.date}>{day(m.date)}</time> }, row] })
  return ms.map((m) => ({ h: 52, key: m.key, node: <div className="tr-row tr-row--event">
    <span className={'tr-crest' + (m.to ? '' : ' is-out')}><TeamLogo team={(m.to ?? m.from)!} size={28} alt="" /></span>
    <span className="tr-text"><span className="tr-name"><b>{m.who.map(nick).join(', ')}</b>{m.who.length === 1 && role(m.who[0]) && <small>{role(m.who[0])}</small>}</span><Way m={m} /></span>
    <time dateTime={m.date}>{dm(m.date)}</time></div> }))
}

export function Transfers(p: Props) { return V === 'v0' ? <Product {...p} /> : <Lab {...p} /> }

function Lab({ team, limit = 10, allHref = '#transfers' }: Props) {
  const all = useMemo(() => lines((DB() as unknown as { transfers: (o: object) => Transfer[] }).transfers({ game: 'dota2', team })), [team])
  const box = useRef<HTMLDivElement>(null), [n, setN] = useState(limit), [fit, setFit] = useState(false)
  useLayoutEffect(() => {
    const el = box.current; if (!el) return
    const wide = matchMedia('(min-width: 1200px)')
    const f = () => {
      const on = !team && wide.matches; setFit(on)
      if (!on) { let k = 0, j = 0; while (j < all.length && k < limit) if (!all[j++].head) k++; setN(j); return }   // limit — переходы, заголовки дней не в счёт
      let h = 0, i = 0
      while (i < all.length && h + all[i].h <= el.clientHeight) h += all[i++].h
      setN(i && all[i - 1].head ? i - 1 : i)   // заголовок дня без строк под ним не оставляем
    }
    f(); const ro = new ResizeObserver(f); ro.observe(el); wide.addEventListener('change', f); return () => { ro.disconnect(); wide.removeEventListener('change', f) }
  }, [all, limit, team])
  return (
    <Widget head="card" fluid className={`transfers-list tr tr--${V}` + (fit ? ' is-fit' : '')} title={t('common:transfers.title')} icon="wd-transfers" tone="blue">
      {V === 'v1' && <div className="tr-row tr-row--table tr-head"><span>Дата</span><span>Игрок</span><span>Откуда</span><span /><span>Куда</span></div>}
      <div className="tr-list" ref={box} role="list">
        {all.length ? all.slice(0, n).map((l) => <div key={l.key} role="listitem" className={'tr-line' + (l.head ? ' is-day' : '')} style={{ '--tr-h': l.h + 'px' } as CSSProperties}>{l.node}</div>) : <p className="tr-empty">{t('common:transfers.empty')}</p>}
      </div>
      <div className="transfers__footer"><Button variant="secondary" size="s" href={allHref}>{t('common:transfers.all')}</Button></div>
    </Widget>
  )
}
