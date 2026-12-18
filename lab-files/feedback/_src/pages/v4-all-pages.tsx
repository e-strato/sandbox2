/** v4: всё приложение из ui/build-pages (все страницы и переходы настоящие), поверх — кнопка отзыва отдельным корнем: при переходах не пропадает */
import '../../../../../ui/build-pages/app'
import { createRoot } from 'react-dom/client'
import '../lab.css'
import { FeedbackFab } from '../Feedback'
import { SERVER, SHOW } from '../store'

const q = new URLSearchParams(location.search)
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [
    { key: 'server', name: 'Отправка', value: SERVER, options: [{ v: 'ok', label: 'Проходит' }, { v: 'error', label: 'Ошибка' }, { v: 'slow', label: 'Долго' }] },
    { key: 'show', name: 'Что сохраняется', value: SHOW ? '1' : '0', options: [{ v: '0', label: 'Скрыть' }, { v: '1', label: 'Показать' }] }],
  set(k: string, x: string) { q.set(k, x); location.search = '?' + q }, toggles: () => [], toggle() {}, caption: () => '' }
addEventListener('click', (e) => { if ((e.target as Element).closest('.fb-hint')) document.body.classList.add('fb-seen') })
createRoot(document.getElementById('fb')!).render(<FeedbackFab />)
