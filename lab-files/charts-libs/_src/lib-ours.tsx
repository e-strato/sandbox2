/** Как сейчас: компоненты продукта из ui/src как есть (рисованный руками SVG) */
import { MapGraph } from '@/engine/match/MapGraph'
import { ProfileGraph } from '@/engine/profile/ProfileGraph'
import { PlayerHeroes } from '@/engine/player/PlayerHeroes'
import '@/engine/player/PlayerHeroes/index.css'
import { Ring } from '@/engine/team/common/Ring'
import { profile } from '@/engine/profile/data'
import { player } from '@/engine/player/data'
import { SPARK, WINRATE, LIVE } from './data'
import type { Kit } from './Lab'

/** Копия Spark из MatchCard v2 (там не выставлен наружу) */
function Spark() {
  const g = SPARK, W = 96, H = 60, mx = Math.max(1000, ...g.map(Math.abs)), x = (j: number) => ((j / Math.max(1, g.length - 1)) * W).toFixed(1), y = (v: number) => (H / 2 - (v / mx) * (H / 2 - 2)).toFixed(1)
  return (
    <div className="cl-spark cl-spark--ours">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
        <line x1="0" x2={W} y1={H / 2} y2={H / 2} /><path d={g.map((v, j) => `${j ? 'L' : 'M'}${x(j)} ${y(v)}`).join('')} /><circle cx={x(g.length - 1)} cy={y(g[g.length - 1])} r="2.5" />
      </svg>
    </div>
  )
}

export const OURS: Kit = {
  name: 'Сейчас — свой SVG',
  meta: 'Без библиотеки · 0 KB сверху · рисуем руками в SVG + CSS-токены',
  note: 'Компоненты продукта как есть: MapGraph v1 (294 строки + 4 файла), Spark из карточки матча, ProfileGraph, Ring, PlayerHeroes.',
  Gold: () => <div className="cl-gold"><MapGraph state={LIVE ? 'live' : 'post'} glide /></div>,
  Spark,
  Line: () => <ProfileGraph p={profile('month')} />,
  Ring: () => <div className="cl-ring"><Ring v={WINRATE} size={96} /></div>,
  Wheel: () => <PlayerHeroes p={player('pro')} />,
  own: { Line: true, Wheel: true },
}
