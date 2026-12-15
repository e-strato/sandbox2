/** Лаба match-crumbs: копия Breadcrumbs v2 — подпись крошки может быть разметкой (дата моноширинным в варианте v6, v7). */
import './Breadcrumbs.css'
import { t } from '@/i18n'

export type Crumb = { label: string | import('react').ReactNode; href?: string }
export type BreadcrumbsProps = {
  /** Путь до текущей страницы; последний пункт — текущая страница, без ссылки */
  items: Crumb[]
  /** Разделитель: › (по умолчанию) или / */
  separator?: '›' | '/'
  className?: string
}

/** Хлебные крошки (23.11, вынесены из шапки страницы PageHeader v4): «Турниры › The International 2026 › PARIVISION — Team Spirit».
 *  Ссылки — тусклые, при наведении светлее; текущая — светлая, aria-current="page", обрезается многоточием.
 *  v2 (01.12, лаба block-pads v21): текущая — кнопка «Наверх»: страница плавно прокручивается к началу (крошки на страницах движка липнут и видны всегда).
 *  02.12 (дирижёр): крошек нет (items пустой) — место под них всё равно держим: пустая строка той же высоты, раскладка и линия прилипания как у всех. */
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

export function Breadcrumbs({ items, separator = '›', className }: BreadcrumbsProps) {
  return (
    <nav className={'crumbs' + (items.length ? '' : ' crumbs--empty') + (className ? ' ' + className : '')} aria-label={t('common:crumbs.aria')} aria-hidden={items.length ? undefined : true}>
      {items.map((c, i) => i < items.length - 1
        ? <span key={i}>{i > 0 && <i aria-hidden="true">{separator}</i>}<a href={c.href ?? '#'}>{c.label}</a></span>
        : <span key={i}>{i > 0 && <i aria-hidden="true">{separator}</i>}<b aria-current="page" role="button" tabIndex={0} title={t('common:crumbs.top')} onClick={toTop} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toTop() } }}>{c.label}</b></span>)}
    </nav>
  )
}
