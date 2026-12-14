/** ЧЕРНОВИК для ui/ — меню аватара шапки сайта (будет `engine/common/SiteHeader/v8/AccountMenu.tsx`; лаба account-menu v11).
 *  Собрано из атомов: Avatar, Icon, Flag, Button (в Dialog) и новых — MenuList (MenuGroup, MenuRow, MenuScreen), Dialog, AvatarPicker.
 *  Сверху — кто вошёл: аватар-кнопка (наведение — темнеет, значок смены → окно с готовыми аватарами), ник, «Telegram».
 *  «Отображение» — переключатели; «Язык · 🇷🇺 Русский ›» — экран со списком языков внутри меню (растёт до 8+); «Выйти» — красным отдельной плашкой.
 *  Своё у компонента — только шапка «кто вошёл»; строки и группы — MenuList. */
import { useState, type ReactNode } from 'react'
import { Avatar } from '@/atoms/Avatar'
import { Icon } from '@/atoms/Icon'
import { Flag } from '@/atoms/Flag'
import { Button } from '@/atoms/Button'
import { MenuGroup, MenuRow, MenuScreen } from '~lab/kit/MenuList/v1/MenuList'
import { Dialog } from '~lab/kit/Dialog/v1/Dialog'
import { AvatarPicker } from '~lab/kit/AvatarPicker/v1/AvatarPicker'
import './AccountMenu.css'

export type MenuLang = { code: string; name: string; flag: string; soon?: boolean }
export type AccountMenuProps = {
  nick: string
  /** Под ником: откуда вход («Telegram») */
  via: ReactNode
  avatar: string
  /** Готовые аватары для выбора */
  avatars: string[]
  onAvatar: (src: string) => void
  /** Настройки отображения — переключатели */
  display: { id: string; label: string; on: boolean; set: (v: boolean) => void }[]
  displayTitle: string
  langTitle: string
  langs: MenuLang[]
  lang: string
  onLang: (code: string) => void
  soon: string
  /** Открыто окно (аватар): всплывашка меню не закрывается от клика по окну */
  onModal?: (open: boolean) => void
  logout: string
  onLogout: () => void
}

export function AccountMenu(p: AccountMenuProps) {
  const [screen, setScreen] = useState<'main' | 'lang'>('main')
  const [pick, setPick0] = useState<string | null>(null)   // окно аватара: выбранный, пока не нажали «Готово»
  const setPick = (v: string | null) => { setPick0(v); p.onModal?.(v != null) }
  const cur = p.langs.find((l) => l.code === p.lang) ?? p.langs[0]
  const dialog = pick && (
    <Dialog title="Аватар" onClose={() => setPick(null)} actions={<Button variant="primary" size="s" onClick={() => { p.onAvatar(pick); setPick(null) }}>Готово</Button>}>
      <AvatarPicker items={p.avatars} value={pick} onChange={setPick} />
    </Dialog>)
  if (screen === 'lang') return (
    <MenuScreen title={p.langTitle} onBack={() => setScreen('main')}>
      <MenuGroup>{p.langs.map((l) => <MenuRow key={l.code} label={l.name} start={<Flag src={l.flag} />} end="check" checked={l.code === p.lang}
        disabled={l.soon ? p.soon : undefined} onClick={() => { if (l.code !== p.lang) p.onLang(l.code); setScreen('main') }} />)}</MenuGroup>
    </MenuScreen>)
  return (<>
    <div className="account-menu__me">
      <button type="button" className="account-menu__av" aria-label="Сменить аватар" title="Сменить аватар" onClick={() => setPick(p.avatar)}>
        <Avatar src={p.avatar} size={32} radius={8} /><i><Icon name="swap" size={14} /></i>
      </button>
      <span className="account-menu__who"><b>{p.nick}</b><small>{p.via}</small></span>
    </div>
    <MenuGroup title={p.displayTitle}>{p.display.map((d) => <MenuRow key={d.id} label={d.label} end="switch" checked={d.on} onChange={d.set} />)}</MenuGroup>
    <MenuGroup><MenuRow label={p.langTitle} value={<><Flag src={cur.flag} />{cur.name}</>} end="chevron" onClick={() => setScreen('lang')} /></MenuGroup>
    <MenuGroup><MenuRow label={p.logout} tone="danger" onClick={p.onLogout} /></MenuGroup>
    {dialog}
  </>)
}
