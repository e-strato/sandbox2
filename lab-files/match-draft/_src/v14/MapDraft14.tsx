/** Лаба match-draft v14 (162-3): v13 «Драфт с командами сверху» — на актуальных компонентах и токенах.
 *  Основа — драфт движка из продукта (engine/match/MapDraft v1: ячейки, позиции, плюс-минус, все герои атомом DraftHero), данные — match/data/draftPlan.
 *  Из v13: во время драфта сверху строка игроков, драфт под ней; драфт готов — по очереди (фазы ниже): плашка «Герои выбраны» на месте списка героев →
 *  у игроков встают герои → сверху раскрывается место под график, всё ниже опускается одним куском → график проявляется, драфт гаснет и схлопывается.
 *  Шаги и сценарии — из панели лабы (_lab.js: postMessage draftCmd), как в v13. ‼️ Данные — пример. */
import { useEffect, useMemo, useState } from 'react'
import { DraftHero } from '@/common/DraftHero'
import { DB, img } from '@/data/db'
import { TeamLogo } from '@/atoms/TeamLogo'
import { RoleIcon } from '@/atoms/RoleIcon'
import { POS_ROLE } from '@/atoms/PosIcon'
import type { MatchCase, MatchState } from '@/match/state'
import { MAP_OF_STATE } from '@/match/data/gold'
import { teamOf } from '@/match/data/refs'
import { draftPlan, rolesAfter, hero, type Move } from '@/match/data/draftPlan'
import { useDraftX } from '../useDraftX'   // ход драфта лабы: шаги, сценарии «резерв» и «авто» — команды панели
import { setDraftDone } from './draftDone'
import { t, locale } from '@/i18n'
import './MapDraft14.css'

export type MapDraftProps = { state: MatchState; case?: MatchCase }

