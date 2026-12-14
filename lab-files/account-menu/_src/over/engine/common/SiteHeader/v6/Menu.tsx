/** ЛАБА account-menu v1 (созвон 11.12 с Никитой, блоки 5–7 и 26; GS-007, 009, 010): копия Menu v6 с правками —
 *  1) язык: у гостя — кнопкой в шапке, как было; у вошедшего — в меню аватара (кнопки в шапке нет);
 *  2) меню аватара: сверху — кто вошёл (аватар, ник, «Telegram»), «Профиль», «Отображение», «Язык» (флаг + название, галочка), «Выйти»;
 *  3) гость: вместо «Войти» — серый аватар, по нажатию меню: «Войти через Telegram» и «Другой способ входа» (страница входа).
 *  v2 (дирижёр 14.12 по v1; созвон 11.12, блок 7, GS-010): на MVP 1 страницы профиля нет — в меню нет «Профиля», у аватара нет числа непрочитанного.
 *  v3–v5 (дирижёр 14.12 по v2: «язык — видно выбранный, а там уже поменять; аватар — заменить хотя бы из 10 готовых»), как v2:
 *    v3 — язык строкой «Язык · Русский ›» → список внутри меню (‹ назад); аватар — «Сменить» → сетка 5×2 внутри меню;
 *    v4 — язык сегментом RU · EN · ES в одной строке; аватар — «Сменить» → сетка 5×2 раскрывается под ником;
 *    v5 — язык строкой «Язык · Русский ⌄» → раскрывается списком на месте; аватар — «Сменить» → отдельное окно с сеткой 5×2.
 *    Набор аватаров — ось «Аватары» (?av=): герои Доты из базы или DiceBear CC0 (Lorelei, Notionists, Thumbs — avatars/, LICENSE.md). Выбор помним (localStorage lab-avatar).
 *  v6 (дирижёр 14.12 по v3–v5: «окно — самое простое; „Сменить“ не нужна — наведение на аватар; кнопки — из ДС; язык тоже окном»):
 *    аватар в меню — кнопка: при наведении темнеет, значок смены → окно с сеткой 5×2; язык — строка «Язык · 🇷🇺 Русский ›» → окно со списком.
 *    В окнах — атом Button: крестик ghost (как в шторке фильтров ScheduleBar), «Готово» — primary s справа.
 *  v7 (дирижёр 14.12 по v6: «окно выбора языка странное — язык поменять проще»; созвон 11.12, блок 5 и спека строки 7: «вынести языки одним блоком, RU / EN / ESP»):
 *    как v6, но язык — одной строкой сегментом RU · EN · ES (атом Segment), без окна. Аватар — окном, как в v6.
 *  v8 (дирижёр 14.12 по v7: «вместо двухбуквенных — флаги или флаги с буквами»): как v7, в сегменте языка — флаги;
 *    ось «Язык» (?lf=): только флаг (название — подсказкой) в строке / флаг + RU · EN · ES — под подписью «Язык» на всю ширину (в строку не влезает).
 *  v9–v10 (дирижёр 14.12 по v8: «языков будет не 3, а 5 или 8 — сразу подготовиться»): сегмент не растёт — язык списком; демо на 8 языках
 *    (RU, EN, ES работают; 中文, Polski, Nederlands, Dansk, Srpski — «скоро», флаги из базы). Строка «Язык · 🇷🇺 Русский ›»:
 *    v9 — список внутри меню (‹ назад), как у YouTube и Twitch; v10 — выпадающий список от строки (своя всплывашка, после 6 строк — прокрутка).
 *  v11 (дирижёр 14.12 по v9–v10: «собери на наших компонентах, напиши, какие придётся создать; строка разная — как в iOS»):
 *    меню — черновой AccountMenu (~lab/kit/AccountMenu) из атомов и новых MenuList (группа + строка), Dialog, AvatarPicker; язык — как v9, аватар — окном.
 *  Выйти / войти в лабе — переключают вид (событие lab-viewer), настоящего входа нет.
 *  Ниже — шапка v6 как была:
 *  Меню шапки сайта v6 (30.11, лаба ticker-2 v18; задача 168-1 — созвон 30.11, блок 18). Как v5, у аватара — меню (как в iOS, 216):
 *  «Профиль» (число непрочитанного, на странице профиля — выделен и с галочкой) и раздел «Отображение»: «Строка матчей», «Скрывать счёт» — переключателями (prefs.ts).
 *  v5 (27.11, лаба site-header v20; 160-1) — основа v3, правки:
 *  1) у «Матчей» нет плашки идущего матча — идущие матчи в бегущей строке над меню;
 *  2) выбор игры — перед поиском; справа от поиска — кнопка языка в том же виде (флаг, «RU», стрелка; в списке — флаги): Русский · English · Español (EN, ES — «скоро», 155-34);
 *  3) игра, поиск, язык, аватар — через одинаковые 8. На телефоне игра и язык спрятаны, как в v3. */
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Segment } from '@/atoms/Segment'
import { AccountMenu as KitAccountMenu } from '~lab/kit/AccountMenu/v1/AccountMenu'
import { Avatar } from '@/atoms/Avatar'
import { Button } from '@/atoms/Button'
import { Flag } from '@/atoms/Flag'
import { Icon } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import { Switch } from '@/atoms/Switch'
import { lang, setLang, type Lang, t } from '@/i18n'
import { SearchField } from '@/atoms/SearchField'
import { img } from '@/data/db'
import type { Viewer } from '@/match/state'
import { ME } from '@/common/SiteHeader/data'
import MARK from '../../../../../../goatscout-design/logo/mark-white.svg'
import './SiteHeader.css'   // сверка ДС 04.12: CSS прошлых версий слит сюда
import { setHeaderPrefs, useHeaderPrefs } from './prefs'
import '~lab/lab.css'

