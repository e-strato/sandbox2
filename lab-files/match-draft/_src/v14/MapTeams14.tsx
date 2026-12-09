/** Лаба match-draft v14: копия движка MapTeams v3 (ui только читаем). Отличие одно — драфт готов (useDraftDone) — у игроков встают герои (как v13). */
/** Блок команд движка v3 (09.12, лаба «Матч Доты — мёртвые игроки» v8): как v2, тик золота, рост счёта убийств и гибель героя — одной вспышкой (атом Flash); погибший без рамки, тише.
 *  v2 (30.11, лаба match-draft v9 «Стандартный драфт», 183-16): как v1, до драфта и в драфте у игроков — позиция (ник известен — позиция известна). */
import { useEffect, useState, type MouseEvent } from 'react'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Kda } from '@/atoms/Kda'
import { EntityTag } from '@/atoms/EntityTag'
import type { MatchCase, MatchState } from '@/match/state'
import { kAbs as k } from '@/data/format'
import { MAP_OF_STATE, mapOf } from '@/match/data/gold'
import { EXPECTED_PICKS } from '@/match/data/lanes'
import { teamOf, nickOf } from '@/match/data/refs'
import { FORM, formTitle, LANE_TAG, kdaAt, scoreAt, teamGoldAt } from '@/match/data/teams'
import { POS_CHECK, laneColor, ratingsOf, respawnLeft, ultIdx, type Side } from '@/match/data/marks'
import { useMapNow } from '@/match/data/clock'
import { Odometer } from "@/engine/match/MapTeams/v3/Odometer"
import { Flash, useFlash } from '@/atoms/Flash'
import { useRazbor } from '@/engine/match/Razbor'
import { locale, t } from '@/i18n'
import '@/engine/match/MapTeams/v3/teams-base.css'   // сверка ДС 07.12: основа — своим файлом (была match/MapTeams v6)
import '@/engine/match/MapTeams/v3/MapTeams.css'   // сверка ДС 04.12: CSS прошлых версий слит сюда
import { Icon } from '@/atoms/Icon'
import { useDraftDone } from './draftDone'

/** Блок команд под графиком, движок v1 (30.11, лаба match-adv v34; созвон 30.11, задачи 171-4 … 178-11, 180-13). От MapTeams v6:
 *  · зеркально «5 героев · Gold · Kills : Kills · Gold · 5 героев» — фраги по центру счётом, перевес золотом с краю, у своей команды (171-4);
 *    фраги и перевес — один размер (моно 16), между героями, перевесом и фрагами — линии; тик золота — фон перевеса вспыхивает и гаснет (175-8);
 *  · время карты — не здесь, а на шкале графика (MapGraph движка v1); подписи «Герои» нет, колонки Gold / Kills (174-7);
 *  · у героя: цифра позиции светофором — подтверждена / расхождение / по остатку (172-5); под ником K/D/A и линия Easy · Mid · Hard с процентом
 *    красный → зелёный (173-6); «U» в углу — ульта готова (176-9); погиб — иконка блёклая, череп, вместо позиции — секунды до возрождения (178-11);
 *    до начала карты вместо K/D/A — два рейтинга игрока: MMR и место Valve (177-10); все цифры — моно, не прыгают;
 *  · клик по команде или игроку — сайдбар «Разбор» на месте правой колонки (180-13); выбранный — мягкий свет под иконкой, без плашки.
 *  ‼️ Светофор, ульта, рейтинги, возрождение — пример (match/data/marks.ts). */
export type MapTeamsProps = {
  state: MatchState
  /** момент наведения на график — секунда игры; null — «сейчас» */
  moment?: number | null
  /** «сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6) */
  now?: number | null
  /** номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная карта — её итог */
  map?: number | null
  /** особый случай: nodata — идущая карта без хода времени и без «LIVE»; announce · offline · delayed · cancel — блока нет */
  case?: MatchCase
}

type Lane = (typeof LANE_TAG)['radiant'][number]
type Cell = { key: string | number; hero: number | string | null; pos: number | null; nick: string; title?: string; kda: { k: number | null; d: number | null; a: number | null } | null; lane: Lane | null; slot: boolean }

const Skull = () => <Icon name="skull" size={18} className="map-teams__skull" />   // 03.12: из набора (Material skull)

