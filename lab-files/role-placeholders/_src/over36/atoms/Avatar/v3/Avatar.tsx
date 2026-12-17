import type { CSSProperties, ReactNode } from 'react'
import { DB, img } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import './Avatar.css'

/** Avatar v3 (17.12, созвон 17.12 — задача 317-2, лаба role-placeholders v32–v34): как v2, у игрока без фото — голова персонажа Марата.
 *  Позиция известна (pos 1–5: Carry, Mid, Offlane, Soft support, Hard support) — голова этой позиции; неизвестна — голова 5 (в очках, нейтральная).
 *  Голова — серая приглушённая, без круга. Серой подложки под фото игрока нет — фото приходит со своим фоном.
 *  ---
 *  Avatar v2 (дирижёр 03.12): одна картинка сущности на весь продукт — команда, турнир, игрок, герой, пользователь.
 *  Сам берёт картинку из единой базы, сам рисует форму и заглушку. На нём стоят TeamLogo, PlayerPhoto и EntityTag. */
export type AvatarKind = 'team' | 'tour' | 'player' | 'hero' | 'user'

export type AvatarProps = {
  /** Чья картинка: team, tour — лого целиком (contain); player — фото по верху; hero — иконка мини-карты; user — круг */
  kind?: AvatarKind
  /** id, имя или тег — как в базе (для user не нужен) */
  id?: string | number
  /** Своя картинка вместо картинки из базы */
  src?: string
  /** Буква или подпись без картинки (user — буква, team — тег) */
  letter?: string
  /** Сторона квадрата, px; нет — размер задаёт место, где стоит атом */
  size?: number
  /** Скругление, px; нет — по виду: user круг, player 8, остальные без скругления */
  radius?: number
  /** Без картинки: text — буквы (тег команды, первые буквы турнира), icon — значок вида. У player не действует — голова персонажа позиции */
  fallback?: 'text' | 'icon'
  /** Подпись картинки; имя рядом текстом — передай "" */
  alt?: string
  /** Подсветка рамкой при наведении — для кликабельного аватара (сверка ДС 07.12) */
  hover?: boolean
  /** Серый и бледный — неактивная сторона (сверка ДС 07.12) */
  muted?: boolean
  /** Игрок: позиция 1–5 — какой головой заменить фото, если его нет; нет — голова 5 */
  pos?: number
  className?: string
}

type DbX = { tour?: (x: string) => { name: string; short?: string; logo?: string } | null; hero?: (x: string | number) => { name: string; img: string } | null }
const dbx = () => DB() as unknown as DbX

/** Картинка, имя и короткая подпись сущности из базы — одна точка для всех атомов. id передаём в базу как есть: команда ищется и по числовому id */
export function avatarInfo(kind: AvatarKind, id?: string | number): { name: string; pic?: string; short: string } {
  const s = id == null ? '' : String(id)
  if (kind === 'team') { const t = DB().team(id ?? ''); return { name: t?.name ?? s, pic: img(t?.logo), short: (t?.tag ?? s).slice(0, 3) } }
  if (kind === 'player') { const p = DB().player(id ?? ''); return { name: p?.nick ?? s, pic: img(p?.photo), short: (p?.nick ?? s).slice(0, 1).toUpperCase() } }
  if (kind === 'hero') { // иконка мини-карты, как HeroIcon look="icon"
    const h = dbx().hero?.(id ?? '') ?? null, m = h?.img.match(/^(.*heroes\/)(\w+)\.png$/)
    return { name: h?.name ?? s, pic: h ? img(m ? m[1] + 'icon/' + m[2] + '.png' : h.img) : undefined, short: (h?.name ?? s).slice(0, 1).toUpperCase() }
  }
  if (kind === 'tour') {
    const t = dbx().tour?.(s) ?? null, n = t?.name ?? s
    return { name: n, pic: img(t?.logo), short: (t?.short ?? n.split(/\s+/).map((w) => w[0]).join('')).slice(0, 3).toUpperCase() }
  }
  return { name: s, short: s.slice(0, 1).toUpperCase() }
}

/** Головы персонажей Марата по позициям (Codex C, лаба role-placeholders) — заглушка игрока без фото */
const HEADS = import.meta.glob<string>('./heads/*.webp', { eager: true, import: 'default', query: '?url' })
/** Голова позиции — для мест, где фото не через Avatar (MVP); лаба v36 */
export const playerHead = (pos?: number) => HEADS[`./heads/${pos != null && pos >= 1 && pos <= 5 ? pos : 5}.webp`]

const ICON: Record<AvatarKind, ReactNode> = {
  team: <Icon name="ph-team" size={10} />, tour: <Icon name="trophy" size={10} />, player: <Icon name="ph-player" size={10} />,
  hero: <Icon name="shield" size={10} />, user: <Icon name="ph-player" size={10} />,
}

export function Avatar({ kind = 'user', id, src, letter, size, radius, fallback, alt, hover, muted, pos, className }: AvatarProps) {
  const i = avatarInfo(kind, id)
  // игрок без фото — голова персонажа позиции, значка у игрока больше нет
  const stub = kind === 'player' && !(src ?? i.pic)
  const pic = stub ? playerHead(pos) : src ?? i.pic
  const fb = fallback ?? (kind === 'team' || kind === 'tour' || kind === 'user' ? 'text' : 'icon')
  const cls = ['avatar', `avatar--${kind}`, stub && 'avatar--stub', !pic && 'avatar--empty', hover && 'avatar--hover', muted && 'avatar--muted', className].filter(Boolean).join(' ')
  // размер и скругление — переменными, чтобы место могло перебить их своим классом (.match-header__win .team-logo { width: 14px })
  const st = size != null || radius != null ? ({ '--av-s': size != null ? size + 'px' : undefined, '--av-r': radius != null ? radius + 'px' : undefined } as CSSProperties) : undefined
  return (
    <span className={cls} style={st}>
      {pic ? <img src={pic} alt={alt ?? (stub ? '' : i.name)} /> : fb === 'text' ? (letter ?? i.short) : ICON[kind]}
    </span>
  )
}
