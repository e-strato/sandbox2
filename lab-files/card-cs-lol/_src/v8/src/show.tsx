/** Общая страница примеров: карточки группами, связь — плашкой страницы FeedBar, как на «Матчах» */
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import './lab.css'
import { EmptyState } from '@/atoms/EmptyState'
import { FeedBar } from '@/engine/common/FeedBar'
import { LiveCard } from '@/engine/schedule/LiveCard'
import type { SeriesView } from '@/engine/schedule/model'

export type Card = { t: string; feed?: 'stale' | 'offline'; empty?: boolean; s?: SeriesView; now: number; timezone: string; status: 'ready' | 'loading' | 'error' }
/** учебный текст снимка GoatScout — по-русски */
const ruText = (s: SeriesView): SeriesView => (s.phase.kind === 'forfeit' || s.phase.kind === 'cancelled') && s.phase.reason.known && s.phase.reason.value.startsWith('Synthetic') ? { ...s, phase: { ...s.phase, reason: { known: true, value: 'Решение администрации турнира' } } } : s
/** одна карточка примера; нажатие открывает серию в прототипе (кнопки и раскрытия — своё) */
export function Cell({ c, series }: { c: Card; series: string }) {
  const open = () => window.open('../../ui-pages/app.html#/match/' + encodeURIComponent(series), '_blank')
  return <>{c.feed && <FeedBar feed={{ kind: c.feed, observedAt: { known: true, value: new Date(c.now).toISOString() }, errorCode: null }} timezone={c.timezone} onRetry={() => {}} />}
    {c.empty ? <div className="lab8__empty"><EmptyState size="lg" title="Матчей нет" /></div>
      : <div onClick={(e) => { if (c.s && !(e.target as HTMLElement).closest('button, a, [role=dialog]') && (e.currentTarget as HTMLElement).contains(e.target as Node)) open() }}><LiveCard s={c.s && ruText(c.s)} now={c.now} timezone={c.timezone} status={c.status} onRetry={() => {}} /></div>}</>
}
export const Groups = ({ groups, series }: { groups: { h: string; cards: Card[] }[]; series: string }) => <>{groups.map((g) => <section key={g.h} className="lab8__g"><h2>{g.h}</h2>
  {g.cards.map((c) => <div key={c.t} className="lab8__it"><h3>{c.t}</h3><Cell c={c} series={series} /></div>)}</section>)}</>
export const mount = (x: ReactNode) => createRoot(document.getElementById('root')!).render(x)
export function show(groups: { h: string; cards: Card[] }[], series: string) { mount(<div className="lab8"><Groups groups={groups} series={series} /></div>) }
