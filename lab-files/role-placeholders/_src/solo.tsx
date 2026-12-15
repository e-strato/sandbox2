/** Лаба role-placeholders — версии без страницы (дирижёр 15.12: «карточками, и чтобы было понятно правило»):
 *  одна карточка LiveCard v3 (копия лабы: у игрока без фото — голова персонажа его позиции, без круга) с правилом строкой над ней, или большие аватары.
 *  Карточка — мок GoatScout «до матча по расписанию», команды и игроки подменены настоящими из базы лабы; тон головы — html[data-rp-tone]. */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import './solo.css'
import { gsSeries } from '@/data/fixtures/goatscout'
import { img } from '@/data/db'
import type { RosterSlot, SeriesView } from '@/engine/schedule/model'
import { LiveCard } from '@/engine/schedule/LiveCard/v3/LiveCard'

type DbP = { id: string; nick: string; team?: string; role?: unknown; photo?: string; face?: boolean }
type DbT = { name: string; logo?: string }
const DBD = (window as unknown as { DB_DATA?: { players: Record<string, DbP>; teams: Record<string, DbT> } }).DB_DATA

/** Карточка на настоящих командах: Team Spirit — PARIVISION, игроки по позициям из базы. Фото — только настоящее фото лица (face в базе); у остальных фото нет
 *  (картинки Steam — не фото, похожи на арт и путают правило) — там голова персонажа */
const TEAMS = ['team-spirit', 'parivision']
/** У PARIVISION позиции 4 и 5 ещё без игрока — случай «не назначен» */
const OPEN: Record<string, number[]> = { parivision: [4, 5] }
function realSeries(s: SeriesView): SeriesView {
  if (!DBD) return s
  const P = Object.values(DBD.players)
  const team = (id: string) => ({ id, name: DBD.teams[id]?.name ?? id, logo: img(DBD.teams[id]?.logo) ?? null })
  const value: RosterSlot[] = TEAMS.flatMap((t) => [1, 2, 3, 4, 5].filter((pos) => !OPEN[t]?.includes(pos)).map((pos) => {
    const p = P.find((x) => x.team === t && Number(x.role) === pos)!
    return { team: t, slot: pos, confirmed: { known: true, value: true }, sub: null,
      // id не из базы: иначе карточка сама подтянет картинку Steam по id, и «нет фото» не будет видно
      player: { id: 'rp-' + p.id, nick: p.nick, photo: p.face ? (img(p.photo) ?? null) : null } }
  }))
  return { ...s, teams: [{ known: true, value: team(TEAMS[0]) }, { known: true, value: team(TEAMS[1]) }], roster: { known: true, value } }
}

const RULE_TEXT: Record<string, string> = {
  photo: 'Правило А: голова персонажа — у игрока без фото. Игрок не назначен (PARIVISION 4, 5) — серый значок.',
  slot: 'Правило Б: голова персонажа — на позиции, где игрок ещё не назначен (PARIVISION 4, 5). Игрок без фото — серый значок.',
}
const POS = ['Carry', 'Mid', 'Offlane', 'Soft support', 'Hard support']
const pic = (p: string) => new URL(`../_img/${p}`, location.href).href

function Solo({ mode }: { mode: string }) {
  if (mode === 'big') return <div className="rp-big">{POS.map((p, i) => <div key={p} className="rp-big__it">
    <img className="rp-big__img" src={pic(`big-codex/${i + 1}.webp`)} alt={p} />
    <div className="rp-big__cap"><img className="rp-big__small" src={pic(`codex/${i + 1}.webp`)} alt="" /><span>{i + 1}</span><span className="rp-big__pos">{p}</span></div>
  </div>)}</div>
  const { s, now, timezone, status } = gsSeries('scheduled')
  if (!s) return null
  return <div className="rp-card">
    <div className="rp-card__rule">{RULE_TEXT[(window as unknown as { RP_RULE?: string }).RP_RULE ?? 'photo']}</div>
    <LiveCard s={realSeries(s)} now={now} timezone={timezone} status={status} onRetry={() => {}} />
  </div>
}

export function mount(mode: string) { createRoot(document.getElementById('root')!).render(<div className="rp-solo"><Solo mode={mode} /></div>) }
