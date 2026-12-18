/** Копия «О серии» v3 для лабы match-facts-draft: без «Превью серии» — его теги ушли в факты (319-4) */
import { Form } from '@/atoms/Form'
import { useState } from 'react'
import { EntityTag } from '@/atoms/EntityTag'
import { PlayerPhoto } from '@/atoms/PlayerPhoto'
import { Segment } from '@/atoms/Segment'
import { StatCompare, type CompareRow } from '@/engine/common/StatCompare'
import { SERIES_BY_STATE, SERIES_TIME, seriesMatch } from '@/match/data/series'
import { TeamLogo } from '@/atoms/TeamLogo'
import type { MatchState } from '@/match/state'
import { PERIODS, ROLE, perLabel, seriesStats, type HeroStat, type TeamStat } from '@/engine/match/SeriesStats/v3/data'
import '@/common/Table/Cell/index.css'   // сверка ДС 04.12: стили Cell — через index.css
import '@/engine/match/SeriesStats/v3/SeriesStats.css'   // сверка ДС 04.12: CSS прошлых версий слит сюда
import { t } from '@/i18n'

/** «О серии» v3 (17.12; созвон 17.12, блоки 10–11; лаба match-stats-trim v2 → map-tabs v8, дирижёр 17.12: «переносим»):
 *  321-6 — в середине сравнения игроков под никами нет названий команд (слева игрок левой команды, справа — правой);
 *  322-7 — в периоде нет «Патч 7.42» (патч старше месяца, «Месяц» его покрывает). Остальное — как v2. Откат — index.ts на v2. */
/** «О серии» v2 (26.11, лаба match-26 v48; созвон 26.11, 140-19, 138-17): блока начала матча (Top: время / счёт, карты) нет — это в шапке матча (MatchPageHeader v7);
 *  сверху — превью серии (SeriesPreview), дальше «Игроки» и «Команды». Отступы: между блоками 32, заголовок → содержимое 16; заголовки и строки — по линии 12 от края карточек.
 *  «О серии» v1 — во всех состояниях матча (дирижёр 24.11: «должна быть всегда такой») (задача 96-1, начальник 24.11: «статистику игроков и команды — как у Sentry Bot»; лаба match-series-stats v19, дирижёр 24.11: «переносим»).
 *  Сверху — Top: начало матча / счёт, ниже два блока: «Игроки» (пятёрки с 4 лучшими героями, по клику на строку в середине — сравнение пары на этой позиции)
 *  и «Команды» (форма точками, 6 лучших героев, 11 цифр). Период — справа от «Игроков», общий для обоих блоков.
 *  Команда, игрок (с ролью) и герой — теги (EntityTag); середина — StatCompare. ‼️ Цифры и герои — пример (data.ts). */
export type SeriesStatsProps = { state: MatchState }

/** индекс «Патч 7.42» в PERIODS (data v2) — в v3 его нет; номера остальных — как были, данные берут их же */
const PATCH = 1

const pc = (v: number) => v + '%', f1 = (v: number) => v.toFixed(1), k1 = (v: number) => v.toFixed(1) + 'K'
const mmss = (s: number) => Math.floor(s / 60) + ':' + String(Math.round(s % 60)).padStart(2, '0')
const time = SERIES_TIME.match(/\d{1,2}:\d{2}/)?.[0] ?? SERIES_TIME

const TeamForm = ({ t: tm }: { t: TeamStat }) => <Form res={tm.form.map((w) => (w ? 'w' : 'l'))} className="series-stats__form" label={t('match:stats.last5', { list: tm.form.map((w) => (w ? t('match:stats.win') : t('match:stats.loss'))).join(', ') })} />   // атом «Форма» (сверка ДС 07.12)
const Hero = ({ h }: { h: HeroStat }) => (
  <span className="series-stats__h"><EntityTag kind="hero" id={h.hero} label="" className="series-stats__hicon" /><span><b className="num">{h.games}</b><i className="num">{h.win}%</i></span></span>
)

/** Сверху — один блок во всех состояниях (лаба match-series-stats v25–v28, дирижёр 24.11: «единообразно», «на чёрном», «переноси»):
 *  мелкая строка («Начало матча · через 23 мин» / «● Идёт · Map 3 · 33′» — точка фиолетовая, как в шапке / «Матч завершён · Bo3»)
 *  · крупно команды по краям, между ними время или счёт (проигравшая после матча тише) · мелкая строка (до драфта — подпись, дальше — карты: кто взял, какая идёт). Без рамки и подложки. */
