/** ЛАБА tournament-formats v11 (дирижёр 17.12: «сегмент — внутри шапки, как на странице матча, чтобы не улетал»): копия PageCover v2 + слот nav —
 *  сегмент разделов в строке обложки перед «О …»; обложка прилипает и сжимается — сегмент остаётся на виду. */
import { Fragment, isValidElement, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Button } from '@/atoms/Button'
import { Breadcrumbs } from '@/atoms/Breadcrumbs'
import { EntityTag } from '@/atoms/EntityTag'
import { Popover } from '@/atoms/Popover'
import { PhIcon } from '@/engine/common/PageHeader'
import { siteHeadH } from '@/engine/common/useSideSticky'
import '@/engine/common/PageHeader/index.css'   // сверка ДС 04.12: стили PageHeader — через index.css
import './PageCover.css'   // сверка ДС 04.12: CSS прошлых версий слит сюда

export type CoverKv = { k: string; v: ReactNode }
export type PageCoverProps = {
  /** Хлебные крошки — над обложкой, уходят при прокрутке */
  crumbs: string[]
  /** Картинка: лого / фото — слева, она же размыта фоном. У героя (art) — арт во весь рост слева без рамки */
  pic?: string
  /** Фото игрока — кругом */
  round?: boolean
  art?: boolean
  /** Значок перед названием — атомом (герой — HeroIcon look="icon"), сверка ДС 04.12 */
  icon?: ReactNode
  /** Класс на обложку (герой — цвет атрибута: is-str, is-agi, is-int, is-all) */
  cls?: string
  /** Первая строка — только название */
  title: ReactNode
  /** Рядом с названием — тег команды, тир турнира */
  tags?: ReactNode
  /** Вторая строка — до 3 ярлыков: первым главное (место на турнире, команда, ранг, статус, атрибут), дальше 2 факта. Тег (EntityTag) — сам по себе, без ярлыка вокруг */
  chips: ReactNode[]
  /** Плитки под обложкой: первая — главная цифра, крупнее */
  /** v2 (дирижёр 02.12: «пока на всех страницах уберём этот блок»): плитки под обложкой не выводим; данные страницы ещё передают — для будущего виджета цифр (лаба cover-tiles, Claude-B) */
  tiles?: CoverKv[]
  /** Кнопка «О …» со всплывашкой */
  about: { label: string; body: ReactNode }
  /** Сегмент разделов страницы (якоря) — в строке обложки перед «О …», прилипает вместе с ней (лаба v11) */
  nav?: ReactNode
}
const D = 140

/** Шапка-обложка страницы движка v1 (лаба page-banner v22, задача 154-33; созвон 26.11, блок 52 «при заходе крупнее, при прокрутке меньше»; дирижёр 26.11 «переносим в продукт»).
 *  При заходе — обложка 140: фон — та же картинка, сильно размытая и затемнённая (у каждой страницы свой цвет); слева лого / фото 72 (герой — арт без рамки),
 *  первая строка — только название (+ тег / тир / иконка), вторая — до 3 ярлыков высотой 26; справа «О …». Под обложкой — плитки с цифрами (24, главная 26).
 *  Прокрутка: обложка доходит до шапки сайта, прилипает и за 140 px плавно сжимается до обычной прилипшей шапки (60: лого 36, имя 20, ярлыки и плитки складываются,
 *  фон — как у прилипшей PageHeader v6, тень). Высоту, на которую сжалась, добирает отступ снизу — страница не прыгает. React на прокрутке не перерисовывается — только --p.
 *  Низ прилипшей обложки пишет в --page-head-bottom (под ним липнут шапки таблиц, как у PageHeader v6). */
export function PageCover(p: PageCoverProps) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const R = document.documentElement
    const set = (x: number) => el.style.setProperty('--p', String(x))
    // высоты — один раз: сжатая обложка (низ прилипшей шапки) и разница полной и сжатой (её добирает отступ снизу)
    set(1); const h1 = el.querySelector<HTMLElement>('.page-cover-card')!.offsetHeight, hc = el.offsetHeight
    set(0); const h0 = el.offsetHeight
    el.style.setProperty('--dh', h0 - hc + 'px')
    R.style.setProperty('--page-head-bottom', siteHeadH() - 1 + h1 + 'px')
    const top0 = el.getBoundingClientRect().top + window.scrollY
    const f = () => { const x = Math.max(0, Math.min(1, (window.scrollY - (top0 - siteHeadH())) / D)); set(x); el.classList.toggle('is-stuck', x > 0) }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => { window.removeEventListener('scroll', f); R.style.removeProperty('--page-head-bottom') }
  }, [])
  return (<>
    <Breadcrumbs className="page-header-crumbs page-header-crumbs" items={p.crumbs.map((label) => ({ label }))} />
    <section ref={ref} className={'page-cover' + (p.round ? ' page-cover--round' : '') + (p.art ? ' page-cover--art' : '') + (p.cls ? ' ' + p.cls : '')}>
      <div className="page-cover-card">
        {p.pic && <div className="page-cover-blur"><img src={p.pic} alt="" /></div>}
        {p.art && p.pic && <div className="page-cover-art"><img src={p.pic} alt="" /></div>}
        <div className="page-cover-row">
          {p.pic && !p.art && <img className="page-cover-logo" src={p.pic} alt="" />}
          <div className="page-cover-id">
            <div className="page-cover-top"><h1>{p.icon && <span className="page-cover-icw">{p.icon}</span>}{p.title}</h1>{p.tags}</div>
            <div className="page-cover-chips">{p.chips.filter(Boolean).slice(0, 3).map((x, i) => isValidElement(x) && x.type === EntityTag ? <Fragment key={i}>{x}</Fragment> : <span key={i} className="page-cover-chip">{x}</span>)}</div>
          </div>
          {p.nav && <div className="page-cover-nav">{p.nav}</div>}
          <Popover label={p.about.label} align="end" className="page-header-pop page-header-pop--about" trigger={<Button iconStart="info-outline">{p.about.label}</Button>}>{p.about.body}</Popover>
        </div>
      </div>
    </section>
  </>)
}

/** Ярлыки второй строки — общие куски */
export const CoverFlag = ({ src, text }: { src?: string; text: string }) => <span className="page-cover-flag">{src && <img src={src} alt="" />}{text}</span>
export const CoverDot = ({ text, cls }: { text: string; cls?: string }) => <span className={'page-cover-dot ' + (cls ?? '')}><i />{text}</span>
/** Регион → флаг (пока только Европа — флаг ЕС) */
export const regionFlag = (region: string, img: (p: string) => string | undefined) => (/Европ/.test(region) ? img('_db/img/flags/eu.png') : undefined)
