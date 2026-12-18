/** ЛАБА card-cs-lol v26 / v27 — компактная строка Live (ТЗ schedule-pilot «Компактная строка Live»): команды, счёт серии, карта / игра и её время; у CS2 вместо времени — счёт раундов.
 *  Одна на три игры. Другие фазы — на том же месте. Больше ничего не добавляем: ни объектов, ни K/D/A, ни графика. */
import { Avatar } from '@/atoms/Avatar'
import { MapChip } from '@/atoms/MapChip'
import type { SeriesView } from '@/engine/schedule/model'
import type { Cs8 } from './cs8'
import type { Lol8 } from './lol8'
import { H, Hide, useHide } from './hide'
import { x8 } from './tx8'
import { useMemo } from 'react'
import { locale } from '@/i18n'
import './compact8.css'

const clk = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
type V = SeriesView & { cs8?: Cs8; lol8?: Lol8 }

function State({ s, tz }: { s: V; tz: string }) {
  const { hide } = useHide(), p = s.phase, L = s.lol8, C = s.cs8, m = s.map
  const live = (name: string, val: string | null, o: { pause?: boolean; secret?: boolean } = {}) => <><MapChip live={!o.pause} tone={o.pause ? 'warn' : undefined}>{o.pause ? x8('Пауза') : name}</MapChip>{o.pause && <span>{name}</span>}<b className="num">{val == null ? '—' : o.secret ? <H v={val} /> : val}</b></>
  const word = (t: string, val?: string) => <><span>{t}</span>{val && <b className="num">{val}</b>}</>
  const at = (iso: string) => new Date(iso).toLocaleString(locale(), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: tz })
  if (p.kind === 'cancelled') return word(x8('Отменён'))
  if (p.kind === 'forfeit') return word(hide ? x8('Итог скрыт') : x8('Тех. победа {t}', { t: p.winner.name }))
  if (p.kind === 'finished') return word(hide ? x8('Итог скрыт') : p.winner.known ? x8('Победа {t}', { t: p.winner.value.name }) : x8('Завершён'))
  if (p.kind === 'postponed') return word(x8('Перенесён'))
  if (L && L.stage !== 'pre') { const g = x8('Игра {n}', { n: L.game })
    if (L.stage === 'draft') return <><MapChip live>{g}</MapChip><span>{x8('Драфт')}</span></>
    if (L.stage === 'loading') return word(g + ' · ' + x8('Загрузка'))
    if (L.stage === 'remake') return word(g + ' · ' + x8('Переигровка'))
    if (L.stage === 'await') return word(g + ' · ' + x8('Ждём результат'))
    if (L.stage === 'between') return word(x8('Ожидаем начала игры {n}', { n: L.game + 1 }))
    return live(g, L.clock != null ? clk(L.clock) : null, { pause: !!L.pause }) }
  if (C && C.stage !== 'pre') {
    if (C.stage === 'veto') return <><MapChip live={!!C.veto?.next}>{x8('Вето')}</MapChip></>
    if (C.stage === 'intro') return word(`${C.map?.name ?? '—'} · ${x8('Скоро начнётся')}`)
    if (C.stage === 'next') return word(x8('Следующая карта') + (C.next?.name ? ' · ' + C.next.name : ''))
    const sc = C.rounds ? C.rounds.reduce((a, r) => { if (r.w != null) a[r.w]++; return a }, [0, 0]) : null; if (C.stage === 'halftime') return word(`${C.map?.name} · ${x8('Перерыв')}`)
    return live(C.map?.name ?? '—', sc ? sc.join(' : ') : null, { pause: !!C.pause, secret: true }) }
  if (p.kind === 'between_maps') return word(x8('Перерыв'))
  if (p.kind === 'draft') return <><MapChip live>{`Map ${m?.number ?? '—'}`}</MapChip><span>{x8('Драфт')}</span></>
  if (p.kind === 'live') return live(`Map ${m?.number ?? '—'}`, m?.clock.known ? clk(m.clock.value) : null, { pause: !!m?.paused })
  return word(p.kind === 'scheduled' && p.start.known ? at(p.start.value) : x8('Ожидаем начала'))
}

export function CompactRow({ s, timezone, spoil = false }: { s: SeriesView; timezone: string; spoil?: boolean }) {
  const ctx = useMemo(() => ({ hide: spoil, show: () => {}, feed: 'fresh' as const }), [spoil])
  const pre = s.phase.kind === 'scheduled' || s.phase.kind === 'postponed' || s.phase.kind === 'cancelled'
  const T = (i: 0 | 1) => { const x = s.teams[i], name = x.known ? x.value.name : x8('Уточняется'); return <span className={'compact8__t is-' + i}><span title={name}>{name}</span>{x.known && <Avatar kind="team" id={x.value.id} src={x.value.logo ?? undefined} size={20} fallback="icon" alt="" />}</span> }
  return <Hide.Provider value={ctx}><div className="compact8">{T(0)}<b className="compact8__sc num">{s.score.known && !pre ? <H v={s.score.value.join(' : ')} /> : '—'}</b>{T(1)}<span className="compact8__st"><State s={s} tz={timezone} /></span></div></Hide.Provider>
}
