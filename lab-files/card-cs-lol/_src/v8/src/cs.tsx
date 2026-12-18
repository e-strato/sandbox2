/** v8 — карточка CS2 (ТЗ cs2-card.md 18.12), переделана после отзыва Никиты */
import { GROUPS } from './cs-data'
import { show } from './show'
/** v10–v13 (?only=veto) — только вето: сравнить четыре вида */
const VETO = GROUPS.flatMap((g) => g.cards).filter((c) => (c.s as unknown as { cs8?: { stage: string } } | undefined)?.cs8?.stage === 'veto')
const Q = new URLSearchParams(location.search)
// v14: случай «банов больше, чем в наборе CS2» — своя девятка карт турнира, восемь банов
if (Q.get('look') === 'final') { const g = GROUPS.find((x) => x.h === 'Вето')!, i = g.cards.findIndex((c) => c.t.startsWith('Bo1 закончено')), c = g.cards[i], s = c.s as unknown as { cs8: { veto: { pool: string[]; steps: { n: number | null; team: 0 | 1 | null; act: string; name: string; map?: number }[]; next: null } } }
  const ban = ['Inferno', 'Anubis', 'Ancient', 'Dust II', 'Mirage', 'Cache', 'Overpass', 'Train']
  g.cards.splice(i + 1, 0, { ...c, t: 'Особый случай: у турнира свой набор из девяти карт — восемь банов', s: { ...s, cs8: { ...s.cs8, veto: { pool: [...ban, 'Nuke'], next: null, steps: [...ban.map((name, k) => ({ n: k + 1, team: (k % 2) as 0 | 1, act: 'ban', name })), { n: 9, team: null, act: 'left', name: 'Nuke', map: 1 }] } } } as unknown as typeof c.s }) }
show(new URLSearchParams(location.search).get('only') === 'veto' ? [{ h: 'Вето', cards: VETO }] : GROUPS, 'mock:series:cs2:1')
