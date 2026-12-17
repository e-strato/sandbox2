/** Лаба role-placeholders v35 (дирижёр 17.12): все текущие компоненты ui/, где стоит аватар игрока, — по одной истории из Storybook.
 *  Атом Avatar v3: у игрока без фото — голова персонажа позиции (без позиции — 5), серой подложки нет. «Все игроки без фото» в настройках примера —
 *  у игроков базы убирается фото, чтобы увидеть заглушку в каждом месте. Ниже — места, где фото рисуют мимо атома: туда голова не придёт. */
import { createRoot } from 'react-dom/client'
import type { ComponentType } from 'react'
import { composeStories } from '@storybook/react'
import '@/tokens/tokens.css'
import './solo.css'
import * as PlayerPhoto from '@/atoms/PlayerPhoto/v2/PlayerPhoto.stories'
import * as EntityTag from '@/atoms/EntityTag/v3/EntityTag.stories'
import * as Cell from '@/common/Table/Cell/v4/Cell.stories'
import * as ListPage from '@/engine/common/ListPage/v1/ListPage.stories'
import * as Transfers from '@/engine/common/Transfers/v3/Transfers.stories'
import * as EventLog from '@/engine/match/EventLog/v4/EventLog.stories'
import * as MapTeams5 from '@/engine/match/MapTeams/v5/MapTeams.stories'
import * as Predictions from '@/engine/match/Predictions/v10/EnginePredictions.stories'
import * as SeriesStats from '@/engine/match/SeriesStats/v2/SeriesStats.stories'
import * as TeamsList from '@/engine/pages/TeamsList/v2/TeamsListPage.stories'
import * as PlayerRoster from '@/engine/player/PlayerRoster/v1/PlayerRoster.stories'
import * as LiveCard from '@/engine/schedule/LiveCard/v4/LiveCard.stories'
import * as TeamRoster from '@/engine/team/TeamRoster/v1/TeamRoster.stories'
import * as TeamTiles from '@/engine/team/TeamTiles/v1/TeamTiles.stories'
import * as Roster from '@/engine/tournament/Roster/v5/Roster.stories'
import * as MapTeams6 from '@/match/MapTeams/v6/MapTeams.stories'
import * as Lineups from '@/match/Stats/Lineups/v2/Lineups.stories'
import * as Participants from '@/recipes/Participants/v13/Participants.stories'
import * as RosterRow from '@/recipes/RosterRow/v6/RosterRow.stories'
import * as Razbor from '@/engine/match/Razbor/v1/Razbor.stories'
import * as PlayerHeader from '@/engine/player/PlayerHeader/v1/PlayerHeader.stories'
import * as PlayerCover from '@/engine/player/PlayerCover/v1/PlayerCover.stories'
import * as Mvp3 from '@/match/Mvp/v3/Mvp.stories'

type Mod = Parameters<typeof composeStories>[0]
/** v36: свои заглушки переведены на атом — нижний раздел показывает их уже с головой */
const V36 = (window as unknown as { RP_V36?: boolean }).RP_V36
/** [название, модуль историй, какая история] — история с игроками (до матча — составы без героев) */
const VIA: [string, Mod, string][] = [
  ['Тег игрока · EntityTag v3', EntityTag, 'ВсеВиды'], ['Фото игрока · PlayerPhoto v2', PlayerPhoto, 'СПозицией'],
  ['Карточка матча · LiveCard v4', LiveCard, 'ПоРасписанию'], ['Команды карты · MapTeams v6', MapTeams6, 'ДоМатча'], ['Команды карты (движок) · MapTeams v5', MapTeams5, 'ДоМатча'],
  ['Составы · Lineups v2', Lineups, 'ДоМатча'], ['О серии · SeriesStats v2', SeriesStats, 'ДоМатча'], ['Лог событий · EventLog v4', EventLog, 'Live'],
  ['Прогнозы · v10', Predictions, 'Live'], ['Участники турнира · Roster v5', Roster, 'TI'], ['Участники турнира, карточками · Participants v13 (внутри Roster v5)', Participants, 'TI'],
  ['Строка состава · RosterRow v6', RosterRow, 'Состав'], ['Состав команды · TeamRoster v1', TeamRoster, 'Spirit'], ['Плитки команды · TeamTiles v1', TeamTiles, 'Spirit'],
  ['Состав игрока · PlayerRoster v1', PlayerRoster, 'Pro'], ['Трансферы · Transfers v3', Transfers, 'Все'], ['Ячейка таблицы · Cell v4', Cell, 'Слоты'],
  ['Список · ListPage v1', ListPage, 'Колонка'], ['Страница «Команды» v2', TeamsList, 'Команды'],
]
const PAST: [string, Mod, string][] = V36 ? [
  ['Состав команды, карточки · TeamRoster v1 — без фото была буква', TeamRoster, 'Spirit'], ['Страница «Команды» v2 — нет игрока был «?»', TeamsList, 'Команды'],
  ['Состав игрока · PlayerRoster v1 — без id была буква', PlayerRoster, 'Pub'],
  ['Разбор · Razbor v1 — без фото был серый круг', Razbor, 'Игрок'], ['MVP матча · Mvp v3 — без фото было пусто', Mvp3, 'Матч'],
  ['Обложка игрока · PlayerCover v1 — фото из обложки (не меняем)', PlayerCover, 'A'],
] : [
  ['Шапка игрока · PlayerHeader v1 — без фото буква', PlayerHeader, 'Pro'], ['Обложка игрока · PlayerCover v1', PlayerCover, 'A'],
  ['Разбор · Razbor v1 — без фото серый квадрат', Razbor, 'Игрок'], ['MVP матча · Mvp v3 — без фото пусто', Mvp3, 'Матч'],
]

function Block({ name, mod, story }: { name: string; mod: Mod; story: string }) {
  const S = (composeStories(mod) as Record<string, ComponentType>)[story]
  return <section className="rp-all__it"><h3 className="rp-all__h">{name}</h3><div className="rp-all__box">{S ? <S /> : 'нет истории ' + story}</div></section>
}

function All() {
  return <div className="rp-all">
    <h2 className="rp-all__t">{V36 ? 'Фото игрока — в круге, без фото — голова позиции без круга' : 'Через атом Avatar v3 — голова персонажа вместо фото'}</h2>
    {VIA.filter(([, m]) => !V36 || ![TeamRoster, TeamsList, PlayerRoster].includes(m)).map(([n, m, s]) => <Block key={n} name={n} mod={m} story={s} />)}
    <h2 className="rp-all__t">{V36 ? 'Были свои заглушки — теперь атом Avatar' : 'Фото мимо атома — голова сюда не придёт'}</h2>
    {PAST.map(([n, m, s]) => <Block key={n} name={n} mod={m} story={s} />)}
  </div>
}

export function mount() { createRoot(document.getElementById('root')!).render(<div className="rp-solo"><All /></div>) }
