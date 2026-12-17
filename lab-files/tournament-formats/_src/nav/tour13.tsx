/** Лаба tournament-formats v13 (дирижёр 17.12: «наша страница с продуманными штуками лучше — не менять, а добавить новое»):
 *  продуктовая страница турнира v9 как есть (TourCover, GroupStage, Bracket v5, Roster v5, HeroStats — из ui/ через index) + из v10–v12 только:
 *  1) якоря «Группы · Плей-офф · Участники · Герои» — сегментом в строке шапки-обложки, она прилипает — сегмент на виду (как на странице матча);
 *  2) этапы — отдельными разделами, у идущего — точка Live в якоре (без «✓» и «· идёт»); правило прохода — только в «i»;
 *  3) нет данных — нет ни блока, ни якоря.
 *  Турнир — «Турнир» в настройках примера, язык — «Язык». Код страницы v9 не меняем — собираем её здесь из тех же частей.
 *  Дирижёр 17.12: «добавь сразу в v13 все турниры, которые есть»: Ep. 7 и TI 2026 — продуктовые блоки на базе; Austin Major (CS2), BLAST Slam IX (Dota),
 *  Worlds 2026 (LoL) — разделы черновых сеток лабы (data10.ts, ‼️ результаты демонстрационные): продукт их форматов пока не умеет (несколько Swiss, GSL, плей-ин). */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import '@/engine/pages/Tournament/index.css'
