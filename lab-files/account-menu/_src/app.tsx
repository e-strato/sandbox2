/** Лаба account-menu (v1, v2 — <body data-v>) — расписание движка (Schedule v9) с правками меню шапки и футера (копии в _src/over/) и юридическая страница.
 *  Оси «Настроек примера»: Кто — вошёл / гость; Страница — расписание / соглашение / конфиденциальность. Выйти / войти в меню — тоже переключают «Кто». */
import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import '@/tokens/tokens.css'
import { SchedulePageV9 } from '@/engine/pages/Schedule/v9/SchedulePage'
import { entityHref as uiHref } from '../../../../ui/build-pages/entity-href'
import { configureSiteNav, configureSiteMatchHref } from '@/engine/common/SiteHeader'
import type { EntityHref } from '@/atoms/EntityTag'
import { Legal } from '~lab/Legal'

// адреса песочницы — из ui/build-pages, но страницы лежат в ../ui-pages/
const UP = (h?: string) => h && '../ui-pages/' + h
const entityHref: EntityHref = (k, id) => UP(uiHref(k, id))
const SITE: Record<string, string> = { home: 'schedule-engine.html', matches: 'schedule-engine.html', tournaments: 'tournaments-engine.html', profile: 'profile-engine.html', teams: 'teams-list-engine.html', players: 'players-list-engine.html', heroes: 'heroes-list-engine.html' }
configureSiteNav({ href: (to) => UP(SITE[to]), unread: 2 })
const MST = { done: 'post', live: 'live', soon: 'pre0' } as const
configureSiteMatchHref((m) => `../ui-pages/match-engine.html?state=${MST[m.state]}`)

type V = 'in' | 'guest'
const q = new URLSearchParams(location.search)
const VN = +(document.body.dataset.v ?? 'v1').slice(1)   // номер версии числом
const st = { viewer: (q.get('viewer') as V) || 'in', page: q.get('page') || 'schedule', av: q.get('av') || (VN >= 14 ? 'pixelbot' : 'heroes'), lf: q.get('lf') || 'both', sep: q.get('sep') || 'gap' }
if (VN === 15) document.body.dataset.sep = st.sep   // v15: вид разделения меню — стили в lab.css
const V3 = VN >= 3
const V8 = VN === 8
const go = () => { const u = new URLSearchParams(); if (st.viewer !== 'in') u.set('viewer', st.viewer); if (st.page !== 'schedule') u.set('page', st.page); if (st.av !== (VN >= 14 ? 'pixelbot' : 'heroes')) u.set('av', st.av); if (st.lf !== 'both') u.set('lf', st.lf); if (st.sep !== 'gap') u.set('sep', st.sep); history.replaceState(null, '', '?' + u) }

function App() {
  const [viewer, setViewer] = useState<V>(st.viewer)
  useEffect(() => { const f = (e: Event) => { st.viewer = (e as CustomEvent<V>).detail; go(); setViewer(st.viewer) }; addEventListener('lab-viewer', f); return () => removeEventListener('lab-viewer', f) }, [])
  return st.page === 'schedule'
    ? <SchedulePageV9 key={viewer} viewer={viewer} entityHref={entityHref} matchHref={(m) => `../ui-pages/match-engine.html?state=${m.state === 'live' ? 'live' : m.score ? 'post' : 'pre0'}`} />
    : <Legal doc={st.page} viewer={viewer} />
}

const AXES = [
  { key: 'viewer', name: 'Кто', options: [['in', 'Вошёл'], ['guest', 'Гость']] },
  { key: 'page', name: 'Страница', options: [['schedule', 'Расписание'], ['terms', 'Соглашение'], ['privacy', 'Конфиденциальность']] },
] as const
const LF = { key: 'lf', name: 'Язык', options: [['both', 'Флаг + RU'], ['flag', 'Только флаг']] } as const
const SEP = { key: 'sep', name: 'Разделение', options: [['gap', 'Без черт, промежутки'], ['lines', 'Черта между группами'], ['plates', 'Группы плашками'], ['all', 'Черта везде']] } as const
const AV = { key: 'av', name: 'Аватары', options: [['heroes', 'Герои Доты'], ['lorelei', 'Lorelei · CC0'], ['notionists', 'Notionists · CC0'], ['thumbs', 'Thumbs · CC0'], ['pixelbot', 'Pixelbot · CC0']] } as const
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [...AXES, ...(V3 ? [AV] : []), ...(V8 ? [LF] : []), ...(VN === 15 ? [SEP] : [])].map((a) => ({ key: a.key, name: a.name, value: st[a.key], options: a.options.map(([v, label]) => ({ v, label })) })),
  set(k: 'viewer' | 'page' | 'av' | 'lf' | 'sep', x: string) { (st as Record<string, string>)[k] = x; go(); location.reload() }, toggles: () => [], toggle() {}, caption: () => '' }

createRoot(document.getElementById('root')!).render(<App />)