export type SiteSection = 'matches' | 'tournaments' | 'teams' | 'players' | 'heroes'
export const SITE_SECTIONS: { value: SiteSection; label: string }[] = [
  { value: 'matches', label: t('common:nav.matches') },
  { value: 'tournaments', label: t('common:nav.tournaments') },
  { value: 'teams', label: t('common:nav.teams') },
  { value: 'players', label: t('common:nav.players') },
  { value: 'heroes', label: t('common:nav.heroes') },
]

/** Куда ведёт шапка: разделы, лого (home), аватар (profile); unread — непрочитанное у аватара */
export type SiteNav = { href?: (to: SiteSection | 'home' | 'profile') => string | undefined; unread?: number }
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
  onLogin?: () => void
  /** Нажали «Профиль» в меню аватара */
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
const LANGS: [string, string, string, Lang][] = [['RU', 'Русский', 'ru', 'ru'], ['EN', 'English', 'gb', 'en'], ['ES', 'Español', 'es', 'es']]
const CUR = LANGS.find((x) => x[3] === lang) ?? LANGS[0]
const flag = (c: string) => img(`_db/img/flags/${c}.png`)
const GAMES: [string, boolean][] = [['Dota 2', true], ['Counter-Strike 2', false], ['League of Legends', false]]

export function SiteHeader({ active, viewer = 'in', avatar = ME.avatar, unread, onNavigate, onHome, onSearch, onLogin, onProfile }: SiteHeaderProps) {
  const nav = useContext(Ctx) ?? NAV
  const href = (to: SiteSection | 'home' | 'profile') => nav.href?.(to) ?? '#'
  const go = (fn?: () => void, to?: SiteSection | 'home' | 'profile') => (e: MouseEvent) => { if (fn || !to || href(to) === '#') e.preventDefault(); fn?.() }
  const n = NO_PROFILE ? 0 : unread ?? nav.unread ?? 0
  const hl = usePill(active)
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
      <Popover label={t('common:nav.game')} align="end" className="site-header-pop" trigger={<button type="button" className="site-header-game" aria-label={t('common:nav.gameAria', { game: 'Dota 2' })}><Icon name="gamepad" size={16} />Dota 2<Icon name="chevron-down" size={14} /></button>}>
        <div className="site-header-menu">{GAMES.map(([g, on]) => <button key={g} type="button" className="site-header-menu__i" disabled={!on} aria-current={on || undefined}><span>{g}</span>{on ? <Icon name="check" size={16} /> : <small>{t('common:soonLower')}</small>}</button>)}</div>
      </Popover>
      <SearchField className="site-header__search" placeholder={t('common:nav.searchPlaceholder')} onClick={onSearch} />
      {viewer === 'guest' && <Popover label={t('common:nav.lang')} align="end" className="site-header-pop site-header-pop" trigger={<button type="button" className="site-header-game site-header-lang" aria-label={t('common:nav.langAria', { lang: CUR[1] })}><Flag src={flag(CUR[2])} />{CUR[0]}<Icon name="chevron-down" size={14} /></button>}>
        <div className="site-header-menu">{LANGS.map(([c, l, f, code]) => { const on = code === lang; return <button key={c} type="button" className="site-header-menu__i" aria-current={on || undefined} onClick={() => !on && setLang(code)}><Flag src={flag(f)} /><span>{l}</span>{on && <Icon name="check" size={16} />}</button> })}</div>
      </Popover>}
      {viewer === 'guest' ? (
        <span className="site-header__me site-header__me--guest"><GuestMenu onLogin={onLogin} /></span>
      ) : (
        <span className="site-header__me">
          {LN >= 11 ? <AccountMenuKit trigger={<button type="button" className="site-header__prof site-header-avatar" aria-label={t('common:nav.profile')}><Avatar src={HeaderAv()} radius={8} hover /></button>} /> :
          <AccountMenu n={n} cur={active === 'profile'} href={href('profile')} onProfile={go(onProfile, 'profile')}
            trigger={<button type="button" className="site-header__prof site-header-avatar" aria-label={t('common:nav.profile') + (n ? ' · ' + t('common:nav.unread', { count: n }) : '')}>
              <Avatar src={LN >= 3 ? HeaderAv() : img(avatar)} radius={8} hover />{n > 0 && <i className="site-header-avatar__num">{n}</i>}
            </button>} />}
        </span>
      )}
    </header>
  )
}

