/** ЧЕРНОВИК для ui/ — `ui/src/engine/common/GamesFilter/v1` (лаба games-calendar v10; созвон 11.12, GS-016, GS-080, GS-019; дирижёр 15.12).
 *  Мультивыбор дисциплин — один контрол в одном месте на всех страницах (первым в фильтре «Матчей» и «Турниров»): «Все» + значки Dota 2, CS2, LoL;
 *  нажатие включает и выключает игру, можно несколько; значок выбранной — цветом игры (токены --c-game-*, как полосы календаря). Выбор общий — `useGames()` (./games.ts).
 *  Вид — как сегмент sm (ряд 30, пункт 24), но выбранных может быть несколько. Тексты: «Все» — common:all; подпись группы — common:filter.games (⚠️ новый ключ). */
import { t } from '@/i18n'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { GAMES, type GameId } from '@/engine/schedule/data'
import { GAME_IDS, gameSet, setGames, toggleGame, useGames } from './games'
import './GamesFilter.css'

const name = (g: GameId) => GAMES.find((x) => x.id === g)!.name

export type GamesFilterProps = { className?: string }
export function GamesFilter({ className }: GamesFilterProps) {
  const v = useGames(), on = gameSet(v), all = !v.length
  return (
    <div className={'games-filter' + (className ? ' ' + className : '')} role="group" aria-label="Игры">
      <button type="button" className={'games-filter__b' + (all ? ' is-on' : '')} aria-pressed={all} onClick={() => setGames([])}>{t('common:all')}</button>
      {GAME_IDS.map((g) => <button key={g} type="button" className={'games-filter__b games-filter__g is-' + g + (!all && on.has(g) ? ' is-on' : '')} aria-pressed={!all && on.has(g)} title={name(g)} aria-label={name(g)}
        onClick={() => toggleGame(v, g)}><GameIcon game={g} size={18} /></button>)}
    </div>
  )
}
