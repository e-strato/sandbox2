/** Лаба transfers-widget. v0 — компонент продукта как есть. v4 — он же, приведён к правилам таблиц (Ядро/Таблица/Правила): только общие части, своей разметки строк нет.
 *  Было → стало:
 *  · Widget head="card" → "line": таблица от края до края виджета, поле 12 даёт ячейка — как у всех таблиц (было 12 + 12, на Tournaments шапка 24);
 *  · строки compact 34 → обычные 44: подпись роли помещается, все строки одной высоты;
 *  · роль — подписью под ником в «кто» (было — под логотипом команды, логотип уезжал вверх); фото и флаг — слотами ячейки;
 *  · число строк — по месту в колонке, а не по расчёту страницы. */
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { t } from '@/i18n'
import { Button } from '@/atoms/Button'
import { Widget } from '@/atoms/Widget'
import { DataTable, type Column } from '@/common/DataTable'
import type { CellSpec } from '@/common/Table/Cell'
import { DB, img, type Transfer } from '@/data/db'
import { Transfers as Product } from '@/engine/common/Transfers/v3/Transfers'
import './Transfers.css'

type Props = { team?: string; limit?: number; allHref?: string }
const ROLE: Record<string, string> = { coach: t('common:transfers.coach'), inactive: t('common:transfers.inactive'), loan: t('common:transfers.loan'), standin: t('common:transfers.standin') }
const ROW = 44   // --tbl-row обычной таблицы
const dm = (d: string) => d.split('-').slice(1).reverse().join('.')
const player = (id: string) => DB().player(id) as { nick?: string; flag?: string } | null
const team = (id: string | null): CellSpec => ({ main: id && DB().team(id) ? { t: 'logos', teams: [id] } : { t: 'empty' }, align: 'center' })

const COLUMNS: Column<Transfer>[] = [
  { key: 'd', label: t('common:transfers.date'), width: 56, phoneWidth: 56, cell: (r) => ({ main: { t: 'num', value: dm(r.date) } }) },
  { key: 'p', label: t('common:player'), width: 140, phoneWidth: 140, align: 'left', cell: (r) => ({ start: { t: 'photo', player: r.player }, main: { t: 'text', text: player(r.player)?.nick ?? r.nick, sub: ROLE[r.kind] }, end: { t: 'flag', src: img(player(r.player)?.flag) } }) },
  { key: 'f', label: t('common:transfers.from'), width: 50, phoneWidth: 50, cell: (r) => team(r.from) },
  { key: 'a', label: '', width: 24, phoneWidth: 24, cell: (r) => ({ main: { t: 'badge', text: '→', tone: !r.to ? 'down' : !r.from ? 'up' : 'muted' } }) },
  { key: 't', label: t('common:transfers.to'), width: 50, phoneWidth: 50, cell: (r) => team(r.to) },
]

export function Transfers(p: Props) { return document.body.dataset.v === 'v0' ? <Product {...p} /> : <Lab {...p} /> }

function Lab({ team: id, limit = 10, allHref = '#transfers' }: Props) {
  const all = useMemo(() => (DB() as unknown as { transfers: (o: object) => Transfer[] }).transfers({ game: 'dota2', team: id }), [id])
  const box = useRef<HTMLDivElement>(null), [n, setN] = useState(limit)
  useLayoutEffect(() => {
    const el = box.current; if (!el) return
    // колонка Tournaments от 1200 — во всю высоту окна: строк столько, сколько входит целиком; иначе — limit
    const f = () => setN(!id && matchMedia('(min-width: 1200px)').matches ? Math.max(1, Math.floor((el.clientHeight - (el.querySelector('thead')?.offsetHeight ?? 0)) / ROW)) : limit)
    f(); const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect()
  }, [id, limit])
  const rows = useMemo(() => all.slice(0, n), [all, n])
  return (
    <Widget head="line" titleSize="s" fluid className="transfers-list" title={t('common:transfers.title')} icon="wd-transfers" tone="blue">
      <div className="transfers__body" ref={box}><DataTable rows={rows} rowKey={(r) => r.id} columns={COLUMNS} pageSize={n} label={t('common:transfers.title')} empty={t('common:transfers.empty')} /></div>
      <div className="transfers__footer"><Button variant="secondary" size="s" href={allHref}>{t('common:transfers.all')}</Button></div>
    </Widget>
  )
}
