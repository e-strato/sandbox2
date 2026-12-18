/** Козёл Марата в правой части карточки: поза сверху, подпись снизу */
import { createContext, useContext, type CSSProperties } from 'react'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { img } from '@/data/db'
import { GAMES, type GameId } from '@/engine/schedule/data'
import { TimerArt } from './marat/Desktop'
import './goat.css'
export const BASE = new URL('../art/', location.href).href
export type Pose = Parameters<typeof TimerArt>[0]['pose']
/** ?tint= — чем показать игру: glow — свет сзади, logo — знак игры за спиной, jacket — толстовка, trim — канты, шнурки и предмет в руке, horns — рога, rim — цветной свет сбоку, sticker — обводка, place — место из игры за спиной, silk — перелив с обложек Марата; small — только мелочи Марата: искры, «?», пар, предмет в руке; head — значок перед «Bo3», line — в строке под козлом; мелкие: corner — значок в углу, chip — значок в метке, pin — кружок у козла, tag — бирка на ухе. Цвет — токен игры (--goat-game) */
export const TINT = new URLSearchParams(location.search).get('tint')
if (TINT) document.documentElement.classList.add('goat-tint-' + TINT)
const MASKS = import.meta.glob('./masks/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const BG = import.meta.glob('./bg/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const Game = createContext<GameId>('dota2')
export const GoatGame = Game.Provider
/** Бирка: точка на правом ухе и наклон, в долях кадра 418; у waiting уши закрыты руками */
const EAR: Partial<Record<Pose, [number, number, number]>> = { countdown: [292, 118, 18], hourglass: [322, 122, 18], headset: [308, 138, 10], delay: [294, 118, 18], postponed: [262, 142, 22], unknown: [318, 130, 18], pause: [294, 118, 18], break: [312, 122, 18], f3a: [280, 98, 18], f2a: [286, 100, 18] }
/** значок игры для метки (дата, «Mirage», «Игра 2») */
export const ChipIcon = () => <span className="goat-ci"><GameIcon game={useContext(Game)} size={14} /></span>
export function Goat({ pose }: { pose: Pose }) {
  const game = useContext(Game), art = <TimerArt base={BASE} pose={pose} />
  if (TINT === 'corner') return <>{art}<span className="goat-corner"><GameIcon game={game} size={18} /></span></>
  if (TINT === 'chip') return <>{art}<span className="goat-chip"><ChipIcon /></span></>
  if (TINT === 'pin' || TINT === 'tag') { const e = EAR[pose]
    return <span className="gs-timer goat-dye" data-pose={pose}><img src={BASE + 'mascot/' + pose + '.webp'} alt="" />
      {TINT === 'tag' && e && <span className="goat-sq"><b className="goat-tag" style={{ left: `${e[0] / 4.18}%`, top: `${e[1] / 4.18}%`, rotate: `${e[2]}deg` }} /></span>}
      {TINT === 'pin' && <span className="goat-sq"><b className="goat-pin"><GameIcon game={game} size={14} /></b></span>}</span> }
  if (TINT === 'glow') return <><span className="goat-back" />{art}</>
  if (TINT === 'logo') return <><span className="goat-back"><GameIcon game={game} size={150} /></span>{art}</>
  if (TINT === 'place' || TINT === 'silk') return <><span className="goat-back"><img src={BG[`./bg/${TINT}-${game}.webp`]} alt="" /></span>{art}</>
  const src = BASE + 'mascot/' + pose + '.webp', shape = { maskImage: `url("${src}")` }
  if (TINT === 'sticker') return <span className="gs-timer goat-dye" data-pose={pose}><img src={src} alt="" /></span>
  if (TINT === 'rim') return <span className="gs-timer goat-dye" data-pose={pose}><img src={src} alt="" /><i style={shape} /><i className="is-dark" style={shape} /></span>
  const m = TINT && MASKS[`./masks/${pose}-${TINT}.webp`]
  return m ? <span className="gs-timer goat-dye" data-pose={pose}><img src={BASE + 'mascot/' + pose + '.webp'} alt="" /><i style={{ maskImage: `url("${m}")` }} /></span> : art
}
/** Поверх бледного графика: пауза, перерыв, ждём результат */
export const GoatOver = ({ pose, title, line, warn }: { pose: Pose; title: string; line?: string; warn?: boolean }) => <div className={'goat-over' + (warn ? ' is-warn' : '')}><Goat pose={pose} /><b>{title}</b>{line && <span>{line}</span>}</div>
/** ?pos=0 — v0, как у Марата (review/timers.png); 1 — v10, постоянное место заголовка; 2 — v11, плитки Марата + место заголовка из v10; 3 — v12, v11 + победитель и замена */
const pos = new URLSearchParams(location.search).get('pos')
export const V13 = pos === '4'   // v12 + козёл выше, мягкий низ, козёл у технической победы
export const V12 = pos === '3' || V13
export const MARAT_TILES = pos === '0' || pos === '2' || V12
if (V13) document.documentElement.classList.add('goat-v13')
if (V12) document.documentElement.classList.add('goat-v12')
if (pos === '1' || pos === '2' || V12) document.documentElement.classList.add('goat-v10')
if (MARAT_TILES) document.documentElement.classList.add('goat-tiles')
/** ?corner=br|bl|tr — значок игры в углу правой части, у всех состояний карточки (v27) */
const corner = new URLSearchParams(location.search).get('corner')
export const GameCorner = ({ game }: { game: GameId }) => (corner ? <span className={'goat-game is-' + corner}><GameIcon game={game} size={16} /></span> : null)
/** адрес значка игры для CSS (--goat-ic): v29 — перед «Bo3», v30 — перед заголовком или зоной */
export const gameVar = (id: GameId) => ({ '--goat-ic': `url("${new URL(img(GAMES.find((x) => x.id === id)!.icon)!, location.href).href}")` }) as CSSProperties