import '@/engine/common/Surface/surface.css'
import '@/atoms/InfoTip/v1/InfoTip.css'   // шапка группы (.info-tip-header) — в продукте стиль приходит с другими блоками страницы, здесь — сами
import { SiteHeader, configureSiteNav } from '@/engine/common/SiteHeader'
import { SiteFooter } from '@/engine/common/SiteFooter'
import { PageCover, CoverDot } from '@/engine/common/PageCover'
import { PhAbout, tourFmt, tourRows } from '@/engine/common/PageHeader'
import { TierTag } from '@/atoms/TierTag'
import { WidgetLook } from '@/atoms/Widget'
import { Segment } from '@/atoms/Segment'
import { LiveDot } from '@/atoms/LiveDot'
import { EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { GroupStage } from '@/engine/tournament/GroupStage'
import { Bracket } from '@/engine/tournament/Bracket'
import { Roster } from '@/engine/tournament/Roster'
import { HeroStats } from '@/engine/tournament/HeroStats'
import { tourHead, kvLabel } from '@/tournament/data/tour'
import type { TourKey } from '@/tournament/state'
import { t, lang } from '@/i18n'
import { TOURS, type TourV } from './data10'
import { GAME, SectionView, Parts, Series } from './app10'
import { EntityTag } from '@/atoms/EntityTag'
import { DB } from '@/data/db'
import type { StageV } from './data10'

/** v14 (дирижёр 17.12, плей-ин Worlds — один матч): этап из одного матча — не вкладкой с целым блоком, а строкой над разделом; клик — серия */
const V14 = document.body.dataset.v === 'v14'   // v15: матч-этап — колонкой в таблице Swiss (app10 SectionView)
const one = (x: StageV) => (x.kind === 'bracket' && x.data && x.data.rows.flatMap((r) => r.rounds.flatMap((d) => d.matches)).length === 1 ? x.data.rows[0].rounds[0].matches[0] : null)
function OneMatch({ s, open }: { s: StageV; open: (id: string) => void }) {
  const m = one(s)!, tag = (n?: string) => n && <EntityTag kind="team" id={(DB().team(n)?.id as string | undefined) ?? n} label={DB().team(n)?.name ?? n} />
  const win = m.a.win ? m.a.team : m.b.team
  return <button type="button" className="tf14-one" onClick={() => open(m.id)}>
    <span className="tf14-one__k">{s.name}{m.when ? ' · ' + m.when : ''}</span>
    <span className={'tf14-one__t' + (m.a.win ? '' : ' is-l')}>{tag(m.a.team)}</span>
    <b className="tf14-one__s">{m.a.score ?? '—'} : {m.b.score ?? '—'}</b>
    <span className={'tf14-one__t' + (m.b.win ? '' : ' is-l')}>{tag(m.b.team)}</span>
    <span className="tf14-one__r">{m.state === 'done' ? `${DB().team(win ?? '')?.name ?? win} — ${s.rule.split(' · ')[0].replace(/^Победитель — /, '')}` : s.rule}</span>
  </button>
}
import '../lab.css'
import './nav10.css'

const NO_HREF: EntityHref = () => undefined
configureSiteNav({ href: () => undefined })
const q = new URLSearchParams(location.search)
const PROD: Record<TourKey, string> = { ep7: 'Dota 2 · Universe Ep. 7 · прошёл', ti: 'Dota 2 · TI 2026 · идёт' }
const LABT = TOURS.find((x) => x.key === q.get('tour'))
const TOUR: TourKey = q.get('tour') === 'ti' ? 'ti' : 'ep7'
const L = (ru: string, en: string, es: string) => (lang === 'ru' ? ru : lang === 'es' ? es : en)

/** обложка — как TourCover v1, плюс якоря (nav) в строке шапки */
function Cover({ tour, nav }: { tour: TourKey; nav: ReactNode }) {
  const h = tourHead(tour), live = tour === 'ti'
  const iv = (k: string) => h.info.find((x) => x.k === k)?.v ?? '—'
  const tier = (Number(iv('Тир').replace(/\D/g, '')) || 1) as 1 | 2 | 3 | 4
  return <PageCover crumbs={[t('tournament:cover.crumb'), 'Dota 2', h.name]} pic={h.logo} title={h.name} tags={<TierTag tier={tier} size="sm" />} nav={nav}
    chips={[<CoverDot cls={live ? 'is-live' : ''} text={live ? t('tournament:cover.livePlayoff') : t('tournament:cover.past')} />, iv('Даты'), iv('Тип')]}
    tiles={[{ k: kvLabel('Призовой фонд'), v: iv('Призовой фонд') }, { k: kvLabel('Команд'), v: iv('Команд') }, { k: t('tournament:cover.stage'), v: live ? t('tournament:format.stage.playoff') : t('tournament:cover.done') }]}
    about={{ label: t('tournament:cover.about'), body: <PhAbout rows={tourRows(tour)} format={tourFmt(tour)} /> }} />
}

type Sec = { key: string; label: string; live?: boolean; node: ReactNode }
/** турнир из лабы (data10): разделы этапов — черновые сетки, без данных — нет раздела; участники — таблица v12; герои — только Dota */
function LabPage({ tr }: { tr: TourV }) {
  const [series, setSeries] = useState<string | null>(null)
  const open = (id: string) => { history.pushState({ series: id }, '', location.pathname + location.search + '#series=' + id); setSeries(id) }
  useEffect(() => { const f = () => setSeries(location.hash.startsWith('#series=') ? location.hash.slice(8) : null); window.addEventListener('popstate', f); return () => window.removeEventListener('popstate', f) }, [])
  const secs: Sec[] = []
  for (const sec0 of tr.sections) {
    const sec = { ...sec0, stages: sec0.stages.filter((x) => x.kind !== 'bracket' || x.data) }
    const ones = V14 ? sec.stages.filter((x) => one(x)) : [], rest = sec.stages.filter((x) => !ones.includes(x))
    if (!sec.stages.length) continue
    const node = rest.length && ones.length ? <div className="tf14-sec">{ones.map((x) => <OneMatch key={x.key} s={x} open={open} />)}<SectionView sec={{ ...sec, stages: rest }} open={open} /></div> : <SectionView sec={sec} open={open} />
    secs.push({ key: sec.key, label: sec.label, live: sec.stages.some((x) => x.state === 'live'), node })
  }
  secs.push({ key: 'teams', label: L('Участники', 'Teams', 'Equipos'), node: <Parts t={tr} /> })
  if (tr.game === 'dota2') secs.push({ key: 'heroes', label: L('Герои', 'Heroes', 'Héroes'), node: <HeroStats tour="ti" /> })
  const cover = (nav: ReactNode) => <PageCover crumbs={[t('tournament:cover.crumb'), GAME[tr.game], tr.name]} pic={'../' + tr.logo} title={tr.name} chips={[tr.status, tr.dates]} nav={nav}
    about={{ label: t('tournament:cover.about'), body: <div className="tf-about">Формат и этапы — в «i» каждого этапа. <a href={tr.link} target="_blank" rel="noreferrer">Регламент ↗</a></div> }} />
  return <Shell secs={secs} cover={cover} extra={series && <Series id={series} onBack={() => history.back()} />} />
}

function Page({ tour }: { tour: TourKey }) {
  const live = tour === 'ti'   // в базе: TI 2026 — идёт плей-офф, Ep. 7 — прошёл
  // нет данных — раздела нет (у обоих турниров в базе есть всё; правило — на будущие турниры)
  const secs: Sec[] = [
    { key: 'groups', label: t('pages:tournament.groups'), node: <GroupStage tour={tour} /> },
    { key: 'playoff', label: t('pages:tournament.playoff'), live, node: <Bracket tour={tour} /> },
    { key: 'teams', label: L('Участники', 'Teams', 'Equipos'), node: <Roster tour={tour} /> },
    { key: 'heroes', label: L('Герои', 'Heroes', 'Héroes'), node: <HeroStats tour={tour} /> },
  ]
  return <Shell secs={secs} cover={(nav) => <Cover tour={tour} nav={nav} />} />
}

/** каркас: шапка-обложка с якорями, разделы подряд, подсветка раздела при прокрутке */
function Shell({ secs, cover, extra }: { secs: Sec[]; cover: (nav: ReactNode) => ReactNode; extra?: ReactNode }) {
  const [on, setOn] = useState(secs[0].key), refs = useRef<Record<string, HTMLElement | null>>({})
  useEffect(() => { const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setOn((v.target as HTMLElement).dataset.sec!) }, { rootMargin: '-40% 0px -55% 0px' })
    Object.values(refs.current).forEach((el) => el && io.observe(el)); return () => io.disconnect() }, [])
  const go = (k: string) => { setOn(k); refs.current[k]?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const nav = <Segment<string> size="sm" value={on} onChange={go} options={secs.map((x) => ({ value: x.key, label: x.live ? <span className="tf12-live"><LiveDot />{x.label}</span> : x.label }))} />
  return (
    <div className="etpage etpage3 etpage5 eng-surface">
      <SiteHeader active="tournaments" viewer="in" />
      <main className="etpage__main">
        <div className="etpage__l"><WidgetLook head="flat">
          {cover(nav)}
          {secs.map((x) => <section key={x.key} data-sec={x.key} ref={(el) => { refs.current[x.key] = el }} className="tf10-sec">{x.node}</section>)}
        </WidgetLook></div>
      </main>
      <SiteFooter />
      {extra}
    </div>
  )
}

;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [{ key: 'tour', name: 'Турнир', value: LABT?.key ?? TOUR, options: [...Object.entries(PROD).map(([v, label]) => ({ v, label })), ...TOURS.map((x) => ({ v: x.key, label: `${GAME[x.game]} · ${x.name} · демо` }))] },
    { key: 'lang', name: 'Язык', value: lang, options: [{ v: 'ru', label: 'RU' }, { v: 'en', label: 'EN' }, { v: 'es', label: 'ES' }] }],
  set(k: string, x: string) { const u = new URLSearchParams(location.search); u.delete('stage'); u.set(k, x); location.search = '?' + u }, toggles: () => [], toggle() {},
  caption: () => LABT ? `${LABT.name}: черновые сетки лабы, ‼️ результаты демонстрационные — продукт этот формат пока не умеет.` : 'Продуктовая страница турнира v9 + якоря в шапке, точка Live у идущего этапа, без пустых блоков.' }

createRoot(document.getElementById('root')!).render(<EntityHrefProvider value={NO_HREF}><CellTagsProvider>{LABT ? <LabPage tr={LABT} /> : <Page tour={TOUR} />}</CellTagsProvider></EntityHrefProvider>)
