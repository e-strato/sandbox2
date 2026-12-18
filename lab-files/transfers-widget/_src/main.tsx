/** Лаба transfers-widget: настоящие страницы Tournaments и Team, виджет «Трансферы» в них подменён сборкой (build.mjs, alias). Страница — «Настройки примера» (window.LAB) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import type { EntityHref } from '@/atoms/EntityTag'
import { hasTeam } from '@/engine/team/data'
import { tourPage } from '@/tournament/pages'

const UI = '../ui-pages/'
const tourHref = (id: string) => (tourPage(id) ? `${UI}tournament-engine.html?tour=${encodeURIComponent(id)}` : undefined)
const entityHref: EntityHref = (kind, id) => (kind === 'team' && hasTeam(String(id)) ? `${UI}team-engine.html?team=${id}` : kind === 'tour' ? tourHref(String(id)) : undefined)

let page = new URLSearchParams(location.search).get('page') === 'team' ? 'team' : 'tours'
const root = createRoot(document.getElementById('root')!)
/** Страница — без перезагрузки: кнопки Лаборатории держат window.LAB этого окна */
async function draw() {
  const want = page
  if (want === 'team') { const { TeamPage } = await import('@/engine/pages/Team'); if (page === want) root.render(<TeamPage key="team" id="team-spirit" entityHref={entityHref} />) }
  else { const { ToursPage } = await import('@/engine/pages/Tournaments'); if (page === want) root.render(<ToursPage key="tours" entityHref={entityHref} tourHref={(t) => tourHref(t.id)} seriesHref={(id) => `${UI}match-engine.html?series=${encodeURIComponent(id)}`} />) }
}
Object.assign(window, { LAB: {
  axes: () => [{ key: 'page', name: 'Страница', value: page, options: [{ v: 'tours', label: 'Турниры' }, { v: 'team', label: 'Команда' }] }],
  set: (_: string, v: string) => { page = v; scrollTo(0, 0); void draw() },
  toggles: () => [], toggle() {}, flows: () => [], cur: () => null, go() {}, caption: () => (page === 'team' ? 'Команда' : 'Турниры'),
} })
void draw()
// вторая страница — заранее, после первой: иначе первое переключение ждёт загрузку около 5 с
setTimeout(() => void (page === 'team' ? import('@/engine/pages/Tournaments') : import('@/engine/pages/Team')), 800)