/** Меню аватара (лаба ticker-2 v13 → v18): «Профиль ›» плашкой; под ним мелко «Отображение» и плашка с двумя переключателями */
const LV = typeof document !== 'undefined' ? document.body.dataset.v ?? 'v1' : 'v1'
const LN = +LV.slice(1)   // номер версии числом: строкой 'v10' < 'v3'
const NO_PROFILE = LV !== 'v1'
/* аватары: набор — ?av= (оси лабы), выбор — localStorage */
const HEROES = ['snapfire', 'crystal_maiden', 'lina', 'ogre_magi', 'tusk', 'pangolier', 'marci', 'hoodwink', 'dark_willow', 'techies']
const AVSET = new URLSearchParams(typeof location !== 'undefined' ? location.search : '').get('av') || (LN >= 14 ? 'pixelbot' : 'heroes')   // v14+: в продукте — Pixelbot (дирижёр 14.12)
const AVATARS = AVSET === 'heroes' ? HEROES.map((h) => img(`gs-match/img/heroes/${h}.png`)) : Array.from({ length: 10 }, (_, i) => `avatars/${AVSET}/${i + 1}.svg`)
const LF = new URLSearchParams(typeof location !== 'undefined' ? location.search : '').get('lf') || 'both'
const langOpt = (c: string, l: string, f: string, code: Lang) => LN >= 8
  ? { value: code, title: l, label: <span className="lab-lf"><Flag src={flag(f)} />{LF === 'both' && c}</span> }
  : { value: code, label: c }
