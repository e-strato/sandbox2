/** Лаба banner-marat: всё приложение из ui/build-pages; афиши и козёл — по коду Марата. Кадр игроков — «Настройки примера» */
import '../../../../ui/build-pages/app'
import { LINEUP } from './spec'
const q = new URLSearchParams(location.search)
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [{ key: 'ab', name: 'Кадр игроков', value: LINEUP, options: [{ v: 'a', label: 'A' }, { v: 'b', label: 'B' }] }],
  set(k: string, x: string) { q.set(k, x); location.search = '?' + q }, toggles: () => [], toggle() {}, caption: () => '' }
