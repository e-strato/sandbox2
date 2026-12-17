/** Лаба role-placeholders — «Настройки примера» и подпись версии. Версия задаёт window.RP_MODE (build.mjs):
 *  page — главная «Матчи», сразу вкладка Upcoming; card — одна карточка с правилом; big — большие аватары. Тон головы — html[data-rp-tone] (gray, mute) */
const MODE = (window as unknown as { RP_MODE?: string }).RP_MODE ?? 'page'
// вкладка «Скоро» (Upcoming) — там карточки до матча с составами (дирижёр 15.12)
if (MODE === 'page' && !location.hash) history.replaceState(null, '', location.pathname + location.search + '#/matches?tab=soon')
const CAPTION: Record<string, string> = {
  page: 'Главная «Матчи», вкладка Upcoming: у игрока без фото в карточке — голова персонажа его позиции (1 Carry … 5 Hard support), без круга.',
  card: 'Одна карточка: Team Spirit — PARIVISION до матча; у кого есть фото лица — фото (Yatoro, Larl, rue, Satanic), у остальных — голова персонажа позиции.',
  base: 'Одна карточка, как v32, и ниже — места, где позиция игрока неизвестна: базовая заглушка — голова персонажа (v33 — 1, Carry; v34 — 5, в очках).',
  big: 'Пять голов крупно и их вид в карточке, 28 px.',
}
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }), axes: () => [], set() {}, toggles: () => [], toggle() {},
  caption: () => CAPTION[MODE] + ' Головы — сгенерированы по персонажам Марата (Codex C).',
}
export {}
