/** ЧЕРНОВИК для ui/ — `ui/src/atoms/AvatarPicker/v1` (лаба account-menu v11): выбор аватара из готовых — сетка 5 в ряд, выбранный — рамкой бренда.
 *  Клавиатура: радиогруппа, Tab — по картинкам, Enter / пробел — выбрать. */
import './AvatarPicker.css'

export type AvatarPickerProps = {
  /** Адреса картинок */
  items: string[]
  value: string
  onChange: (src: string) => void
}
export function AvatarPicker({ items, value, onChange }: AvatarPickerProps) {
  return (
    <div className="avatar-picker" role="radiogroup" aria-label="Аватар">
      {items.map((src, i) => (
        <button key={src} type="button" role="radio" aria-checked={src === value} aria-label={'Аватар ' + (i + 1)}
          className={'avatar-picker__i' + (src === value ? ' is-on' : '')} onClick={() => onChange(src)}><img src={src} alt="" /></button>
      ))}
    </div>
  )
}
