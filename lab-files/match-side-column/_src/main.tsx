/** Лаба match-side-column: фаза серии и «пришёл новый факт» — «Настройки примера» (window.LAB) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage, OVERVIEW } from './MatchPage'

const PHASES = [['pre0', 'До старта'], ['live', 'Идёт'], ['post', 'Завершена']] as const
const ID: Record<string, string> = { pre0: 'od-1132426', live: 'od-1132388', post: 'od-1132374' }
const q = new URLSearchParams(location.search), S: Record<string, string> = { phase: q.get('phase') ?? 'live', fact: q.get('fact') ?? 'no' }
const root = createRoot(document.getElementById('root')!)
const draw = () => { Object.assign(window, { scNew: S.fact === 'new' }); root.render(<MatchPage key={S.phase + S.fact} seriesId={ID[S.phase]} state={S.phase} mapId={S.phase === 'live' ? OVERVIEW : undefined} matchesHref="../ui-pages/schedule-engine.html" viewer="in" />) }
Object.assign(window, { LAB: {
  axes: () => [{ key: 'phase', name: 'Фаза серии', value: S.phase, options: PHASES.map(([v, label]) => ({ v, label })) },
    ...(S.phase === 'live' ? [{ key: 'fact', name: 'Новый факт', value: S.fact, options: [{ v: 'no', label: 'Нет' }, { v: 'new', label: 'Пришёл' }] }] : [])],
  set: (k: string, v: string) => { S[k] = v; scrollTo(0, 0); draw() },
  toggles: () => [], toggle() {}, flows: () => [], cur: () => null, go() {}, caption: () => PHASES.find(([v]) => v === S.phase)?.[1] ?? '',
} })
draw()
