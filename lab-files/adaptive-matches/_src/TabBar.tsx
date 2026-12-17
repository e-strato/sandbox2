/** Лаба адаптива — таббар телефона (до 799).
 *  v3 (16.12, дирижёр: «меню — на полный экран; поиск спрячем в меню; матчи, турниры, команды — просто в меню»):
 *  три кнопки — Меню · Матчи (по центру, знак GoatScout) · Профиль (аватар).
 *  Меню — на весь экран над страницей: сверху поиск (то же поле, что в шапке компьютера; в продукте пока ни к чему не подключено), ниже все разделы.
 *  Шапка на телефоне — только знак и бегущая строка (pages.css). Свой корень React — шапку продукта не трогаем.
 *  v2 (_app-p3): Меню · Турниры · Матчи · Поиск · Профиль, меню — списком над таббаром. v1 (_app-p1, _app-p2): пять разделов. */
import { createRoot } from 'react-dom/client'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { t } from '@/i18n'
import { Icon } from '@/atoms/Icon'
import { Button } from '@/atoms/Button'
import { SearchField } from '@/atoms/SearchField'
import { MenuGroup, MenuRow } from '@/atoms/MenuList'
import { SITE_SECTIONS } from '@/engine/common/SiteHeader'
import MARK from '../../../../goatscout-design/logo/mark-white.svg'
import { usePhone } from './narrow'

const useHash = () => useSyncExternalStore((cb) => { addEventListener('hashchange', cb); return () => removeEventListener('hashchange', cb) }, () => location.hash)
// раздел страницы: матч — «Матчи», турнир — «Турниры» и т. д.
const sectionOf = (hash: string) => SITE_SECTIONS.find((x) => new RegExp('^#/' + x.value.replace(/(es|s)$/, '') + '(es|s)?\\b').test(hash))?.value

// svg: значок меню — в наборе Icon его нет
const Burger = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>

function TabBar() {
  const phone = usePhone(), hash = useHash(), [menu, setMenu] = useState(false), [ava, setAva] = useState<string>()
  const cur = sectionOf(hash)   // подсветка «Матчей» в таббаре
  // аватар — тот же, что в шапке продукта
  useEffect(() => { const id = setInterval(() => { const s = document.querySelector<HTMLImageElement>('.site-header-avatar img')?.src; if (s) { setAva(s); clearInterval(id) } }, 300); return () => clearInterval(id) }, [hash])
  useEffect(() => { setMenu(false) }, [hash])
  useEffect(() => { document.documentElement.classList.toggle('tabmenu-open', menu && phone) }, [menu, phone])
  if (!phone) return null
  return <>
    {menu && <div className="tabmenu" role="dialog" aria-modal="true" aria-label={t('common:nav.menu')}>
      <div className="tabmenu__hd"><b>{t('common:nav.menu')}</b><Button variant="secondary" size="s" icon="cancel" iconOnly aria-label={t('common:close')} onClick={() => setMenu(false)} /></div>
      <SearchField className="tabmenu__search" placeholder={t('common:nav.searchPlaceholder')} hotkey="" />
      <MenuGroup className="tabmenu__list">{SITE_SECTIONS.map((x) => <MenuRow key={x.value} label={x.label} href={'#/' + x.value} end="chevron" />)}</MenuGroup>
    </div>}
    <nav className="tabbar" aria-label={t('common:nav.aria')}>
      <button type="button" className={'tabbar__it' + (menu ? ' is-on' : '')} aria-expanded={menu} onClick={() => setMenu(!menu)}><Burger /><span>{t('common:nav.menu')}</span></button>
      <a href="#/matches" className={'tabbar__it tabbar__it--home' + (!menu && cur === 'matches' ? ' is-on' : '')}><img className="tabbar__mark" src={MARK} alt="" /><span>{t('common:nav.matches')}</span></a>
      <a href="#/profile" className={'tabbar__it' + (!menu && /^#\/profile\b/.test(hash) ? ' is-on' : '')}>{ava ? <img className="tabbar__ava" src={ava} alt="" /> : <Icon name="ph-player" size={22} />}<span>{t('common:nav.profile')}</span></a>
    </nav>
  </>
}
const el = document.createElement('div'); document.body.appendChild(el); createRoot(el).render(<TabBar />)
