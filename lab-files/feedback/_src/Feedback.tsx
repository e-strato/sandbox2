/** Форма отзыва — одна на все три варианта; отличаются вход и место. Атомы продукта: Segment, Button, MenuRow, SidePanel. Поля ввода в ui/ нет — здесь черновое. */
import { useEffect, useState } from 'react'
import { Button } from '@/atoms/Button'
import { EmptyState } from '@/atoms/EmptyState'
import { MenuGroup, MenuRow } from '@/atoms/MenuList'
import { Segment } from '@/atoms/Segment'
import { SidePanel } from '@/engine/common/SidePanel'
import { again, bodyOf, closeFb, edit, openFb, send, SHOW, useFb, V, type Kind } from './store'

const KIND: { value: Kind; label: string; hint: string }[] = [
  { value: 'data', label: 'Ошибка', hint: 'Что не так? Например: счёт второй карты неверный' },
  { value: 'ux', label: 'Неудобно', hint: 'Что мешает? Например: не нашёл состав команды' },
  { value: 'idea', label: 'Идея', hint: 'Чего не хватает?' }]

export function FeedbackForm() {
  const s = useFb(), busy = s.status === 'sending', hint = KIND.find((k) => k.value === s.kind)!.hint
  if (s.status === 'done') return <div className="fb-form" role="status">
    <EmptyState title="Спасибо, отзыв получили" hint="Прочитаем и исправим" />
    <div className="fb-form__row"><Button variant="secondary" size="m" onClick={again}>Написать ещё</Button><Button variant="primary" size="m" onClick={closeFb}>Закрыть</Button></div>
  </div>
  return <form className="fb-form" onSubmit={(e) => { e.preventDefault(); send() }}>
    <Segment<Kind> fill aria-label="О чём отзыв" options={KIND} value={s.kind} onChange={(kind) => edit({ kind })} />
    <textarea className="fb-form__text" autoFocus rows={5} maxLength={1000} disabled={busy} aria-label="Текст отзыва" placeholder={hint} value={s.text} onChange={(e) => edit({ text: e.target.value })} />
    {s.ctx && <MenuGroup className="fb-form__ctx"><MenuRow end="switch" checked={s.attach} onChange={(attach) => edit({ attach })}
      label={<span className="fb-form__what"><b>Приложить матч</b><small>{[s.block, s.ctx.title, s.ctx.map].filter(Boolean).join(' · ')}</small></span>} /></MenuGroup>}
    {s.shot && <MenuGroup className="fb-form__ctx">{s.shot === 'fail' ? <MenuRow label="Снимок не получился" disabled="без него" />
      : <MenuRow end="switch" checked={s.withShot} onChange={(withShot) => edit({ withShot })} label={<span className="fb-form__what"><b>Приложить снимок экрана</b></span>} />}
      {s.withShot && s.shot !== 'fail' && <div className={'fb-form__shot' + (s.shot === 'wait' ? ' is-wait' : '')}>{s.shot === 'wait' ? 'Снимаем экран…' : <img src={s.shot.url} alt="Снимок экрана, который уйдёт с отзывом" />}</div>}</MenuGroup>}
    {s.status === 'error' && <p className="fb-form__err" role="alert">Не отправилось. Текст сохранён</p>}
    <Button variant="primary" size="m" type="submit" disabled={busy || !s.text.trim() || (s.withShot && s.shot === 'wait')}>{busy ? 'Отправляем…' : s.status === 'error' ? 'Повторить' : 'Отправить'}</Button>
    {SHOW && <pre className="fb-form__json">{JSON.stringify(bodyOf(s), null, 1)}</pre>}
  </form>
}

/** v1 и v3: форма на месте правой колонки, матч остаётся виден */
export const FeedbackPanel = () => <SidePanel title="Написать нам" sub="Читает команда GoatScout" label="Написать нам" onClose={closeFb}><FeedbackForm /></SidePanel>

