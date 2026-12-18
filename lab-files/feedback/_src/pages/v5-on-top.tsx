/** v5 = v4 + форма над шапкой и выбор страницы в настройках. Всё приложение из ui/build-pages (все страницы и переходы настоящие), поверх — кнопка отзыва отдельным корнем: при переходах не пропадает */
import '../../../../../ui/build-pages/app'
import { createRoot } from 'react-dom/client'
import '../lab.css'
import { FeedbackFab } from '../Feedback'
import { SERVER, SHOW } from '../store'

const PAGES = [{ v: '#/matches', label: 'Матчи' }, { v: '#/match/mock%3Aseries%3Adota2%3A1', label: 'Матч Dota 2' }, { v: '#/match/mock%3Aseries%3Acs2%3A1', label: 'Матч CS2' },
  { v: '#/tournaments', label: 'Календарь' }, { v: '#/tournament?tour=ti-2026', label: 'Турнир' }, { v: '#/players', label: 'Игроки' }]
const q = new URLSearchParams(location.search)
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [
    { key: 'page', name: 'Страница', value: PAGES.find((x) => x.v !== '#/matches' && location.hash.startsWith(x.v))?.v ?? '#/matches', options: PAGES },
    { key: 'server', name: 'Отправка', value: SERVER, options: [{ v: 'ok', label: 'Проходит' }, { v: 'error', label: 'Ошибка' }, { v: 'slow', label: 'Долго' }] },
    { key: 'show', name: 'Что сохраняется', value: SHOW ? '1' : '0', options: [{ v: '0', label: 'Скрыть' }, { v: '1', label: 'Показать' }] }],
  set(k: string, x: string) { if (k === 'page') { location.hash = x; return } q.set(k, x); location.search = '?' + q }, toggles: () => [], toggle() {}, caption: () => '' }
addEventListener('click', (e) => { if ((e.target as Element).closest('.fb-hint')) document.body.classList.add('fb-seen') })
createRoot(document.getElementById('fb')!).render(<FeedbackFab />)
