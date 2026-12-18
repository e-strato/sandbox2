/** Лаба feedback: страница матча продукта, подменены копии двух файлов (_src/over): страница — место формы, меню профиля — общий отзыв */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { entityHref as uiHref } from '../../../../ui/build-pages/entity-href'
import { MatchPage } from '@/engine/pages/Match'
import type { EntityHref } from '@/atoms/EntityTag'
import './lab.css'
import { SERVER, SHOW, V } from './store'
import { FeedbackFlags, FeedbackFloat } from './Feedback'

const q = new URLSearchParams(location.search), gs = q.get('gs') ?? 'event_feed', game = q.get('m') ?? 'dota2:1'
const entityHref: EntityHref = (k, id) => { const h = uiHref(k, id); return h && '../ui-pages/' + h }
const yes = (v: boolean) => (v ? '1' : '0')
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [
    { key: 'server', name: 'Отправка', value: SERVER, options: [{ v: 'ok', label: 'Проходит' }, { v: 'error', label: 'Ошибка' }, { v: 'slow', label: 'Долго' }] },
    { key: 'show', name: 'Что сохраняется', value: yes(SHOW), options: [{ v: '0', label: 'Скрыть' }, { v: '1', label: 'Показать' }] },
    { key: 'm', name: 'Матч', value: game, options: [{ v: 'dota2:1', label: 'Dota 2' }, { v: 'cs2:1', label: 'CS2' }] }],
  set(k: string, x: string) { q.set(k, x); location.search = '?' + q }, toggles: () => [], toggle() {}, caption: () => '' }
addEventListener('click', (e) => { if ((e.target as Element).closest('.fb-hint')) document.body.classList.add('fb-seen') })
if (!q.get('gs')) { q.set('gs', gs); history.replaceState(null, '', '?' + q) }
createRoot(document.getElementById('root')!).render(<>
  <MatchPage seriesId={'mock:series:' + game} matchesHref="../ui-pages/app.html#/matches" entityHref={entityHref} />
  {V === 'v2' && <FeedbackFloat />}{V === 'v3' && <FeedbackFlags />}
</>)