/** v1: вход — карточка в конце правой колонки */
export const FeedbackCard = () => <section className="fb-card"><span><b>Нашли ошибку?</b><small>Напишите, матч приложим сами</small></span>
  <Button className="fb-hint" variant="secondary" size="s" onClick={() => openFb()}>Написать</Button></section>

/** v2: вход — кнопка в углу, на любой странице; форма открывается над ней */
export function FeedbackFloat() {
  const s = useFb()
  return <div className="fb-float">
    {s.open && <div className="fb-float__box"><SidePanel title="Написать нам" sub="Читает команда GoatScout" label="Написать нам" onClose={closeFb}><FeedbackForm /></SidePanel></div>}
    {!s.open && <Button className="fb-hint" variant="primary" size="l" iconStart="chat" onClick={() => openFb()}>Отзыв</Button>}
  </div>
}

/** Виды кнопки: v4, v5 — круг 40 · v6 — прозрачный круг 32 · v7 — круг, при наведении выезжает слово · v8 — пилюля со словом · v9 — закладка на краю экрана · v10 — квадрат с флажком, как кнопки виджетов
 *  v11–v13 — пилюля v8 с цветом: значок · лёгкая заливка · заливка и обводка */
function Fab() {
  const p = { title: 'Написать нам', 'aria-label': 'Написать нам', onClick: () => openFb() }
  if (V === 'v6') return <Button {...p} className="fb-hint fb-b6" variant="ghost" size="s" icon="chat" iconOnly />
  if (V === 'v7') return <Button {...p} className="fb-hint fb-b7" variant="secondary" size="m" iconStart="chat"><span className="fb-b7__t">Отзыв</span></Button>
  if (['v8', 'v11', 'v12', 'v13'].includes(V)) return <Button {...p} className="fb-hint fb-b8" variant="secondary" size="s" iconStart="chat">Отзыв</Button>
  if (V === 'v9') return <Button {...p} className="fb-hint fb-b9" variant="secondary" size="s">Отзыв</Button>
  if (V === 'v10') return <Button {...p} className="fb-hint fb-b10" variant="secondary" size="s" icon="flag" iconOnly />
  return <Button {...p} className="fb-hint fb-fab" variant="secondary" size="m" icon="chat" iconOnly />
}

/** v4: та же кнопка, но маленькая и тихая; стоит над всем приложением — на каждой странице */
export function FeedbackFab() {
  const s = useFb()
  return <div className="fb-float fb-float--s">
    {s.open ? <div className="fb-float__box"><FeedbackPanel /></div>
      : <Fab />}
  </div>
}

/** v3: вход — флажок в углу блока, на который навели; блок уходит вместе с отзывом */
const BLOCKS: [string, string][] = [['.match-cover', 'Шапка матча'], ['.map__stage', 'График золота'], ['.map-teams, .engine-map-teams', 'Составы'], ['.event-log', 'События'], ['.engine-predictions', 'Прогнозы'], ['.mvp', 'MVP'], ['.series-stats, .engine-series-stats', 'О серии']]
export function FeedbackFlags() {
  const s = useFb()
  const [at, setAt] = useState<{ x: number; y: number; name: string; el: Element } | null>(null)
  useEffect(() => {
    const over = (e: Event) => {
      const t = e.target as Element; if (t.closest?.('.fb-flag')) return
      for (const [q, name] of BLOCKS) { const el = t.closest?.(q); if (el) { const r = el.getBoundingClientRect(); setAt({ x: r.left + r.width / 2, y: Math.max(r.top, 72), name, el }); return } }
      setAt(null)
    }
    const off = () => setAt(null)
    addEventListener('pointerover', over); addEventListener('scroll', off, { passive: true })
    return () => { removeEventListener('pointerover', over); removeEventListener('scroll', off) }
  }, [])
  return !s.open && at && <div className="fb-flag" style={{ left: at.x, top: at.y }}><Button className="fb-hint" variant="secondary" size="s" iconStart="flag" onClick={() => { openFb({ block: at.name }); setAt(null) }}>Ошибка здесь?</Button></div>
}
export const inSide = V === 'v1' || V === 'v3'
