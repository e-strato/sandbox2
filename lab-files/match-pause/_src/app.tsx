/** Лаба match-pause: страница матча продукта на снимке GoatScout. Состояние — «Настройки примера» (window.LAB): снимок ?gs= */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { entityHref as uiHref } from '../../../../ui/build-pages/entity-href'
import { MatchPage } from '@/engine/pages/Match'
import type { EntityHref } from '@/atoms/EntityTag'
import './lab.css'

const q = new URLSearchParams(location.search)
if (!q.get('gs')) { q.set('gs', 'paused'); history.replaceState(null, '', '?' + q) }
const gs = q.get('gs')!
const entityHref: EntityHref = (k, id) => { const h = uiHref(k, id); return h && '../ui-pages/' + h }

;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [{ key: 'gs', name: 'Матч', value: gs, options: [{ v: 'paused', label: 'Пауза' }, { v: 'stale', label: 'Пауза, данные устарели' }, { v: 'offline', label: 'Пауза, нет связи' }, { v: 'recovered', label: 'Игра продолжилась' }] }],
  set(_: string, x: string) { location.search = '?gs=' + x }, toggles: () => [], toggle() {}, caption: () => '' }

createRoot(document.getElementById('root')!).render(<MatchPage seriesId="mock:series:dota2:1" matchesHref="../ui-pages/app.html#/matches" entityHref={entityHref} />)
