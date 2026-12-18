/** Черновик лабы (328-13, созвон 17.12 Ч2 12:00): без кнопки «Все» — три игры включены сразу, нажатие выключает игру; выключили последнюю — снова все. Остальное — GamesFilter v1. */
import { t } from '@/i18n'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { GAMES, type GameId } from '@/engine/schedule/data'
import { GAME_IDS, gameSet, toggleGame, useGames } from './games'
import './GamesFilter.css'

const name = (g: GameId) => GAMES.find((x) => x.id === g)!.name

export type GamesFilterProps = { className?: string }
export function GamesFilter({ className }: GamesFilterProps) {
  const v = useGames(), on = gameSet(v)
  return (
    <div className={'games-filter' + (className ? ' ' + className : '')} role="group" aria-label={t('common:filter.games')}>
      {GAME_IDS.map((g) => <button key={g} type="button" className={'games-filter__b games-filter__g is-' + g + (on.has(g) ? ' is-on' : '')} aria-pressed={on.has(g)} title={name(g)} aria-label={name(g)}
        onClick={() => toggleGame(v, g)}><GameIcon game={g} size={18} /></button>)}
    </div>
  )
}
