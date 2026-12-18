/** Лаба banner-games: всё приложение из ui/build-pages, на «Матчах» — новый баннер (_src/Banner). Сколько матчей CS2 и LoL — «Настройки примера» */
import '../../../../ui/build-pages/app'
import { EXAMPLES } from './examples'
const q = new URLSearchParams(location.search)
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [{ key: 'ex', name: 'Выдуманные матчи CS2 и LoL', value: EXAMPLES ? '1' : '0', options: [{ v: '1', label: 'Показать' }, { v: '0', label: 'Убрать' }] }],
  set(k: string, x: string) { q.set(k, x); location.search = '?' + q }, toggles: () => [], toggle() {}, caption: () => '' }
