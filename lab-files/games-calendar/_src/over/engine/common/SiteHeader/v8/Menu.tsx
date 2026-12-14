/** Меню шапки сайта v8 (14.12, лаба account-menu v11; задачи GS-007, 009, 010 — созвон 11.12 с Никитой, блоки 5–7 и 26). Как v6, правки:
 *  1) язык: у гостя — кнопкой в шапке, как было; у вошедшего — в меню аватара строкой «Язык · 🇷🇺 Русский ›» → список внутри меню (растёт до 8+ языков);
 *  2) меню аватара (AccountMenu.tsx) — на атомах MenuList, Dialog, AvatarPicker: кто вошёл (аватар-кнопка — наведение, окно выбора из готовых Pixelbot),
 *     «Отображение», «Язык», «Выйти». Профиля нет (MVP 1) — нет и строки «Профиль», и числа непрочитанного у аватара;
 *  3) гость (GuestMenu): серый аватар → «Войти через Telegram» и «Другой способ входа» (страница входа — href('login'));
 *  4) аватар, пока его меню открыто, — с обводкой бренда (v7/SiteHeader.css); всплывашки шапки — поверх неё.
 *  Ниже — описание v6:
 */
/** Меню шапки сайта v6 (30.11, лаба ticker-2 v18; задача 168-1 — созвон 30.11, блок 18). Как v5, у аватара — меню (как в iOS, 216):
 *  «Профиль» (число непрочитанного, на странице профиля — выделен и с галочкой) и раздел «Отображение»: «Строка матчей», «Скрывать счёт» — переключателями (prefs.ts).
 *  v5 (27.11, лаба site-header v20; 160-1) — основа v3, правки:
 *  1) у «Матчей» нет плашки идущего матча — идущие матчи в бегущей строке над меню;
 *  2) выбор игры — перед поиском; справа от поиска — кнопка языка в том же виде (флаг, «RU», стрелка; в списке — флаги): Русский · English · Español (EN, ES — «скоро», 155-34);
 *  3) игра, поиск, язык, аватар — через одинаковые 8. На телефоне игра и язык спрятаны, как в v3. */
import { createContext, useContext, useLayoutEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { AccountMenu, GuestMenu } from './AccountMenu'
import { useAvatar } from './avatar'
import { LANGS, flag } from './langs'
import { GamesMenu } from '~lab/kit/GamesFilter'
import { PLACE } from '~lab/kit/games'
import { Avatar } from '@/atoms/Avatar'
import { Flag } from '@/atoms/Flag'
import { Icon } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import { lang, setLang, type Lang, t } from '@/i18n'
import { SearchField } from '@/atoms/SearchField'
import { img } from '@/data/db'
import type { Viewer } from '@/match/state'
import { ME } from '@/common/SiteHeader/data'
import MARK from '../../../../../../goatscout-design/logo/mark-white.svg'
import '../v6/SiteHeader.css'
import '../v7/SiteHeader.css'
import './SiteHeader.css'

export type SiteSection = 'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'
export const SITE_SECTIONS: { value: SiteSection; label: string }[] = [
  { value: 'matches', label: t('common:nav.matches') },
  { value: 'tournaments', label: t('common:nav.tournaments') },
  { value: 'teams', label: t('common:nav.teams') },
  { value: 'players', label: t('common:nav.players') },
  { value: 'heroes', label: t('common:nav.heroes') },
]

/** Куда ведёт шапка: разделы, лого (home), аватар (profile), вход (login), юридические страницы футера (terms, privacy); unread — непрочитанное (v8 не показывает: профиля нет) */
export type SiteTarget = SiteSection | 'home' | 'profile' | 'login' | 'terms' | 'privacy'
export type SiteNav = { href?: (to: SiteTarget) => string | undefined; unread?: number }
let NAV: SiteNav = {}
/** Задать адреса шапки один раз на страницу / приложение (песочница — build-pages/entity-href.ts) */
export function configureSiteNav(nav: SiteNav) { NAV = nav }
const Ctx = createContext<SiteNav | null>(null)
/** Или провайдером — перекрывает configureSiteNav */
/** Адреса шапки — для других частей страницы (футер сайта v1): провайдер, иначе configureSiteNav */
export const useSiteNav = (): SiteNav => useContext(Ctx) ?? NAV
export const SiteNavProvider = ({ value, children }: { value: SiteNav; children: ReactNode }) => <Ctx.Provider value={value}>{children}</Ctx.Provider>

export type SiteHeaderProps = {
  /** Раздел, где стоит страница; '' — ничего не подсвечено; 'profile' — страница профиля: в меню аватара «Профиль» выделен */
  active?: SiteSection | 'profile' | ''
  /** Вошёл — аватар; гость — «Войти» */
  viewer?: Viewer
  /** Картинка аватара (путь в базе лабы) */
  avatar?: string
  /** Непрочитанное — числом на углу аватара (по умолчанию из configureSiteNav) */
  unread?: number
  onNavigate?: (s: SiteSection) => void
  onHome?: () => void
  onSearch?: () => void
  /** Нажали «Войти через Telegram» */
  onLogin?: () => void
  /** Нажали «Выйти» */
  onLogout?: () => void
  /** v8: не используется — профиля на MVP 1 нет */
  onProfile?: () => void
}

/** Подсветка раздела — одна плашка, переезжает к выбранному (дирижёр 25.11). Где стояла — помним между шапками: в приложении экран сменился, шапка новая —
 *  плашка встаёт на старое место и плавно едет к новому; отдельная страница (перезагрузка) — сразу на месте. */
let LAST: { x: number; w: number } | null = null
function usePill(active?: string) {
  const nav = useRef<HTMLElement>(null), pill = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const n = nav.current, p = pill.current
    if (!n || !p) return
    const place = (anim: boolean) => {
      const a = n.querySelector<HTMLElement>('a[aria-current]')
      if (!a) { p.style.opacity = '0'; LAST = null; return }
      const x = a.offsetLeft, w = a.offsetWidth
      p.style.transition = anim ? '' : 'none'
      p.style.opacity = '1'; p.style.transform = `translateX(${x}px)`; p.style.width = w + 'px'
      LAST = { x, w }
    }
    if (LAST) { p.style.transition = 'none'; p.style.opacity = '1'; p.style.transform = `translateX(${LAST.x}px)`; p.style.width = LAST.w + 'px'; void p.offsetWidth; place(true) }
    else place(false)
    const ro = new ResizeObserver(() => place(false)); ro.observe(n)
    return () => ro.disconnect()
  }, [active])
  return { nav, pill }
}

