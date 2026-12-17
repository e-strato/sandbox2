import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Avatar, avatarInfo } from '@/atoms/Avatar'
import './EntityTag.css'

/** Тег сущности v3 (дирижёр 03.12): шрифт, поля и картинку задаёт сам тег по размеру S/M/L, как в Figma — место их не перебивает; inline — тег внутри текста (стиль текста вокруг — значением, 08.12), без картинки — noPic, только картинка — label="". v2 — картинка через Avatar. Был v1 (лаба entity-tags v15, дирижёр 20.11; задача 62-2): команда, игрок, турнир или герой — картинка слева + название,
 *  весь тег — ссылка на страницу. Один на весь продукт, меняется только размер. Данные — из единой базы (DB.team / player / tour / hero). */
export type EntityKind = 'team' | 'player' | 'tour' | 'hero'
/** s — 16 (таблица, сетка, текст) · m — 18 (базовый) · l — 22 (заголовок страницы) · xl — 24, шрифт subtitle-1 (команда в карточке матча, 09.12) */
export type EntitySize = 's' | 'm' | 'l' | 'xl'

/** Куда ведёт тег: страница задаёт один раз (EntityHrefProvider); нет страницы — undefined (тег остаётся тегом, без перехода) */
export type EntityHref = (kind: EntityKind, id: string | number) => string | undefined
const HrefCtx = createContext<EntityHref>(() => undefined)
/** Адрес сущности из EntityHrefProvider — для ссылок не-тегом (крошки) */
export const useEntityHref = () => useContext(HrefCtx)
export const EntityHrefProvider = ({ value, children }: { value: EntityHref; children: ReactNode }) => <HrefCtx.Provider value={value}>{children}</HrefCtx.Provider>

export type EntityTagProps = {
  kind: EntityKind
  /** id, имя или тег — как в базе */
  id: string | number
  size?: EntitySize
  /** Подпись вместо названия из базы (короткое имя, тег команды, подпись с ролью) */
  label?: ReactNode
  /** Справа от названия: место, счёт, позиция, стадия — серым, картинки 12 */
  end?: ReactNode
  /** Своя картинка вместо картинки из базы (фото с позицией в составе) */
  pic?: ReactNode
  /** Своя ссылка; по умолчанию — из EntityHrefProvider */
  href?: string
  /** Без ссылки: сущность этой же страницы или тег внутри карточки-ссылки */
  plain?: boolean
  /** Тише: проигравшая команда, выбывший игрок */
  muted?: boolean
  /** Выбран / под курсором строки — имя цветом текста (сверка ДС 07.12) */
  active?: boolean
  /** Имя — строкой из нескольких частей (ник + флаг): true — в ряд, 'free' — в ряд и без обрезки (сверка ДС 07.12) */
  nameRow?: boolean | 'free'
  /** Тег внутри текста — стиль текста вокруг (дирижёр 08.12: шрифт не наследуется, задаётся явно): body-2 — заголовок новости, subtitle-2 — вопрос прогноза, caption-1-medium — «Мои ответы» */
  inline?: 'body-2' | 'subtitle-2' | 'caption-1-medium'
  /** Без картинки — только название (подписи игроков под героями) */
  noPic?: boolean
  /** Сторона под картинкой — прямая черта цветом стороны: radiant / dire (лента событий матча). Дирижёр 04.12 */
  side?: 'radiant' | 'dire'
  /** Точка статуса вместо картинки: ok — зелёная (игрок подтверждён на серию), wait — серая; title — подсказка (карточка матча, созвон 09.12, 239) */
  dot?: { ok: boolean; title?: string }
  /** Игрок: позиция 1–5 — какая голова персонажа без фото (лаба v36–v37) */
  pos?: number
  className?: string
}

type Info = { name: string; pic?: string }

/** Имя и картинка сущности — из Avatar (одна точка на весь продукт) */
export function entityInfo(kind: EntityKind, id: string | number): Info {
  const i = avatarInfo(kind, id)
  return { name: i.name, pic: i.pic }
}

/** Оттенок плашки команды — основной цвет её лого: средний из насыщенных непрозрачных пикселей; белое и серое лого — без оттенка */
const TINT = new Map<string, string | null>()
function useTint(src?: string, on?: boolean) {
  const [c, setC] = useState<string | null>(src ? TINT.get(src) ?? null : null)
  useEffect(() => {
    if (!on || !src) return
    if (TINT.has(src)) { setC(TINT.get(src) ?? null); return }
    const im = new Image(); im.crossOrigin = 'anonymous'
    im.onload = () => {
      try {
        const n = 24, cv = document.createElement('canvas'); cv.width = cv.height = n
        const x = cv.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0, n, n)
        const d = x.getImageData(0, 0, n, n).data; let r = 0, g = 0, b = 0, k = 0
        for (let i = 0; i < d.length; i += 4) { const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2])
          if (d[i + 3] > 160 && mx - mn > 48 && mx > 60) { r += d[i]; g += d[i + 1]; b += d[i + 2]; k++ } }
        const v = k > 12 ? `rgb(${Math.round(r / k)} ${Math.round(g / k)} ${Math.round(b / k)})` : null
        TINT.set(src, v); setC(v)
      } catch { TINT.set(src, null) }
    }
    im.src = src
  }, [src, on])
  return c
}

export function EntityTag({ kind, id, size = 'm', label, end, pic: own, href, plain, muted, active, nameRow, inline, noPic, side, dot, pos, className }: EntityTagProps) {
  const ctx = useContext(HrefCtx)
  const i = entityInfo(kind, id)
  const tint = useTint(i.pic, kind === 'team' && !own)
  const cls = ['entity-tag', `entity-tag--${size}`, `entity-tag--${kind}`, tint && 'entity-tag--tint', plain && 'entity-tag--plain', muted && 'entity-tag--muted', active && 'entity-tag--active', nameRow && 'entity-tag--row', nameRow === 'free' && 'entity-tag--free', inline && 'entity-tag--inline', inline && `entity-tag--in-${inline}`, noPic && 'entity-tag--text', side && 'entity-tag--side etag--side-' + side, label === '' && 'entity-tag--icon', className].filter(Boolean).join(' ')
  const st = tint ? ({ '--etag-tc': tint } as CSSProperties) : undefined
  const pic = noPic ? null : dot ? <i className={'entity-tag__dot' + (dot.ok ? ' is-ok' : '')} title={dot.title} />
    : own ? <span className="entity-tag__pic entity-tag__pic--own">{own}</span>
    : <Avatar kind={kind} id={id} pos={pos} fallback="icon" alt="" className={'entity-tag__pic' + (i.pic || kind === 'player' ? '' : ' entity-tag__pic--none')} />
  const body = <>{pic}{label !== '' && <span className="entity-tag__name">{label ?? i.name}</span>}{end != null && <span className="entity-tag__end">{end}</span>}</>
  if (plain) return <span className={cls} style={st}>{body}</span>
  const to = href ?? ctx(kind, id)
  // клик по тегу в строке-кнопке или карточке не должен раскрывать строку / открывать карточку
  return <a className={cls} style={st} href={to} title={i.name} onClick={(e) => e.stopPropagation()}>{body}</a>
}
