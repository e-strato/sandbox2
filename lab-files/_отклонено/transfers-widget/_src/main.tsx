/** Лаба transfers-widget: настоящие страницы Tournaments и Team, виджет «Трансферы» в них подменён сборкой (build.mjs, alias). Страница — «Настройки примера» (window.LAB) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import type { EntityHref } from '@/atoms/EntityTag'
import { hasTeam } from '@/engine/team/data'
import { tourPage } from '@/tournament/pages'

const UI = '../ui-pages/'
const tourHref = (id: string) => (tourPage(id) ? `${UI}tournament-engine.html?tour=${encodeURIComponent(id)}` : undefined)
const entityHref: EntityHref = (kind, id) => (kind === 'team' && hasTeam(String(id)) ? `${UI}team-engine.html?team=${id}` : kind === 'tour' ? tourHref(String(id)) : undefined)

const page = new URLSearchParams(location.search).get('page') === 'team' ? 'team' : 'tours'
Object.assign(window, { LAB: {
  axes: () => [{ key: 'page', name: 'Страница', value: page, options: [{ v: 'tours', label: 'Турниры' }, { v: 'team', label: 'Команда' }] }],
  // у страниц разные стили — переключаем перезагрузкой
  set: (_: string, v: string) => { const u = new URL(location.href); u.searchParams.set('page', v); location.replace(u) },
  toggles: () => [], toggle() {}, flows: () => [], cur: () => null, go() {}, caption: () => (page === 'team' ? 'Команда' : 'Турниры'),
} })
const root = createRoot(document.getElementById('root')!)
if (page === 'team') import('@/engine/pages/Team').then(({ TeamPage }) => root.render(<TeamPage id="team-spirit" entityHref={entityHref} />))
else import('@/engine/pages/Tournaments').then(({ ToursPage }) => root.render(<ToursPage entityHref={entityHref} tourHref={(t) => tourHref(t.id)} seriesHref={(id) => `${UI}match-engine.html?series=${encodeURIComponent(id)}`} />))
