/** v7: «нет данных» в шапке — как пауза (лаба match-pause v8): раскрыта — слово над счётом, в счёте двоеточие; сжата — значок между цифрами */
import type { CoverData } from '@/engine/match/MatchCover'
import type { IconName } from '@/atoms/Icon'
import { clock, type Feed } from './feed'
import { MatchScore } from './components/MatchScore'

export function withFeed(c: CoverData, f: Feed, /** v8: отставание — «Задержка» со своим значком */ delay = false, delayIcon: string = 'hourglass'): CoverData {
  if (f.kind === 'ok') return c
  const lost = f.kind === 'lost', lag = delay && !lost, label = lag ? 'Задержка' : 'Нет данных', icon = (lag ? delayIcon : 'wifi-off') as IconName
  return { ...c, center: { ...c.center, tone: lost ? 'bad' : 'warn', icon, top: label, bottom: 'С ' + clock(f.at) + ' · счёт — последний, что пришёл',
    mini: <MatchScore score={c.score} nodata={{ label, lost, icon }} className="match-cover-score" /> } }
}