/** Языки (155-34 «Три языка», 27.11 — react-i18next): выбор — перезагрузка с ?lang= (src/i18n) */
const CUR = LANGS.find((x) => x[3] === lang) ?? LANGS[0]

export function SiteHeader({ active, viewer = 'in', onNavigate, onHome, onSearch, onLogin, onLogout }: SiteHeaderProps) {
  const nav = useContext(Ctx) ?? NAV
  const href = (to: SiteTarget) => nav.href?.(to) ?? '#'
  const go = (fn?: () => void, to?: SiteTarget) => (e: MouseEvent) => { if (fn || !to || href(to) === '#') e.preventDefault(); fn?.() }
  const hl = usePill(active)
  const av = useAvatar()
  return (
    <header className="site-header site-header--engine site-header site-header site-header">
      <a className="site-header__brand site-header-brand" href={href('home')} onClick={go(onHome, 'home')} aria-label={t('common:nav.homeAria')}><img className="site-header-brand__mark" src={MARK} alt="" /><span className="site-header-brand__name">GoatScout</span></a>
      <nav className="site-header__nav site-header-nav" aria-label={t('common:nav.aria')} ref={hl.nav}>
        <span className="site-header-pill" ref={hl.pill} aria-hidden />
        {SITE_SECTIONS.map((s) => { const cur = s.value === active
          return (
            <a key={s.value} className={'site-header-tab' + (cur ? ' is-cur' : '')} href={href(s.value)} aria-current={cur ? 'page' : undefined} onClick={go(onNavigate && (() => onNavigate(s.value)), s.value)}>
              {s.label}
            </a>)
        })}
      </nav>
      {PLACE === 'header' && <GamesMenu />}   {/* лаба games-calendar: «Dota 2 ⌄» (одна игра) → мультивыбор в шапке; при выборе на странице — в шапке игр нет */}
      <SearchField className="site-header__search" placeholder={t('common:nav.searchPlaceholder')} onClick={onSearch} />
      {viewer === 'guest' && <Popover label={t('common:nav.lang')} align="end" className="site-header-pop site-header-pop" trigger={<button type="button" className="site-header-game site-header-lang" aria-label={t('common:nav.langAria', { lang: CUR[1] })}><Flag src={flag(CUR[2])} />{CUR[0]}<Icon name="chevron-down" size={14} /></button>}>
        <div className="site-header-menu">{LANGS.map(([c, l, f, code]) => { const on = code === lang; return <button key={c} type="button" className="site-header-menu__i" aria-current={on || undefined} onClick={() => !on && setLang(code)}><Flag src={flag(f)} /><span>{l}</span>{on && <Icon name="check" size={16} />}</button> })}</div>
      </Popover>}
      {viewer === 'guest' ? (
        <span className="site-header__me site-header__me--guest"><GuestMenu onLogin={onLogin} loginHref={href('login')} /></span>
      ) : (
        <span className="site-header__me">
          <AccountMenu nick={ME.nick} onLogout={onLogout}
            trigger={<button type="button" className="site-header__prof site-header-avatar" aria-label={t('common:nav.profile')}><Avatar src={av} radius={8} hover /></button>} />
        </span>
      )}
    </header>
  )
}
