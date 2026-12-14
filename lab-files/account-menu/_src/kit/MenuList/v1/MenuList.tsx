/** ЧЕРНОВИК для ui/ — `ui/src/atoms/MenuList/v1` (лаба account-menu v11, дирижёр 14.12: «строка разная — как в iOS»).
 *  Список меню в виде iOS: группа (MenuGroup) — подпись сверху и плашка со строками через тонкую линию; строка (MenuRow) — одна на все случаи:
 *    ссылка ›            <MenuRow label="Профиль" href="…" end="chevron" />
 *    значение ›          <MenuRow label="Язык" start={<Flag …/>} value="Русский" end="chevron" onClick={…} />
 *    переключатель       <MenuRow label="Строка матчей" end="switch" checked={on} onChange={set} />
 *    выбор ✓             <MenuRow label="English" start={<Flag …/>} end="check" checked={cur} onClick={…} />
 *    действие            <MenuRow label="Выйти" tone="danger" onClick={…} />
 *    недоступна          <MenuRow label="Polski" disabled="скоро" />
 *  Экран внутри меню (MenuScreen) — заголовок с «‹» назад, под ним свои группы: так растёт список языков (как у YouTube и Twitch).
 *  Из атомов: Switch, Icon. Высота строки 36, текст body-2, поля 12 / 10 — как у меню аватара шапки v6 (там строки были разметкой на месте). */
import { useId, type ReactNode } from 'react'
import { Icon } from '@/atoms/Icon'
import { Switch } from '@/atoms/Switch'
import './MenuList.css'

export type MenuGroupProps = {
  /** Подпись над плашкой («Отображение»); нет — плашка без подписи */
  title?: string
  children: ReactNode
  className?: string
}
export function MenuGroup({ title, children, className }: MenuGroupProps) {
  return (
    <div className={'menu-group' + (className ? ' ' + className : '')}>
      {title && <div className="menu-group__title">{title}</div>}
      <div className="menu-group__box">{children}</div>
    </div>
  )
}

export type MenuRowProps = {
  label: ReactNode
  /** Слева от подписи: флаг, значок, аватар */
  start?: ReactNode
  /** Справа серым: текущее значение («Русский») */
  value?: ReactNode
  /** Что справа: chevron — переход ›, down — раскрыть ⌄, check — галочка у выбранного, switch — переключатель */
  end?: 'chevron' | 'down' | 'check' | 'switch'
  /** switch — включён; check — выбран (галочка) */
  checked?: boolean
  onChange?: (v: boolean) => void
  onClick?: () => void
  href?: string
  /** danger — красный текст («Выйти») */
  tone?: 'danger'
  /** Недоступна; строка — подпись справа («скоро») */
  disabled?: boolean | string
  /** Число справа (непрочитанное) */
  badge?: number
}
export function MenuRow({ label, start, value, end, checked, onChange, onClick, href, tone, disabled, badge }: MenuRowProps) {
  const id = useId()
  const cls = 'menu-row' + (tone ? ' menu-row--' + tone : '') + (end === 'check' && checked ? ' is-cur' : '')
  const inner = <>
    {start && <span className="menu-row__start">{start}</span>}
    <span className="menu-row__label" id={id}>{label}</span>
    {value != null && <span className="menu-row__value">{value}</span>}
    {!!badge && <b className="menu-row__badge">{badge}</b>}
    {typeof disabled === 'string' && <small className="menu-row__hint">{disabled}</small>}
    {end === 'chevron' && <Icon name="chevron-right" size={14} />}
    {end === 'down' && <Icon name="chevron-down" size={14} />}
    {end === 'check' && checked && <Icon name="check" size={14} />}
    {end === 'switch' && <Switch checked={!!checked} onChange={(v) => onChange?.(v)} labelledBy={id} />}
  </>
  // переключатель: вся строка нажимается (сам Switch — кнопка внутри, клик по нему не дублируем)
  if (end === 'switch') return <div className={cls} onClick={(e) => { if (!(e.target as HTMLElement).closest('.switch')) onChange?.(!checked) }}>{inner}</div>
  if (href && !disabled) return <a className={cls} href={href} onClick={onClick}>{inner}</a>
  return <button type="button" className={cls} disabled={!!disabled} aria-current={end === 'check' && checked ? true : undefined} onClick={onClick}>{inner}</button>
}

export type MenuScreenProps = { title: string; onBack: () => void; children: ReactNode }
/** Экран внутри меню: «‹ Заголовок» — назад к основному */
export function MenuScreen({ title, onBack, children }: MenuScreenProps) {
  return (
    <div className="menu-screen">
      <button type="button" className="menu-screen__back" onClick={onBack}><Icon name="chevron-left" size={16} />{title}</button>
      {children}
    </div>
  )
}
