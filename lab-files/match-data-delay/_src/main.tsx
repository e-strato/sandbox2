/** Лаба match-data-delay: вариант — <body data-v>, связь и момент карты — «Настройки примера» (window.LAB) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage } from './MatchPage'
import type { DelayIcon, LabSet, Link, Moment } from './feed'

const q = new URLSearchParams(location.search)
const set: LabSet = { v: document.body.dataset.v as LabSet['v'], moment: (q.get('moment') as Moment) ?? 'late', link: (q.get('link') as Link) ?? 'lag', icon: (q.get('icon') as DelayIcon) ?? 'signal-low' }
const v9 = set.v === 'v9'
const AX = [
  { key: 'link', name: 'Данные', options: [['ok', 'Вовремя'], ['lag', 'Отстают'], ['lost', 'Нет данных'], ['back', 'Вернутся через 5 с'], ...(v9 ? [['pause', 'Пауза карты'] as const] : [])] },
  ...(v9 ? [{ key: 'icon', name: 'Значок задержки', options: [['signal-low', 'Палочки сигнала'], ['wifi-weak', 'Слабая связь'], ['sync', 'Обновление'], ['hourglass', 'Песочные часы']] } as const] : []),
  { key: 'moment', name: 'Время карты', options: [['pre', '−1:12'], ['early', '7:30'], ['late', '33:30']] },
] as const
const root = createRoot(document.getElementById('root')!)
const draw = () => root.render(<MatchPage lab={{ ...set }} seriesId="od-1132388" state="live" matchesHref="../ui-pages/schedule-engine.html" viewer="in" />)
Object.assign(window, { LAB: {
  axes: () => AX.map((a) => ({ key: a.key, name: a.name, value: set[a.key], options: [...a.options].map(([v, label]) => ({ v, label })) })),
  set: (k: 'link' | 'moment' | 'icon', v: never) => { Object.assign(set, { [k]: v }); draw() },
  toggles: () => [], toggle() {}, flows: () => [], cur: () => null, go() {}, caption: () => AX.map((a) => [...a.options].find(([v]) => v === set[a.key])?.[1]).join(' · '),
} })
draw()
