import { useState } from 'react'
import { DB, img } from '@/data/db'
import { Position } from '@/atoms/Position'
import { Icon } from '@/atoms/Icon'
import './HeroIcon.css'

type DbHero = { id: string; od: number; name: string; img: string }
const heroOf = (x: number | string | null | undefined) => (x == null ? null : (DB() as unknown as { hero: (x: number | string) => DbHero | null }).hero(x))

/** чемпион LoL — ключ «lol:Ahri»: портрет из Data Dragon (лаба card-cs-lol v9) */
const CH = import.meta.glob('../../../../src/lol/champ/*.jpg', { eager: true, import: 'default' }) as Record<string, string>
const champ = (x: unknown) => { const k = typeof x === 'string' && x.startsWith('lol:') ? x.slice(4) : null; return k ? { name: k.replace(/([a-z])([A-Z])/g, '$1 $2'), src: Object.entries(CH).find(([p]) => p.endsWith('/' + k + '.jpg'))?.[1] } : null }

export type HeroIconProps = {
  /** герой — id OpenDota или ключ базы ('sven'); нет — пустой слот (герой ещё не выбран) */
  hero?: number | string | null
  /** icon — квадратная иконка (gs-match/img/heroes/icon/), portrait — портрет героя, обрезан в квадрат */
  look?: 'icon' | 'portrait'
  size?: number
  /** позиция 1–5 в углу; null — пустая плашка, undefined — без плашки */
  pos?: number | null
  title?: string
  /** Прямоугольник вместо квадрата: ширина и высота (перебивают size) — полоса героя 44×25, 28×16 в таблицах */
  w?: number
  h?: number
  /** Бан — серым */
  ban?: boolean
  /** Плашка позиции: цвет, моноширинные цифры, размер — свойства атома Position (сверка ДС 07.12) */
  posTone?: 'ok' | 'warn' | 'bad'
  posNum?: boolean
  posSize?: 'sm' | 'md'
  /** Скругление 6 вместо 8 (портрет в сетке «Все герои») — сверка ДС 07.12 */
  radius?: 0 | 6
  /** Ярче при наведении на родителя-ссылку */
  hover?: boolean
  /** Герой мёртв — бледный и серый (сверка ДС 07.12) */
  dead?: boolean
  /** Мёртв с черепом поверх (карточка матча, созвон 09.12, 240): герой тише, череп 14, таймер возрождения — плашкой pos в углу поверх черепа */
  skull?: boolean
  className?: string
}

/** Иконка героя из базы (DB.hero) — с плашкой позиции в углу (лаба gs-match-2/_dr3.js .d3-i). */
export function HeroIcon({ hero, look = 'icon', size = 34, pos, title, w, h: hh, ban, posTone, posNum, posSize, radius, hover, dead, skull, className }: HeroIconProps) {
  const c = champ(hero), h = c ? null : heroOf(hero)
  const [bad, setBad] = useState(false)
  const m = h?.img.match(/^(.*heroes\/)(\w+)\.png$/)
  const src = c ? c.src : !h ? undefined : look === 'icon' && m && !bad ? img(m[1] + 'icon/' + m[2] + '.png') : img(h.img)
  const cls = ['hero-icon', 'hero-icon--' + look, !h && !c && 'hero-icon--empty', ban && 'hero-icon--ban', radius === 6 && 'hero-icon--r6', radius === 0 && 'hero-icon--r0', hover && 'hero-icon--hover', dead && 'hero-icon--dead', skull && 'hero-icon--skull', className].filter(Boolean).join(' ')
  return (
    <span className={cls} style={{ width: w ?? size, height: hh ?? size }} title={title ?? c?.name ?? h?.name}>
      {src ? <img src={src} alt="" onError={() => setBad(true)} /> : <i />}
      {skull && <Icon name="skull" size={14} className="hero-icon__skull" />}
      {pos !== undefined && <Position pos={pos} tone={posTone} num={posNum} size={posSize} className="hero-icon__pos" />}
    </span>
  )
}
