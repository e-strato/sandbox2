/** Главная «Матчи» из ui/ целиком; подменена только карточка матча (build.mjs: alias LiveCard → _src/LiveCard.tsx) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { SchedulePageV11Site } from '@/engine/pages/Schedule'
import { States } from './states'
import { PHASE_STATE } from '../../../../ui/build-pages/app-href'
// v5–v7: главная или все состояния — в «Настройках примера» (window.LAB)
const own = ['v5', 'v6', 'v7'].includes(document.body.dataset.v!), root = createRoot(document.getElementById('root')!)
let show = own ? new URLSearchParams(location.search).get('show') ?? 'home' : ['v3', 'v4'].includes(document.body.dataset.v!) ? 'all' : 'home'
const NAMES = { home: 'Главная', all: 'Все состояния' } as Record<string, string>
if (own) Object.assign(window, { LAB: {
  axes: () => [{ key: 'show', name: 'Показать', value: show, options: Object.entries(NAMES).map(([v, label]) => ({ v, label })) }],
  set: (_: string, v: string) => { show = v; draw(); scrollTo(0, 0) },
  toggles: () => [], toggle() {}, flows: () => [], cur: () => null, go() {}, caption: () => NAMES[show],
} })
const draw = () => root.render(show === 'all' ? <States /> : <SchedulePageV11Site seriesHref={(id, map, s) => '../ui-pages/match-engine.html?' + new URLSearchParams({ state: PHASE_STATE[s?.phase.kind ?? ''] ?? 'pre0', series: id, ...(map ? { map } : {}) })} />)
draw()
