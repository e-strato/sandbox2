// Лаба «(B) Окно игрока» v10 — главная «Матчи» сразу; дальше приложение движка как есть (окно — скрипт лабы ../_pw9.js в странице)
if (!location.hash) history.replaceState(null, '', location.pathname + location.search + '#/matches')
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }), axes: () => [], set() {}, toggles: () => [], toggle() {},
  caption: () => 'Текущая главная «Матчи» (карточка LiveCard v3). Клик по нику игрока или названию команды — плавающее окно; можно открыть до трёх и сравнить, тащить за ручку.' }
import('../../../../ui/build-pages/app')