export function SeriesStats({ state }: SeriesStatsProps) {
  const [per, setPer] = useState(2), [pos, setPos] = useState(0)
  const [A, B] = seriesStats(state, per), a = A.players[pos], b = B.players[pos], label = perLabel(per)
  const prows: CompareRow[] = [{ label: t('match:stats.wins'), a: a.m.win, b: b.m.win, format: pc }, { label: t('match:stats.maps'), a: a.m.maps, b: b.m.maps }, { label: t('match:stats.kills'), a: a.m.k, b: b.m.k, format: f1 },
    { label: t('match:stats.deaths'), a: a.m.d, b: b.m.d, format: f1, low: true }, { label: t('match:stats.assists'), a: a.m.a, b: b.m.a, format: f1 }, { label: t('match:stats.kp'), a: a.m.kp, b: b.m.kp, format: pc },
    { label: 'GPM', a: a.m.gpm, b: b.m.gpm }, { label: 'XPM', a: a.m.xpm, b: b.m.xpm }, { label: t('match:stats.damage'), a: a.m.dmg, b: b.m.dmg, format: k1 }]
  const x = A.t, y = B.t
  const trows: CompareRow[] = [{ label: t('match:stats.wins'), a: x.win, b: y.win, format: pc }, { label: t('match:stats.maps'), a: x.maps, b: y.maps }, { label: t('match:stats.kills'), a: x.k, b: y.k, format: f1 },
    { label: t('match:stats.deaths'), a: x.d, b: y.d, format: f1, low: true }, { label: t('match:stats.firstBlood'), a: x.fb, b: y.fb, format: pc }, { label: t('match:stats.race10'), a: x.r10, b: y.r10, format: pc },
    { label: t('match:stats.firstTower'), a: x.ft, b: y.ft, format: pc }, { label: t('match:stats.firstRosh'), a: x.rosh, b: y.rosh, format: pc }, { label: t('match:stats.winAfterFb'), a: x.wfb, b: y.wfb, format: pc },
    { label: t('match:stats.winAfter10'), a: x.w10, b: y.w10, format: pc }, { label: t('match:stats.duration'), a: x.len, b: y.len, format: mmss, low: true }]

  const players = (tm: TeamStat) => (
    <div className="series-stats__card">
      <div className="series-stats__header"><EntityTag kind="team" id={tm.team} /></div>
      {tm.players.map((p, i) => (
        <div key={p.player} className={'series-stats__row' + (i === pos ? ' is-on' : '')} onClick={() => setPos(i)}>
          <span className="series-stats__p"><EntityTag kind="player" id={p.player} label={<b className="series-stats__nick">{p.nick}</b>} end={<span className="series-stats__role">{ROLE[i]}</span>} pic={<PlayerPhoto player={p.player} size={30} radius={15} pos={p.pos} />} /></span>
          {p.heroes.map((h) => <Hero key={h.hero} h={h} />)}
        </div>
      ))}
    </div>
  )
  const team = (tm: TeamStat) => (
    <div className="series-stats__card">
      <div className="series-stats__header"><EntityTag kind="team" id={tm.team} /><TeamForm t={tm} /></div>
      <div className="series-stats__cap"><small>{t('match:stats.bestHeroes', { per: label })}</small><small>{t('match:stats.mapsCol')}</small><small>{t('match:stats.winsCol')}</small></div>
      {tm.best.map((h) => <div key={h.hero} className="series-stats__hero"><EntityTag kind="hero" id={h.hero} /><b className="num">{h.games}</b><b className="num is-w">{h.win}%</b></div>)}
    </div>
  )

  return (
    <div className="series-stats">
      <div className="series-stats__h3 fd-first"><h3>{t('match:stats.players')}</h3><Segment size="sm" className="series-stats__per" value={per} onChange={setPer} options={PERIODS.map((l, i) => ({ value: i, label: l })).filter((o) => o.value !== PATCH)} aria-label={t('match:stats.period')} /></div>
      <div className="series-stats__grid">
        {players(A)}
        <div className="series-stats__card series-stats__mid">
          <StatCompare rows={prows} head={<><span className="series-stats__vs"><b>{a.nick}</b></span><em>{ROLE[pos]}</em><span className="series-stats__vs is-b"><b>{b.nick}</b></span></>} />
        </div>
        {players(B)}
      </div>
      <div className="series-stats__h3"><h3>{t('match:stats.teams')}</h3></div>
      <div className="series-stats__grid">
        {team(A)}
        <div className="series-stats__card series-stats__mid"><StatCompare rows={trows} /></div>
        {team(B)}
      </div>
    </div>
  )
}
