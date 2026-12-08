/** Лаба «Графики в библиотеках» (дирижёр 08.12: «наш график в этих библиотеках отрисовать — посмотреть, как будет выглядеть»; золото + простые).
 *  Одна страница, библиотека — ?lib=ours | visx | echarts | uplot | lwc. Данные одни на всех — data.ts. */
import { useEffect, useState, type ComponentType, type ReactNode } from 'react'
import { Widget } from '@/atoms/Widget'
import { EmptyState } from '@/atoms/EmptyState'
import { OURS } from './lib-ours'
import { VISX } from './lib-visx'
import { VISX2 } from './lib-visx2'
import { VISX3, VISX4 } from './lib-visx3'
import { ECH } from './lib-echarts'
import { UPL } from './lib-uplot'
import { LWC } from './lib-lwc'
import './lab.css'

/** Набор одной библиотеки: что умеет нарисовать. null — в библиотеке такого нет */
export type Kit = {
  name: string
  /** вес, лицензия, чем рисует */
  meta: string
  /** что делали руками поверх библиотеки */
  note: string
  Gold: ComponentType
  Spark: ComponentType | null
  Line: ComponentType | null
  Ring: ComponentType | null
  Wheel: ComponentType | null
  /** Свой виджет целиком (наш набор: компоненты продукта уже с шапкой) */
  own?: Partial<Record<'Line' | 'Wheel', true>>
}
const KITS: Record<string, Kit> = { ours: OURS, visx: VISX, visx2: VISX2, visx3: VISX3, visx4: VISX4, echarts: ECH, uplot: UPL, lwc: LWC }
const lib = new URLSearchParams(location.search).get('lib') || 'ours'

const Slot = ({ title, C, own, cls }: { title: string; C: ComponentType | null; own?: boolean; cls?: string }): ReactNode =>
  own && C ? <C /> : (
    <Widget head="line" fluid title={title} className={'cl-w ' + (cls ?? '')}>
      <div className="cl-body">{C ? <C /> : <EmptyState title="В библиотеке нет" hint="рисуем сами, как сейчас" fill />}</div>
    </Widget>
  )

/** v9 · сравнение (?lib=cmp, дирижёр 08.12: «показать одновременно оригинал и visx — переключиться и посмотреть, как отличаются»):
 *  обе страницы живут сразу (время в live идёт у обеих вместе), видна одна — «Настройки примера» → «График» шлёт её сюда сообщением, без перезагрузки */
export function Lab() {
  const [cur, setCur] = useState(new URLSearchParams(location.search).get('show') || 'ours')
  useEffect(() => { const on = (e: MessageEvent) => { if (e.data?.cmpShow) setCur(e.data.cmpShow) }; addEventListener('message', on); return () => removeEventListener('message', on) }, [])
  if (lib !== 'cmp') return <Page k={KITS[lib] ?? OURS} />
  return <>{(['ours', 'visx3'] as const).map((id) => <div key={id} hidden={cur !== id}><Page k={KITS[id]} /></div>)}</>
}

function Page({ k }: { k: Kit }) {
  return (
    <main className="cl-page">
      <header className="cl-head">
        <h1>{k.name}</h1>
        <p className="cl-meta">{k.meta}</p>
        <p className="cl-note">{k.note}</p>
      </header>
      <Slot title="Перевес по золоту · карта 3 (данные OpenDota, поминутно)" C={k.Gold} cls="cl-w--gold" />
      <div className="cl-row">
        <Slot title="Мини-график · карточка матча" C={k.Spark} cls="cl-w--spark" />
        <Slot title="Кольцо винрейта" C={k.Ring} cls="cl-w--ring" />
      </div>
      <div className="cl-row">
        <Slot title="Баллы по матчам" C={k.Line} own={k.own?.Line} cls="cl-w--line" />
        <Slot title="Герои" C={k.Wheel} own={k.own?.Wheel} cls="cl-w--wheel" />
      </div>
    </main>
  )
}