export function MapTeams({ state: st, moment = null, now: nowProp, map: mapN, case: mc = 'none' }: MapTeamsProps) {
  const state: MatchState = mc === 'nodata' ? (st === 'live12' ? 'live12' : 'live') : st
  const sel = mapOf(state, mapN)
  const draftDone = useDraftDone()   // v14: драфт готов — у игроков герои
  const map = sel.map
  const other = sel.map !== MAP_OF_STATE[state].map
  const clock = useMapNow(state, nowProp ?? (mc === 'nodata' ? MAP_OF_STATE[state].t : null))
  const now = other ? sel.t : clock
  const before = state === 'pre0' || state === 'draft' || state === 'pre'
  const noData = state === 'pre0' || state === 'draft'
  const done = sel.done
  const live = (state === 'live' || state === 'live12') && !other && mc !== 'nodata'
  const at = !before && moment != null && moment < now ? moment : null
  const t0 = at ?? now
  // телефон: иконки героев 24 (10 по 34 не влезают)
  const [phone, setPhone] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(max-width: 799px)').matches)
  useEffect(() => { const q = matchMedia('(max-width: 799px)'), f = () => setPhone(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f) }, [])

  const sideOf = (rad: boolean): Side => (rad ? 'radiant' : 'dire')
  const cells = (side: Side): Cell[] => {
    if (before) return EXPECTED_PICKS[side].map((p) => ({ key: p.nick, hero: state === 'pre' || draftDone ? p.hero : null, pos: p.pos,   // v2 (30.11, лаба match-draft v9): ник известен — позиция известна, видна и до драфта и в драфте
 nick: p.nick, title: t('match:teams.heroUnknown'), kda: null, lane: null, slot: true }))
    return map.players.filter((p) => sideOf(p.radiant) === side).sort((a, b) => a.pos - b.pos).map((p) => ({
      key: p.steam, hero: p.hero, pos: p.pos, nick: nickOf(p.steam, p.hero), kda: kdaAt(map, p.steam, t0, done && at == null), lane: LANE_TAG[side][p.pos], slot: false,
    }))
  }
  const g = before ? { radiant: 0, dire: 0 } : teamGoldAt(map, t0)
  const diff = Math.abs(g.radiant - g.dire)
  const lead: Side | null = diff < 50 ? null : g.radiant > g.dire ? 'radiant' : 'dire'
  const sc = before ? { radiant: 0, dire: 0 } : scoreAt(map, t0)
  const fixDone = (c: Cell) => (done && at != null && c.kda ? { ...c, kda: { ...c.kda, a: kdaAt(map, c.key as number, map.duration, true).a } } : c)

  // 178-11: погибший к секунде t0 — секунды до возрождения; на сыгранной карте без наведения («итог») погибших нет
  const resp = (hero: number) => (before || (done && at == null) ? 0 : respawnLeft(map.deaths, hero, t0))
  // 176-9 (пример): ульта готова — только у идущей карты, у живых, по одному в каждой команде
  const ult = (hero: number | string | null, i: number, side: Side) => live && at == null && typeof hero === 'number' && !resp(hero) && ultIdx(t0, side) === i

  // 175-8: тик золота — фон перевеса вспыхивает и гаснет при смене числа
  const advText = lead ? '+' + k(diff) : ''
  const [hov, setHov] = useState<string | number | null>(null)   // строка под курсором — тег игрока active (сверка ДС 07.12)
  const pulse = useFlash(advText, live && !!advText, false)
  // v3: убийство — счёт команды вырос (вспышка колонки фрагов белым)
  const kf = { radiant: useFlash(sc.radiant, live), dire: useFlash(sc.dire, live) }

  // 180-13: вход в «Разбор» — команда или игрок; ссылка тега не уводит со страницы (на страницу — кнопкой внизу сайдбара)
  const rz = useRazbor()
  const cur = rz?.stack[0]
  const tap = (p: { kind: 'team' | 'player'; id: number }) => (e: MouseEvent) => { if (!rz || before) return; e.preventDefault(); e.stopPropagation(); rz.open(p) }
  const head = (side: Side) => {
    const od = side === 'radiant' ? map.radiant : map.dire, tm = teamOf(od), f = FORM[od] ?? ''
    return (
      <span className={`map-teams__tm map-teams__tm--${side}` + (before ? '' : ' rz-tap')} title={before ? tm.name : t('match:marks.openRazbor', { name: tm.name })} onClickCapture={tap({ kind: 'team', id: od })}>
        <span className="map-teams__tn">
          <span className="map-teams__tl"><EntityTag kind="team" id={od} label={tm.name} /></span>
          <small>
            <span className={'map-teams__side' + (noData ? ' is-wait' : '')}>{noData ? t('match:teams.preDraft') : side === 'radiant' ? 'Radiant' : 'Dire'}</span>
            {f && <span className="map-teams__form" title={formTitle(f)}>{[...f].map((c, i) => <i key={i} className={c === 'w' ? 'is-w' : 'is-l'} />)}</span>}
          </small>
        </span>
      </span>
    )
  }

  const hero = (c: Cell, side: Side, i: number) => {
    const dead = !c.slot && typeof c.hero === 'number' ? resp(c.hero) || undefined : undefined
    const chk = c.pos ? POS_CHECK[side][c.pos] : null
    const r = c.slot ? ratingsOf(c.nick) : null
    return (
      <div key={c.key} onMouseEnter={c.slot ? undefined : () => setHov(c.key)} onMouseLeave={c.slot ? undefined : () => setHov(null)} className={'map-teams__player' + (dead != null ? ' is-dead' : '') + (c.slot ? '' : ' rz-tap') + (cur?.kind === 'player' && cur.id === c.key ? ' is-picked' : '')} title={c.title} onClickCapture={c.slot ? undefined : tap({ kind: 'player', id: c.key as number })}>
        {dead != null && live && <Flash tone="down" />}{/* v3: гибель — вспышка красным (монтируется в момент гибели) */}
        <span className={'map-teams__icon' + (chk ? ' is-' + chk : '') + (dead != null ? ' is-resp' : '')} title={dead != null ? t('match:marks.respawnTip', { s: dead }) : chk ? t(`match:marks.check.${chk}`) : undefined}>
          <HeroIcon hero={c.hero} look="icon" pos={dead ?? c.pos} size={phone ? 24 : 34} title={c.slot ? '' : undefined} posNum posSize={phone ? 'sm' : 'md'} posTone={dead != null ? 'bad' : chk ?? undefined} dead={dead != null} />
          {dead != null && <Skull />}
          {ult(c.hero, i, side) && <b className="map-teams__ult" title={t('match:marks.ultReady')}>U</b>}
        </span>
        <span className="map-teams__hx map-teams__hx">
          {!c.slot ? <EntityTag kind="player" id={c.nick} size="s" noPic active={hov === c.key || (cur?.kind === 'player' && cur.id === c.key)} /> : <span className="map-teams__n">{c.nick}</span>}
          {r ? <span className="map-teams__rt num"><span title={t('match:marks.mmr')}>{r.mmr.toLocaleString(locale())}</span><span title={t('match:marks.valveRank')}>#{r.valve}</span></span> : <Kda mono className="map-teams__k" {...(c.kda ?? {})} />}
          {c.lane && <span className="map-teams__lane num" style={{ color: laneColor(c.lane.pct) }} title={t('match:marks.laneTip')}>{t(`match:marks.lane.${c.lane.line}`)} {c.lane.pct}%</span>}
        </span>
      </div>
    )
  }

  const R: Side = 'radiant', D: Side = 'dire'
  const K = (sd: Side) => <b key={'k' + sd} className={'map-teams__num map-teams__num num' + (sc[sd] > sc[sd === R ? D : R] ? ' is-more' : '')}>{live && kf[sd] > 0 && <Flash key={kf[sd]} tone="up" />}{before ? '—' : sc[sd]}</b>
  const A = (sd: Side) => {
    const on = lead === sd
    return <b key={'a' + sd} className={'map-teams__advantage map-teams__advantage--' + sd + ' num' + (on ? ' is-lead' : '')}>
      {on && live && pulse > 0 && <Flash key={pulse} tone="gold" />}
      <span className="map-teams__avatar">{before ? '—' : on ? <Odometer text={advText} value={diff} /> : ''}</span>
    </b>
  }
  if (mc !== 'none' && mc !== 'nodata') return null
  return (
    <div className={['map-teams map-teams map-teams no-ava', at != null && 'is-at', noData && 'is-nodata'].filter(Boolean).join(' ')}>
      <div className="map-teams__header map-teams__header">
        <div className="map-teams__team map-teams__team--radiant">{head(R)}</div>
        <div className="map-teams__team map-teams__team--dire">{head(D)}</div>
      </div>
      <div className="map-teams__cols"><span className="map-teams__label map-teams__label--hr" /><span className="map-teams__label">{t('match:marks.gold')}</span><span className="map-teams__label">{t('match:marks.kills')}</span><span className="map-teams__label">{t('match:marks.kills')}</span><span className="map-teams__label">{t('match:marks.gold')}</span></div>
      <div className="map-teams__row">
        {cells(R).map(fixDone).map((c, i) => hero(c, R, i))}
        {A(R)}{K(R)}{K(D)}{A(D)}
        {cells(D).map(fixDone).map((c, i) => hero(c, D, i)).reverse()}
      </div>
    </div>
  )
}