const LANGS8: [string, string, string, Lang | null][] = [...LANGS, ['ZH', '中文', 'cn', null], ['PL', 'Polski', 'pl', null], ['NL', 'Nederlands', 'nl', null], ['DA', 'Dansk', 'dk', null], ['SR', 'Srpski', 'rs', null]]
function LangList({ onPick }: { onPick?: () => void }) {
  return <div className="site-header-account__g lab-langs">{LANGS8.map(([c, l, f, code]) => { const on = code === lang
    return <button key={c} type="button" className="site-header-account__row" disabled={!code} aria-current={on || undefined} onClick={() => { if (code && !on) setLang(code); onPick?.() }}>
      <Flag src={flag(f)} /><span>{l}</span>{on ? <Icon name="check" size={14} /> : !code && <small className="lab-soon">{t('common:soonLower')}</small>}</button> })}</div>
}
const avSubs = new Set<() => void>()
const avGet = () => { try { const x = localStorage.getItem('lab-avatar-' + AVSET); return x && AVATARS.includes(x) ? x : AVSET === 'heroes' ? img(ME.avatar) : AVATARS[0] } catch { return AVATARS[0] } }
const avSet = (src: string) => { try { localStorage.setItem('lab-avatar-' + AVSET, src) } catch { /* */ } avSubs.forEach((f) => f()) }
const useAvatar = () => useSyncExternalStore((f) => { avSubs.add(f); return () => avSubs.delete(f) }, avGet, avGet)
function AvatarGrid({ onPick }: { onPick?: () => void }) {
  const cur = useAvatar()
  return <div className="lab-av-grid" role="radiogroup" aria-label="Аватар">{AVATARS.map((src, i) =>
    <button key={src} type="button" role="radio" aria-checked={src === cur} aria-label={'Аватар ' + (i + 1)} className={'lab-av' + (src === cur ? ' is-on' : '')} onClick={() => { avSet(src); onPick?.() }}><img src={src} alt="" /></button>)}</div>
}
function LabDialog({ title, onClose, children, done }: { title: string; onClose: () => void; children: ReactNode; done?: boolean }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [onClose])
  return createPortal(<div className="lab-av-dlg" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="lab-av-dlg__box lab-dlg6" role="dialog" aria-modal="true" aria-label={title}>
      <div className="lab-av-dlg__hd"><b>{title}</b><Button variant="ghost" size="xs" icon="close" aria-label="Закрыть" onClick={onClose} /></div>
      {children}
      {done && <div className="lab-dlg6__ft"><Button variant="primary" size="s" onClick={onClose}>Готово</Button></div>}
    </div></div>, document.body)
}
function AvatarDialog({ onClose }: { onClose: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [onClose])
  return createPortal(<div className="lab-av-dlg" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="lab-av-dlg__box" role="dialog" aria-modal="true" aria-label="Аватар">
      <div className="lab-av-dlg__hd"><b>Аватар</b><button type="button" className="lab-av-dlg__x" aria-label="Закрыть" onClick={onClose}><Icon name="close" size={18} /></button></div>
      <AvatarGrid />
      <Button variant="primary" size="m" spread onClick={onClose}>Готово</Button>
    </div></div>, document.body)
}
const labViewer = (v: 'in' | 'guest') => window.dispatchEvent(new CustomEvent('lab-viewer', { detail: v }))
function HeaderAv() { return useAvatar() }
/** v11: меню из черновых компонентов (kit/) */
function AccountMenuKit({ trigger }: { trigger: ReactNode }) {
  const p = useHeaderPrefs(), av = useAvatar()
  const [open, setOpen] = useState(false), modal = useRef(false)
  return (
    <Popover label={t('common:nav.profile')} align="end" className="site-header-account" trigger={trigger} open={open} onOpenChange={(o: boolean) => { if (!o && modal.current) return; setOpen(o) }}>
      <KitAccountMenu nick={ME.nick} via={<><Icon name="telegram" size={12} />Telegram</>} avatar={av} avatars={AVATARS} onAvatar={avSet}
        displayTitle={t('common:account.display')} display={[
          { id: 'tk', label: t('common:account.ticker'), on: p.ticker, set: (v) => setHeaderPrefs({ ticker: v }) },
          { id: 'sp', label: t('common:account.spoil'), on: p.spoil, set: (v) => setHeaderPrefs({ spoil: v }) }]}
        langTitle={t('common:nav.lang')} lang={lang} onLang={(c) => setLang(c as Lang)} soon={t('common:soonLower')}
        langs={LANGS8.map(([, l, f, code], i) => ({ code: code ?? 'x' + i, name: l, flag: flag(f), soon: !code }))}
        onModal={(m) => { modal.current = m }} logout="Выйти" onLogout={() => labViewer('guest')} />
    </Popover>
  )
}
function AccountMenu({ trigger, n, cur, href, onProfile }: { trigger: ReactNode; n: number; cur: boolean; href: string; onProfile: (e: MouseEvent) => void }) {
  const p = useHeaderPrefs(), av = useAvatar()
  const [screen, setScreen] = useState<'main' | 'lang' | 'avatar'>('main')
  const [open, setOpen] = useState<'' | 'lang' | 'avatar'>('')
  const [dlg, setDlg] = useState(false)
  const [lng, setLng] = useState(false)
  const V6 = LN >= 6
  const NEW = LN >= 3
  const change = () => LV === 'v3' ? setScreen('avatar') : LV === 'v4' ? setOpen(open === 'avatar' ? '' : 'avatar') : setDlg(true)
  const langList = LANGS.map(([c, l, f, code]) => { const on = code === lang
    return <button key={c} type="button" className="site-header-account__row" aria-current={on || undefined} onClick={() => !on && setLang(code)}><Flag src={flag(f)} /><span>{l}</span>{on && <Icon name="check" size={14} />}</button> })
  const back = (title: string) => <button type="button" className="lab-back" onClick={() => setScreen('main')}><Icon name="chevron-left" size={16} />{title}</button>
  let body: ReactNode
  if (screen === 'lang') body = <>{back(t('common:nav.lang'))}{LN >= 9 ? <LangList /> : <div className="site-header-account__g">{langList}</div>}</>
  else if (screen === 'avatar') body = <>{back('Аватар')}<AvatarGrid onPick={() => setScreen('main')} /></>
  else body = <>
      <div className="site-header-account__me">
        {V6 ? <button type="button" className="lab-av-btn" aria-label="Сменить аватар" title="Сменить аватар" onClick={() => setDlg(true)}><Avatar src={av} size={32} radius={8} /><i><Icon name="swap" size={14} /></i></button>
          : <Avatar src={NEW ? av : img(ME.avatar)} size={32} radius={8} />}
        <span className="site-header-account__who"><b>{ME.nick}</b><small><Icon name="telegram" size={12} />Telegram</small></span>
        {NEW && !V6 && <button type="button" className="lab-change" aria-expanded={LV === 'v4' ? open === 'avatar' : undefined} onClick={change}>Сменить</button>}
      </div>
      {LV === 'v4' && open === 'avatar' && <AvatarGrid />}
      {!NO_PROFILE && <div className="site-header-account__g">
        <a className={'site-header-account__row' + (cur ? ' is-cur' : '')} href={href} onClick={onProfile} aria-current={cur ? 'page' : undefined}>
          <span>{t('common:nav.profile')}</span>
          {n > 0 && <b className="site-header-account__num" aria-label={t('common:nav.unread', { count: n })}>{n}</b>}
          <Icon name={cur ? 'check' : 'chevron-right'} size={14} />
        </a>
      </div>}
      <div className="site-header-account__h">{t('common:account.display')}</div>
      <div className="site-header-account__g">
        <Row id="site-header-tk" label={t('common:account.ticker')} on={p.ticker} set={(v) => setHeaderPrefs({ ticker: v })} />
        <Row id="site-header-spoil" label={t('common:account.spoil')} on={p.spoil} set={(v) => setHeaderPrefs({ spoil: v })} />
      </div>
      {!NEW && <><div className="site-header-account__h">{t('common:nav.lang')}</div><div className="site-header-account__g">{langList}</div></>}
      {LV === 'v3' && <div className="site-header-account__g lab-gap">
        <button type="button" className="site-header-account__row" onClick={() => setScreen('lang')}><span>{t('common:nav.lang')}</span><Flag src={flag(CUR[2])} /><small className="lab-val">{CUR[1]}</small><Icon name="chevron-right" size={14} /></button></div>}
      {LV === 'v4' && <div className="site-header-account__g lab-gap">
        <div className="site-header-account__row lab-seg"><span>{t('common:nav.lang')}</span>
          <Segment<Lang> size="xs" value={lang} onChange={(c) => c !== lang && setLang(c)} aria-label={t('common:nav.lang')} options={LANGS.map(([c, , , code]) => ({ value: code, label: c }))} /></div></div>}
      {LN >= 9 && <div className="site-header-account__g lab-gap">
        {LV === 'v9' ? <button type="button" className="site-header-account__row" onClick={() => setScreen('lang')}><span>{t('common:nav.lang')}</span><Flag src={flag(CUR[2])} /><small className="lab-val">{CUR[1]}</small><Icon name="chevron-right" size={14} /></button>
          : <Popover label={t('common:nav.lang')} align="start" side="left" className="lab-lang-pop" trigger={<button type="button" className="site-header-account__row"><span>{t('common:nav.lang')}</span><Flag src={flag(CUR[2])} /><small className="lab-val">{CUR[1]}</small><Icon name="chevron-down" size={14} /></button>}><LangList /></Popover>}
      </div>}
      {LV === 'v8' && LF === 'both' && <><div className="site-header-account__h">{t('common:nav.lang')}</div>
        <Segment<Lang> size="xs" fill className="lab-seg-full" value={lang} onChange={(c) => c !== lang && setLang(c)} aria-label={t('common:nav.lang')} options={LANGS.map(([c, l, f, code]) => langOpt(c, l, f, code))} /></>}
      {(LV === 'v7' || (LV === 'v8' && LF !== 'both')) && <div className="site-header-account__g lab-gap">
        <div className="site-header-account__row lab-seg"><span>{t('common:nav.lang')}</span>
          <Segment<Lang> size="xs" value={lang} onChange={(c) => c !== lang && setLang(c)} aria-label={t('common:nav.lang')} options={LANGS.map(([c, l, f, code]) => langOpt(c, l, f, code))} /></div></div>}
      {LV === 'v6' && <div className="site-header-account__g lab-gap">
        <button type="button" className="site-header-account__row" onClick={() => setLng(true)}><span>{t('common:nav.lang')}</span><Flag src={flag(CUR[2])} /><small className="lab-val">{CUR[1]}</small><Icon name="chevron-right" size={14} /></button></div>}
      {LV === 'v5' && <div className="site-header-account__g lab-gap">
        <button type="button" className="site-header-account__row" aria-expanded={open === 'lang'} onClick={() => setOpen(open === 'lang' ? '' : 'lang')}><span>{t('common:nav.lang')}</span><Flag src={flag(CUR[2])} /><small className="lab-val">{CUR[1]}</small><Icon name={open === 'lang' ? 'chevron-up' : 'chevron-down'} size={14} /></button>
        {open === 'lang' && LANGS.filter(([, , , code]) => code !== lang).map(([c, l, f, code]) => <button key={c} type="button" className="site-header-account__row lab-sub" onClick={() => setLang(code)}><Flag src={flag(f)} /><span>{l}</span></button>)}
      </div>}
      <div className="site-header-account__g site-header-account__g--out">
        <button type="button" className="site-header-account__row site-header-account__out" onClick={() => labViewer('guest')}><span>Выйти</span></button>
      </div>
    </>
  return (<>
    <Popover label={t('common:nav.profile')} align="end" className="site-header-account" trigger={trigger} onOpenChange={(o: boolean) => { if (!o) { setScreen('main'); setOpen('') } }}>{body}</Popover>
    {dlg && (V6 ? <LabDialog title="Аватар" done onClose={() => setDlg(false)}><AvatarGrid /></LabDialog> : <AvatarDialog onClose={() => setDlg(false)} />)}
    {lng && <LabDialog title={t('common:nav.lang')} onClose={() => setLng(false)}><div className="site-header-account__g">{langList}</div></LabDialog>}
  </>)
}

