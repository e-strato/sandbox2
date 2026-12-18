/** Меню аватара шапки сайта v8 (14.12, лаба account-menu v11; GS-007, 009, 010 — созвон 11.12).
 *  Вошёл (AccountMenu): кто вошёл — аватар-кнопка (наведение — темнеет, значок смены → окно Dialog с AvatarPicker, «Готово»), ник, «Telegram»;
 *  «Отображение» — строка матчей, скрывать счёт; «Язык · 🇷🇺 Русский ›» — список языков внутри меню (MenuScreen); «Выйти» — красным отдельной плашкой.
 *  Гость (GuestMenu): серый аватар → «Вы не вошли», «Войти через Telegram», «Другой способ входа».
 *  Своё у компонента — только шапка «кто вошёл» и меню гостя; строки и группы — атом MenuList. Пока открыто окно, меню не закрывается. */
import { useRef, useState, type ReactNode } from 'react'
import { t, lang, setLang } from '@/i18n'
import { Avatar } from '@/atoms/Avatar'
import { Button } from '@/atoms/Button'
import { Dialog } from '@/atoms/Dialog'
import { AvatarPicker } from '@/atoms/AvatarPicker'
import { Flag } from '@/atoms/Flag'
import { Icon } from '@/atoms/Icon'
import { MenuGroup, MenuRow, MenuScreen } from '@/atoms/MenuList'
import { Popover } from '@/atoms/Popover'
import { setHeaderPrefs, useHeaderPrefs } from '../v6/prefs'
import { AVATARS } from './avatars'
import { setAvatar, useAvatar } from './avatar'
import { LANGS, flag } from './langs'
import { openFb } from '~lab/store'   // лаба feedback

export function AccountMenu({ trigger, nick, onLogout }: { trigger: ReactNode; nick: string; onLogout?: () => void }) {
  const p = useHeaderPrefs(), av = useAvatar()
  const [open, setOpen] = useState(false)
  const [screen, setScreen] = useState<'main' | 'lang'>('main')
  const [pick, setPick] = useState<string | null>(null)   // окно аватара: выбранный, пока не нажали «Готово»
  const modal = useRef(false)
  const dialog = (v: string | null) => { modal.current = v != null; setPick(v) }
  const cur = LANGS.find((l) => l[3] === lang) ?? LANGS[0]
  const body = screen === 'lang'
    ? <MenuScreen title={t('common:nav.lang')} onBack={() => setScreen('main')}>
        <MenuGroup>{LANGS.map(([c, l, f, code]) => <MenuRow key={c} label={l} start={<Flag src={flag(f)} />} end="check" checked={code === lang}
          onClick={() => { if (code !== lang) setLang(code); setScreen('main') }} />)}</MenuGroup>
      </MenuScreen>
    : <>
        <div className="account-menu__me">
          <button type="button" className="account-menu__av" aria-label={t('common:account.changeAvatar')} title={t('common:account.changeAvatar')} onClick={() => dialog(av)}>
            <Avatar src={av} size={32} radius={8} /><i><Icon name="swap" size={14} /></i>
          </button>
          <span className="account-menu__who"><b>{nick}</b><small><Icon name="telegram" size={12} />Telegram</small></span>
        </div>
        <MenuGroup>
          <MenuRow label={t('common:account.ticker')} end="switch" checked={p.ticker} onChange={(v) => setHeaderPrefs({ ticker: v })} />
          <MenuRow label={t('common:account.spoil')} end="switch" checked={p.spoil} onChange={(v) => setHeaderPrefs({ spoil: v })} />
        </MenuGroup>
        <MenuGroup><MenuRow label={t('common:nav.lang')} value={<><Flag src={flag(cur[2])} />{cur[1]}</>} end="chevron" onClick={() => setScreen('lang')} /></MenuGroup>
        <MenuGroup><MenuRow label="Написать нам" onClick={() => { setOpen(false); openFb({ general: true }) }} /></MenuGroup>
        <MenuGroup><MenuRow label={t('common:account.logout')} tone="danger" onClick={() => { setOpen(false); onLogout?.() }} /></MenuGroup>
      </>
  return (<>
    <Popover label={t('common:nav.profile')} align="end" className="site-header-account" trigger={trigger} open={open}
      onOpenChange={(o) => { if (!o && modal.current) return; setOpen(o); if (!o) setScreen('main') }}>{body}</Popover>
    {pick && <Dialog title={t('common:account.avatar')} onClose={() => dialog(null)}
      actions={<Button variant="primary" size="s" onClick={() => { setAvatar(pick); dialog(null) }}>{t('common:account.done')}</Button>}>
      <AvatarPicker items={AVATARS} value={pick} onChange={setPick} label={t('common:account.avatar')} />
    </Dialog>}
  </>)
}

export function GuestMenu({ onLogin, loginHref }: { onLogin?: () => void; loginHref: string }) {
  return (
    <Popover label={t('common:nav.login')} align="end" className="site-header-account site-header-account--guest"
      trigger={<button type="button" className="site-header__prof site-header-avatar site-header-avatar--guest" aria-label={t('common:nav.login')}><Icon name="ph-player" size={20} /></button>}>
      <div className="account-menu__hi"><b>{t('common:account.guestTitle')}</b><span>{t('common:account.guestText')}</span></div>
      <Button variant="primary" size="m" iconStart="telegram" className="account-menu__tg" onClick={onLogin}>{t('common:account.loginTelegram')}</Button>
      <a className="account-menu__alt" href={loginHref}>{t('common:account.loginOther')}</a>
    </Popover>
  )
}