const pct = (x: number) => x.toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`
const chanceOf = (moves: { od: number; pick: boolean; team: 0 | 1; random?: boolean }[]) => { let v = 50; const a = [v]
  for (const x of moves) { const h = x.random ? -9 : ((x.od * 37) % 11) - 5, k = x.pick ? 1.6 : 0.5; v = Math.max(18, Math.min(82, v + (x.team ? -1 : 1) * h * k)); a.push(Math.round(v)) }
  return a }
/** Этапы драфта для панели лабы: подряд идущие баны / пики — одной группой */
const phasesOf = (moves: Move[]) => { const out: { label: string; step: number }[] = [{ label: 'До драфта', step: -1 }]
  moves.forEach((m, i) => { if (i === 0 || moves[i - 1].pick !== m.pick) { let j = i; while (j + 1 < moves.length && moves[j + 1].pick === m.pick) j++
    out.push({ label: `${m.pick ? 'Пики' : 'Баны'} ${i + 1}${j > i ? '–' + (j + 1) : ''}`, step: i }) } })
  out.push({ label: 'Драфт готов', step: moves.length }); return out }

/** Конец драфта — фазы по очереди, мс от предыдущей (те же длительности, что в CSS: --dur-*) */
type Ph = 'draft' | 'ready' | 'fill' | 'open' | 'graph' | 'end'
const PH_MS: [Ph, number][] = [['ready', 400], ['fill', 2500], ['open', 1000], ['graph', 1000], ['end', 500]]

export function MapDraft({ state, case: mc = 'none' }: MapDraftProps) {
  const pre = state === 'pre', on = (state === 'draft' || pre) && mc === 'none'
  const { map } = MAP_OF_STATE[state]
  const plan = useMemo(() => draftPlan(map.id), [map.id]), N = plan.length
  const ph = useMemo(() => phasesOf(plan), [plan])
  const auto = new URLSearchParams(location.search).get('case') === 'auto'
  const c = useDraftX(N, auto, (i) => plan[i].team, ph)
  // сценарий «сгорел резерв»: на ходе c.rand.i героя дала система
  const moves = useMemo(() => plan.map((m, i) => c.rand && i === c.rand.i ? { ...m, key: c.rand.key, od: hero(c.rand.key)?.od ?? m.od, random: true } : { ...m, random: false }), [plan, c.rand])
  const ch = useMemo(() => chanceOf(moves), [moves])
  const all = useMemo(() => Object.values((DB().data as unknown as { heroes: Record<string, { id: string; name: string }> }).heroes).sort((a, b) => a.name.localeCompare(b.name)), [])

  const step = pre ? N : c.step, fin = step >= N
  // подпись шага — в панель лабы (как v9–v13)
  const cap = on ? captionOf() : ''
  useEffect(() => { window.parent?.postMessage({ draftCaption: cap }, '*') }, [cap])
  // конец драфта — фазы по очереди
  const [fx, setFx] = useState<Ph>('draft')
  useEffect(() => {
    if (!(on && fin)) { setFx('draft'); setDraftDone(false); return }
    let at = 0; const ids = PH_MS.map(([p, ms]) => { at += ms; return setTimeout(() => { setFx(p); if (p === 'fill') setDraftDone(true) }, at) })
    return () => ids.forEach(clearTimeout)
  }, [on, fin])
  // v18–v19: конец драфта — в рамках блока. Вкладка карты всегда не ниже продуктовой (MapTab: до низа окна − 16) — и на драфте тоже (v19: на драфте была поджата);
  // на «Герои выбраны» высота замирает, на раскрытии — ровно продуктовая и дальше не меняется: место под график растёт внутри блока, драфт уходит за край блока
  useEffect(() => {
    const el = document.querySelector<HTMLElement>('.map'); if (!el || !on) return
    const fillOf = () => Math.max(560, innerHeight - el.getBoundingClientRect().top - window.scrollY - 16)
    const upd = () => { const fill = fillOf(), teams = el.querySelector<HTMLElement>('.map-teams')
      el.style.minHeight = fill + 'px'
      if (fx === 'draft') { el.style.height = ''; el.style.removeProperty('--emd-graph-h'); return }
      if (fx === 'ready' || fx === 'fill') { if (!el.style.height) el.style.height = el.offsetHeight + 'px'; return }
      el.style.height = fill + 'px'
      el.style.setProperty('--emd-graph-h', Math.max(240, fill - (teams?.offsetHeight ?? 0)) + 'px') }
    upd(); addEventListener('resize', upd); return () => removeEventListener('resize', upd)
  }, [fx, on])
  if (!on) return null

  function captionOf() {
    const st = pre ? N : c.step, nm = (s: 0 | 1) => teamOf(s ? map.dire : map.radiant).name
    const roleWords = (s: 0 | 1, upto: number, key: string) => { const keys = moves.filter((m, i) => m.team === s && m.pick && i < upto).map((m) => m.key)
      const r = rolesAfter(keys)[keys.indexOf(key)] ?? []; return r.length === 1 || r[0]?.p >= 0.9 ? POS_ROLE[r[0].pos].toLowerCase() : r.map((x) => POS_ROLE[x.pos].toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' или $1') }
    if (st < 0) return `До драфта · стороны уже известны: ${nm(0)} — Radiant, ${nm(1)} — Dire. Драфт начнётся через ${mmss(c.left)}`
    const last = st > 0 ? moves[st - 1] : null, h = last ? hero(last.key)?.name : ''
    const was = !last ? '' : last.pick
      ? `Только что: ${nm(last.team)} взяли ${h} — позиция: ${roleWords(last.team, st, last.key)}; перевес ${(ch[st] - ch[st - 1]) * (last.team ? -1 : 1) >= 0 ? '+' : '−'}${pct(Math.abs(ch[st] - ch[st - 1]))} %`
      : `Только что: ${nm(last.team)} забанили ${h} — его не возьмёт никто`
    if (st >= N) return `Драфт готов · перевес по драфту ${ch[N]} % — ${100 - ch[N]} %. У игроков встают герои, сверху появляется график`
    const m = moves[st], sys = c.auto && st === 16 ? ' · резерв кончился — героя назначила система' : ''
    return `Ход ${st + 1} из ${N} · ${m.pick ? 'пик' : 'бан'} ${nm(m.team)}${c.inRes ? ' · 30 с на ход кончились — идёт резерв команды' : ''}${was ? ' · ' + was : ''}${sys}`
  }

  const now = step >= 0 && !fin ? moves[step] : null
  const chNow = ch[Math.max(0, Math.min(step, N))]
  const od = (s: 0 | 1) => s ? map.dire : map.radiant
  const roles: Record<number, ReturnType<typeof rolesAfter>[number]> = {}
  for (const s of [0, 1] as const) { const idx = moves.map((m, i) => ({ m, i })).filter(({ m, i }) => m.team === s && m.pick && i < step)
    rolesAfter(idx.map(({ m }) => m.key)).forEach((r, j) => { roles[idx[j].i] = r }) }
  const used = new Map<string, { pick: boolean; team: 0 | 1 }>()
  moves.forEach((m, i) => { if (i < step) used.set(m.key, { pick: m.pick, team: m.team }) })

  const timer = (s: 0 | 1) => c.inRes
    ? <span className="map-draft-team is-res"><small>{t('match:draft.reserve')}</small><b className="num">{mmss(c.res[s])}</b></span>
    : <span className="map-draft-team"><b className="num">{mmss(c.left)}</b></span>
  const slot = (m: (typeof moves)[number], i: number) => {
    const done = i < step, cur = i === step && !pre, s = m.team, d = (ch[i + 1] - ch[i]) * (s ? -1 : 1), r = roles[i]
    return (
      <div key={i} className={'map-draft-s' + (m.pick ? ' map-draft-s--pk' : ' map-draft-s--bn') + (done ? ' is-in' : '') + (cur ? ' is-now' : '')}>
        <div className="map-draft-s__pic" style={done ? { backgroundImage: `url(${img(hero(m.key)?.img)})` } : undefined} title={done ? hero(m.key)?.name : undefined}>
          <b className="map-draft-s__num num">{i + 1}</b>
          {cur && timer(s)}
          {done && (m.random || (c.auto && i === 15)) && <em className="map-draft-s__auto">{m.random ? 'Случайный' : 'Авто'}</em>}
        </div>
        {m.pick && <div className="map-draft-s__role" title={r ? r.map((x) => `${POS_ROLE[x.pos]} ${Math.round(x.p * 100)} %`).join(' · ') : undefined}>
          {r && (r[0].p >= 0.9
            ? <span className="map-draft-r is-top"><RoleIcon pos={r[0].pos} size={12} /></span>
            : r.slice(0, 4).map((x, j) => <span key={x.pos} className={'map-draft-r' + (j === 0 ? ' is-top' : '')}><RoleIcon pos={x.pos} size={12} color={j === 0 ? undefined : 'currentColor'} /></span>))}
        </div>}
        {m.pick && <div className="map-draft-s__d num">{done && d !== 0 ? <span className={d > 0 ? 'is-up' : 'is-down'}>{d > 0 ? '+' : '−'}{pct(Math.abs(d))} %</span> : null}</div>}
      </div>)
  }
  const team = (s: 0 | 1) => {
    const mine = moves.map((m, i) => ({ m, i })).filter(({ m }) => m.team === s)
    return (
      <section className={'map-draft-t map-draft-t--' + (s ? 'dire' : 'rad') + (now?.team === s ? ' is-on' : '')}>
        <header className="map-draft-t__header">
          <TeamLogo team={od(s)} size={22} /><b>{teamOf(od(s)).name}</b><span className="map-draft-side">{s ? 'Dire' : 'Radiant'}</span>
          <span className={'map-draft-res num' + (c.inRes && now?.team === s ? ' is-on' : '')} title={t('match:draft.reserveTip')}>{t('match:draft.reserve')} {mmss(c.res[s])}</span>
        </header>
        <div className="map-draft-pk">{mine.filter(({ m }) => m.pick).map(({ m, i }) => slot(m, i))}</div>
        <div className="map-draft-bn">{mine.filter(({ m }) => !m.pick).map(({ m, i }) => slot(m, i))}</div>
      </section>)
  }
  const status = step < 0 ? <>{t('match:draft.startsIn')} <b className="num">{mmss(c.left)}</b></>
    : fin ? <>{t('match:draft.ready')}</>
    : <><TeamLogo team={od(now!.team)} size={18} /><span>{teamOf(od(now!.team)).name}</span><b>{now!.pick ? t('match:draft.pick') : t('match:draft.ban')}</b><span className="num">{t('match:draft.moveOf', { n: step + 1, total: N })}</span></>
  return (
    <div className="map-draft map-draft--flow" data-ph={fx}>
      <div className="map-draft-in">
        <div className="map-draft-bar" aria-label={t('match:draft.adv', { a: chNow, b: 100 - chNow })}>
          <i style={{ width: chNow + '%' }}><b className="num">{chNow} %</b></i><span><b className="num">{100 - chNow} %</b></span>
        </div>
        <p className="map-draft-st">{status}</p>
        <div className="map-draft-row">{team(0)}{team(1)}</div>
        <div className={'map-draft-poolbox' + (fx !== 'draft' ? ' is-done' : '')}>
          <div className="map-draft-ready" role="status" aria-live="polite">{/* ⚠️ галочки в атоме Icon нет — при переносе добавить «check» в Icon */}<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M9.5 16.2 5.3 12a1 1 0 1 0-1.4 1.4l4.9 4.9a1 1 0 0 0 1.4 0L20.1 8.4A1 1 0 0 0 18.7 7Z" /></svg>Герои выбраны</div>
          <div className="map-draft-pool" aria-label={t('match:draft.allHeroes')}>
            {all.map((h) => { const u = used.get(h.id), fresh = step > 0 && step <= N && moves[step - 1].key === h.id
              return <DraftHero key={h.id + (fresh ? '-' + step : '')} hero={h.id} size={24} fresh={fresh} state={u ? (u.pick ? 'pick' : 'ban') : 'wait'} side={u?.pick ? (u.team ? 'dire' : 'radiant') : undefined}
                title={h.name + (u ? ' · ' + (u.pick ? t('match:draft.heroPick') : t('match:draft.heroBan')) : '')} /> })}
          </div>
        </div>
      </div>
    </div>)
}