/** Гость (GS-009): серый аватар → меню: «Войти через Telegram» — главная кнопка, ниже — «Другой способ входа» (страница входа) */
function GuestMenu({ onLogin }: { onLogin?: () => void }) {
  return (
    <Popover label={t('common:nav.login')} align="end" className="site-header-account site-header-account--guest"
      trigger={<button type="button" className="site-header__prof site-header-avatar site-header-avatar--guest" aria-label={t('common:nav.login')}><Icon name="ph-player" size={20} /></button>}>
      <div className="site-header-account__hi"><b>Вы не вошли</b><span>Войдите, чтобы делать прогнозы и копить баллы</span></div>
      <Button variant="primary" size="m" spread iconStart="telegram" className="site-header-account__tg" onClick={() => { onLogin?.(); labViewer('in') }}>Войти через Telegram</Button>
      <a className="site-header-account__alt" href="../ui-pages/login-engine.html">Другой способ входа</a>
    </Popover>
  )
}
const Row = ({ id, label, on, set }: { id: string; label: string; on: boolean; set: (v: boolean) => void }) => (
  <div className="site-header-account__row" onClick={(e) => { if (!(e.target as HTMLElement).closest('.switch')) set(!on) }}>
    <span id={id}>{label}</span><Switch checked={on} onChange={set} labelledBy={id} />
  </div>
)
