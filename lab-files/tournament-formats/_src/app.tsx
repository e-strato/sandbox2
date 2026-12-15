/** Лаба tournament-formats (313-4, созвоны 11.12 и 15.12): форматы стадий турнира на реальных турнирах Dota 2 — страница турнира движка
 *  (шапка сайта, обложка PageCover, виджет стадии, правая колонка), стадия — по формату. Данные — ./data (Liquipedia, ссылка у каждого турнира).
 *  Оси «Настроек примера»: Формат. Сборка — node sandbox-project/lab/tournament-formats/build.mjs */
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import '@/engine/pages/Tournament/v7/TournamentPage.css'
import '@/engine/common/Surface/surface.css'
import { SiteHeader, configureSiteNav } from '@/engine/common/SiteHeader'
import { SiteFooter } from '@/engine/common/SiteFooter'
import { PageCover } from '@/engine/common/PageCover'
import { Widget, WidgetLook } from '@/atoms/Widget'
import { Segment } from '@/atoms/Segment'
import { EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { FormatBracket } from '~lab/kit/FormatBracket/v1/FormatBracket'
import { RoundRobin, Swiss } from '~lab/kit/FormatGroups/v1/FormatGroups'
import { FORMATS_V1, FORMATS_V2, FORMATS_V3, type Fmt, type Stage } from './data'
import './lab.css'

const q = new URLSearchParams(location.search)
const VN = +(document.body.dataset.v ?? 'v1').slice(1)
const FORMATS = VN >= 3 ? FORMATS_V3 : VN >= 2 ? FORMATS_V2 : FORMATS_V1
// v4+ (дирижёр 15.12: «каждый формат — в отдельный вариант»): формат зашит в странице (<body data-fmt>), переключателя нет
const FIX = document.body.dataset.fmt
const cur = FORMATS.find((f) => f.key === (FIX ?? q.get('fmt'))) ?? FORMATS[0]
const NO_HREF: EntityHref = () => undefined
configureSiteNav({ href: () => undefined })

function StageView({ s, head }: { s: Stage; head?: React.ReactNode }) {
  if (s.kind === 'bracket') return <FormatBracket title={s.title} data={s.data} info={s.info} head={head} />
  // GSL: группы по 4 — сеткой 2 × 2, у каждой своя мини-сетка; переключатель стадии — в шапке первой
  if (s.kind === 'gsl') return <div className="tf-gsl">{s.groups.map((g, i) => <FormatBracket key={g.name} title={g.name} data={g.data} info={s.info} head={i === 0 ? head : undefined} />)}</div>
  if (s.kind === 'swiss') return <Swiss title={s.title} rows={s.rows} head={head} info={s.info} />
  return <div className="tf-groups">{s.groups.map((g, i) => <RoundRobin key={g.name} g={g} head={i === 0 ? head : undefined} info={s.info} />)}</div>
}

function Page({ f }: { f: Fmt }) {
  const [si, setSi] = useState(f.open ?? f.stages.length - 1)   // открыта последняя стадия — как у прошедшего турнира в продукте; v2 Swiss — первая
  const sw = f.stages.length > 1 ? <Segment<number> size="sm" value={si} onChange={setSi} options={f.stages.map((s, i) => ({ value: i, label: s.tab }))} /> : undefined
  const t = f.tour
  return (
    <div className="etpage etpage3 etpage5 eng-surface">
      <SiteHeader active="tournaments" viewer="in" />
      <main className="etpage__main">
        <div className="etpage__l"><WidgetLook head="flat">
          <PageCover crumbs={['Турниры', 'Dota 2', t.name]} title={t.name} chips={['Прошёл', t.dates, f.name]}
            tiles={[{ k: 'Призовой фонд', v: t.prize }, { k: 'Команд', v: String(t.teams) }, { k: 'Формат', v: f.name }]}
            about={{ label: 'О турнире', body: <div className="tf-about">{t.about}</div> }} />
          <section className="etpage__stage"><StageView s={f.stages[si]} head={sw} /></section>
        </WidgetLook></div>
        <aside className="etpage__r">
          <WidgetLook head="mini"><Widget head="card" fluid title="Формат">
            <div className="tf-side">
              <b>{f.name}</b>
              <p>{f.rule}</p>
              <a href={t.link} target="_blank" rel="noreferrer">Сетка на Liquipedia ↗</a>
            </div>
          </Widget></WidgetLook>
        </aside>
      </main>
      <SiteFooter />
    </div>
  )
}

const App = () => <EntityHrefProvider value={NO_HREF}><CellTagsProvider><Page f={cur} /></CellTagsProvider></EntityHrefProvider>

;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => FIX ? [] : [{ key: 'fmt', name: 'Формат', value: cur.key, options: FORMATS.map((f) => ({ v: f.key, label: f.name })) }],
  set(_k: string, x: string) { const u = new URLSearchParams(location.search); u.set('fmt', x); location.search = '?' + u }, toggles: () => [], toggle() {}, caption: () => '' }

createRoot(document.getElementById('root')!).render(<App />)
