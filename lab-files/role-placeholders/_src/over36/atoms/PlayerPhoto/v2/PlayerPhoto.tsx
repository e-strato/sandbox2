import { Avatar } from '@/atoms/Avatar'
import './PlayerPhoto.css'

export type PlayerPhotoProps = {
  /** id, ник или Steam id игрока — как в базе */
  player: string | number
  /** сторона квадрата, px */
  size?: number
  /** скругление, px */
  radius?: number
  /** позиция 1–5 — номер в уголке снизу слева */
  pos?: number
  /** позиция 1–5 без номера — какая голова персонажа у игрока без фото (лаба v36); нет — по pos */
  role?: number
  /** кадрирование: top — по верху (лицо, как в «Составах»), center — по центру */
  crop?: 'top' | 'center'
  /** Фон под фото — surface-2 (крупное фото на карточке) — сверка ДС 07.12 */
  bg?: 'surface'
  className?: string
}

/** Фото игрока v2 — Avatar kind="player" (один атом картинки, 03.12); с позицией — номер в уголке. */
export function PlayerPhoto({ player, size = 40, radius = 8, pos, role, crop = 'top', bg, className }: PlayerPhotoProps) {
  const cls = ['player-photo', crop === 'center' && 'player-photo--center', bg && 'player-photo--bg', className].filter(Boolean).join(' ')
  return (
    <span className={cls}>
      <Avatar kind="player" id={player} pos={role ?? pos} size={size} radius={radius} alt="" className="player-photo__img" />
      {pos != null && <i className="player-photo__pos">{pos}</i>}
    </span>
  )
}
