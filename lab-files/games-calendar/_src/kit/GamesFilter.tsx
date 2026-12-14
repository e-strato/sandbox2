/** Лаба games-calendar: мультивыбор дисциплин (GS-016, GS-080). Два вида одного контрола — по оси «Где выбор игр»:
 *  GamesChips — первым в фильтре страницы: «Все» + значки игр, нажатие включает и выключает игру, можно несколько; значок выбранной — цветом игры (как полосы календаря);
 *  GamesMenu — в шапке сайта вместо «Dota 2 ⌄»: кнопка со значками выбранных → меню «Все игры» и строки игр с галочкой (атом MenuList). */
import { GameIcon } from '@/engine/schedule/GameIcon'
import { GAMES, type GameId } from '@/engine/schedule/data'
import { Icon } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import { MenuGroup, MenuRow } from '@/atoms/MenuList'
import { GAME_IDS, gameSet, setGames, toggleGame, useGames } from './games'
import './GamesFilter.css'

const name = (g: GameId) => GAMES.find((x) => x.id === g)!.name

export function GamesChips() {
  const v = useGames(), on = gameSet(v), all = !v.length
  return (
    <div className="games-chips" role="group" aria-label="Игры">
      <button type="button" className={'games-chips__b' + (all ? ' is-on' : '')} aria-pressed={all} onClick={() => setGames([])}>Все</button>
      {GAME_IDS.map((g) => <button key={g} type="button" className={'games-chips__b games-chips__g is-' + g + (!all && on.has(g) ? ' is-on' : '')} aria-pressed={!all && on.has(g)} title={name(g)} aria-label={name(g)}
        onClick={() => toggleGame(v, g)}><GameIcon game={g} size={18} /></button>)}
    </div>
  )
}

export function GamesMenu() {
  const v = useGames(), on = gameSet(v), all = !v.length
  return (
    <Popover label="Игры" align="end" className="site-header-pop games-menu" trigger={
      <button type="button" className="site-header-game games-menu__t" aria-label={'Игры: ' + (all ? 'все' : v.map(name).join(', '))}>
        <Icon name="gamepad" size={16} />{all ? 'Все игры' : <span className="games-menu__ic">{v.map((g) => <GameIcon key={g} game={g} size={16} className={'is-' + g} />)}</span>}<Icon name="chevron-down" size={14} />
      </button>}>
      <MenuGroup><MenuRow label="Все игры" end="check" checked={all} onClick={() => setGames([])} /></MenuGroup>
      <MenuGroup>{GAME_IDS.map((g) => <MenuRow key={g} label={name(g)} start={<GameIcon game={g} size={16} className={'games-menu__g is-' + g} />} end="check" checked={!all && on.has(g)} onClick={() => toggleGame(v, g)} />)}</MenuGroup>
    </Popover>
  )
}
