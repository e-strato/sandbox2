/** 4 направления карточки главной (созвон 07.12, задачи 207-1 … 213-7). Во всех: график — центр карточки (на месте плашки времени),
 *  до матча — драфт или баннер, событие — тик на графике и вспышка карточки, нижняя строка — факты, «Модели» нет, кэф — тихо. */
import { Icon } from '@/atoms/Icon'
import { Form } from '@/atoms/Form'
import { HeroIcon } from '@/atoms/HeroIcon'
import { EntityTag } from '@/atoms/EntityTag'
import { DB, img } from '@/data/db'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead, short, draftTurn } from './sim'
import { Head, Bump, Logo, name, Status, until, useFresh, Graph, DraftBox, PreBanner, Facts, Acts, EV_ICON, EV_NAME, last } from './parts'

const form = (m: LM, id: string) => { const s = (DB() as any).teamStats(m.tour, id); return s?.form ? <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} /> : null }
const Center = ({ m, now, h }: { m: LM; now: number; h: number }) =>
  m.state === 'draft' ? <DraftBox m={m} size={h > 120 ? 36 : 28} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <Graph m={m} h={h} />
const win = (m: LM, i: number) => m.state === 'done' && m.series[i] < m.series[1 - i]

/* ── v1 · Плашка → график: каркас карточки прежний, справа вместо времени — широкий график ── */
export function CardV1({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done'
  const row = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'v1-t' + (win(m, i) ? ' is-lose' : '') + (fresh && fresh.side === i ? ' is-hit' : '')}>
      <Logo id={id} size={24} /><span className="v1-n"><b>{name(id)}</b>{form(m, id)}</span>
      <span className="v1-sc num">{m.series[i]}</span>
      <span className="v1-k num">{on ? <Bump v={m.k[i]} /> : '—'}</span>
      <span className="v1-nw num">{on ? k1(m.nw[i]) : '—'}</span>
      <span className="v1-kf num">{m.odds[i].toFixed(2)}</span>
    </div> }
  return (
    <article className={'hl-card v1' + (fresh ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '')}>
      <div className="v1-l">
        <Head m={m} />
        <div className="v1-lb"><span /><span /><span>Серия</span><span>Убийства</span><span>Золото</span><span>Кэф</span></div>
        {row(0)}{row(1)}
      </div>
      <div className="v1-r">
        <div className="v1-rh"><Status m={m} now={now} />{fresh ? <span className="hl-evc is-in" key={fresh.id}><Icon name={EV_ICON[fresh.kind]} size={12} />{fresh.text}</span> : null}</div>
        <Center m={m} now={now} h={104} />
      </div>
      <div className="hl-ft"><Facts m={m} /><Acts bell={m.state === 'soon'} /></div>
    </article>
  )
}

/* ── v2 · Табло: команды по краям, график между ними, счёт убийств над графиком, событие всплывает над графиком ── */
export function CardV2({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m)
  const side = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'v2-s is-' + (i ? 'b' : 'a') + (win(m, i) ? ' is-lose' : '')}>
      <Logo id={id} size={40} /><b className="v2-nm">{name(id)}</b>{form(m, id)}
      <span className="v2-ser"><span>Серия</span><b className="num">{m.series[i]}</b></span>
      <span className="v2-kf num">кэф {m.odds[i].toFixed(2)}</span>
    </div> }
  return (
    <article className={'hl-card v2' + (fresh ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '')}>
      <Head m={m}><span className="hl-h__sp" /><Status m={m} now={now} /></Head>
      <div className="v2-b">
        {side(0)}
        <div className="v2-c">
          {on && <div className="v2-score num"><Bump v={m.k[0]} /><span>:</span><Bump v={m.k[1]} /><small>{L >= 0 ? '+' : '−'}{k1(Math.abs(L))} золота</small></div>}
          <Center m={m} now={now} h={on ? 112 : 150} />
          {fresh && <span className={'v2-pop is-' + (fresh.side ? 'b' : 'a')} key={fresh.id}><Icon name={EV_ICON[fresh.kind]} size={14} />{fresh.text}</span>}
        </div>
        {side(1)}
      </div>
      <div className="hl-ft"><Facts m={m} mode="one" /><Acts bell={m.state === 'soon'} /></div>
    </article>
  )
}

/* ── v3 · Лента событий: команды и цифры слева, график по центру, справа — последние события, новое въезжает сверху ── */
export function CardV3({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done'
  const row = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'v3-t' + (win(m, i) ? ' is-lose' : '')}>
      <Logo id={id} size={22} /><b className="v3-nm">{name(id)}</b><span className="v3-ser num">{m.series[i]}</span>
      {on && <span className="v3-n num"><Icon name="skull" size={12} /><Bump v={m.k[i]} /></span>}
      {on && <span className="v3-n num"><Icon name="tower" size={12} /><Bump v={m.tw[i]} /></span>}
    </div> }
  const ev = m.ev.filter((e) => e.kind !== 'kill' || e === last(m)).slice(-4).reverse()
  return (
    <article className={'hl-card v3' + (fresh ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '')}>
      <div className="v3-l"><Head m={m} />{row(0)}{row(1)}<div className="v3-st"><Status m={m} now={now} /><span className="v3-kf num">{m.odds[0].toFixed(2)} · {m.odds[1].toFixed(2)}</span></div></div>
      <div className="v3-c"><Center m={m} now={now} h={124} /></div>
      <div className="v3-r">
        <div className="v3-rh">События</div>
        {m.state === 'live' || m.state === 'done' ? ev.map((e) => <div key={e.id} className={'v3-ev is-' + (e.side ? 'b' : 'a') + (e === fresh ? ' is-new' : '')}>
          <span className="v3-ev__t num">{clock(e.t)}</span><Icon name={EV_ICON[e.kind]} size={12} /><span className="v3-ev__x">{e.text}</span></div>)
          : <div className="v3-ev is-empty">{m.state === 'draft' ? 'Идёт драфт — события с первой минуты' : 'Начнутся со стартом'}</div>}
      </div>
      <div className="hl-ft"><Facts m={m} /><Acts bell={m.state === 'soon'} /></div>
    </article>
  )
}

/* ── v4 · Стена лайва: идущие (до 5) — плитками сеткой, график крупно; ниже — остальные строкой ── */
export function TileV4({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live'
  const t = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'v4-t is-' + (i ? 'b' : 'a')}><Logo id={id} size={28} /><b className="v4-nm" title={name(id)}>{short(id)}</b><span className="v4-ser num">{m.series[i]}</span></div> }
  return (
    <article className={'hl-card v4' + (fresh ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '')}>
      <Head m={m}><span className="hl-h__sp" /><Status m={m} now={now} /></Head>
      <div className="v4-tm">{t(0)}{on ? <div className="v4-k num"><Bump v={m.k[0]} /><span>:</span><Bump v={m.k[1]} /></div> : <div className="v4-k is-dim">vs</div>}{t(1)}</div>
      <div className="v4-c"><Center m={m} now={now} h={150} /></div>
      <div className="v4-ev">{fresh ? <span key={fresh.id} className="hl-evc is-in"><Icon name={EV_ICON[fresh.kind]} size={12} />{EV_NAME[fresh.kind]} · {fresh.text}</span>
        : last(m) ? <span className="hl-evc"><Icon name={EV_ICON[last(m)!.kind]} size={12} />{clock(last(m)!.t)} · {last(m)!.text}</span> : <span className="hl-evc">{m.state === 'draft' ? 'Драфт — карта начнётся после 24-го хода' : ''}</span>}</div>
      <div className="hl-ft"><Facts m={m} mode="one" /><Acts /></div>
    </article>
  )
}
export function RowV4({ m, now }: { m: LM; now: number }) {
  const on = m.state === 'done'
  return (
    <article className="hl-card v4r">
      <Head m={m} />
      <div className="v4r-tm"><Logo id={m.a} size={22} /><b>{name(m.a)}</b><span className="num v4r-sc">{on ? m.series.join(' : ') : 'vs'}</span><b>{name(m.b)}</b><Logo id={m.b} size={22} /></div>
      <div className="v4r-c">{m.state === 'soon' ? <PreBanner m={m} now={now} compact /> : <Graph m={m} h={56} axis={false} label={false} />}</div>
      <div className="hl-ft"><Facts m={m} /><Acts bell={m.state === 'soon'} /></div>
    </article>
  )
}

/* ── v5 · От v1 (дирижёр 07.12): каркас прежней карточки (MatchCard v2), справа на месте плашки времени — только график, ¼ ширины, без подписей.
 *  Статус и время карты — в нижней строке, как было; там же — лента фактов. До матча на месте графика — драфт (мини) или отсчёт. ── */
export function DraftMini({ m }: { m: LM }) {
  const d = m.draft!, [side, ban] = draftTurn(d)
  const row = (s: 0 | 1) => <div className={'v5-dr__r is-' + (s ? 'b' : 'a')}>
    <span className="v5-dr__p">{Array.from({ length: 5 }, (_, i) => <span key={i} className={'hl-dr__slot' + (!ban && side === s && i === d.picks[s].length ? ' is-now' : '') + (d.picks[s][i] && i === d.picks[s].length - 1 ? ' is-new' : '')}><HeroIcon hero={d.picks[s][i] ?? null} size={22} /></span>)}</span>
    <span className="v5-dr__b">{Array.from({ length: 7 }, (_, i) => <span key={i} className={'hl-dr__ban' + (ban && side === s && i === d.bans[s].length ? ' is-now' : '')}><HeroIcon hero={d.bans[s][i] ?? null} size={14} ban={!!d.bans[s][i]} /></span>)}</span>
  </div>
  return <div className="v5-dr">{row(0)}<div className="v5-dr__mid"><span>Ход {Math.min(d.step + 1, 24)} / 24 · <b>{short(side ? m.b : m.a)}</b> {ban ? 'банит' : 'пикает'}</span><b className="num">0:{String(Math.max(0, d.left)).padStart(2, '0')}</b></div>{row(1)}</div>
}
export function CardV5({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', t = tourOf(m.tour), tl = img(t.logo), L = lead(m)
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'mc__t' + (win(m, i) ? ' is-lose' : '')}><span className="mc__n"><EntityTag kind="team" id={id} label={name(id)} muted={win(m, i)} />{form(m, id)}</span></div> }
  const row = (i: 0 | 1) => <>
    {team(i)}
    <div className="mc__d mc__d--sc"><b className={win(m, i) ? 'is-lose' : undefined}>{m.series[i]}</b></div>
    <div className={'mc__d' + (on ? ' is-hi' : '')}>{on ? <Bump v={m.k[i]} /> : '—'}</div>
    <div className="mc__d">{on ? k1(m.nw[i]) : '—'}</div>
    <div className="mc__d">{on ? <Bump v={m.tw[i]} /> : '—'}</div>
    <div className={'mc__d' + (on && (i ? L < 0 : L > 0) ? ' is-hi' : '')}>{on && (i ? L < 0 : L > 0) ? '+' + k1(Math.abs(L)) : ''}</div>
    <div className="mc__d v5-kf">{m.odds[i].toFixed(2)}</div>
  </>
  const stt = m.state === 'live' ? <span className="mc__st is-live"><i />Карта {m.map} · <span className="num">{clock(m.t)}</span></span>
    : m.state === 'draft' ? <span className="mc__st is-live"><i />Драфт · карта {m.map}</span>
    : m.state === 'done' ? <span className="mc__st"><i />Завершён</span> : <span className="mc__st"><i />{until(m.start! - now)}</span>
  return (
    <article className={'mc v5' + (m.state === 'live' ? ' is-live' : '') + (fresh ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '')} tabIndex={0}>
      <div className="mc__l">
        <div className="mc__g v5-g">
          <div className="mc__h"><span className="mc__tn"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="mc__bo">Bo{m.bo}</span></span><span className="mc__stg">{m.stage}</span></div>
          <div className="mc__lb mc__lb--sk" title="Счёт серии"><Icon name="skull" size={12} /></div>
          <div className="mc__lb">Убийства</div><div className="mc__lb">Золото</div><div className="mc__lb">Башни</div><div className="mc__lb">Перевес</div><div className="mc__lb">Кэф</div>
          {row(0)}{row(1)}
        </div>
        <div className="mc__ft">{stt}<span className="mc__dt">·</span><Facts m={m} /><Acts bell={m.state === 'soon'} /></div>
      </div>
      <div className="mc__r v5-r">{m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <Graph m={m} h={92} axis={false} label={false} />}</div>
    </article>
  )
}

/* ── v6–v9 · от v5 (дирижёр 07.12: «несколько разных, чтобы где-то был большой счёт»). Каркас v5, меняется, где крупный счёт:
 *  v6 — счёт убийств карты строкой между цифрами и графиком · v7 — счёт поверх графика · v8 — серия крупно слева, как табло · v9 — убийства столбиком у графика ── */
export function CardSc({ m, now, k }: { m: LM; now: number; k: 6 | 7 | 8 | 9 }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', t = tourOf(m.tour), tl = img(t.logo), L = lead(m)
  const killsCol = k === 8
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'mc__t' + (win(m, i) ? ' is-lose' : '')}><span className="mc__n"><EntityTag kind="team" id={id} label={name(id)} muted={win(m, i)} />{form(m, id)}</span></div> }
  const gl = (i: 0 | 1) => on && (i ? L < 0 : L > 0)
  const row = (i: 0 | 1) => <>
    {k !== 8 && <div className="mc__d mc__d--sc"><b className={win(m, i) ? 'is-lose' : undefined}>{m.series[i]}</b></div>}
    {team(i)}
    {killsCol && <div className={'mc__d' + (on ? ' is-hi' : '')}>{on ? <Bump v={m.k[i]} /> : '—'}</div>}
    <div className="mc__d">{on ? k1(m.nw[i]) : '—'}</div>
    <div className="mc__d">{on ? <Bump v={m.tw[i]} /> : '—'}</div>
    <div className={'mc__d' + (gl(i) ? ' is-hi' : '')}>{gl(i) ? '+' + k1(Math.abs(L)) : ''}</div>
    <div className="mc__d v5-kf">{m.odds[i].toFixed(2)}</div>
  </>
  const stt = m.state === 'live' ? <span className="mc__st is-live"><i />Карта {m.map} · <span className="num">{clock(m.t)}</span></span>
    : m.state === 'draft' ? <span className="mc__st is-live"><i />Драфт · карта {m.map}</span>
    : m.state === 'done' ? <span className="mc__st"><i />Завершён</span> : <span className="mc__st"><i />{until(m.start! - now)}</span>
  const big = (cls: string) => on ? <div className={cls + ' num'}><Bump v={m.k[0]} /><span className="sc-colon">:</span><Bump v={m.k[1]} /></div>
    : <div className={cls + ' is-dim num'}>— : —</div>
  const right = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <Graph m={m} h={92} axis={false} label={false} />
  return (
    <article className={'mc v5 sc sc' + k + (m.state === 'live' ? ' is-live' : '') + (fresh ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '')} tabIndex={0}>
      {k === 8 && <div className="sc8-ser num"><b className={win(m, 0) ? 'is-lose' : undefined}>{m.series[0]}</b><small>Bo{m.bo}</small><b className={win(m, 1) ? 'is-lose' : undefined}>{m.series[1]}</b></div>}
      <div className="mc__l">
        <div className="mc__g sc-g">
          {k !== 8 && <div className="mc__lb mc__lb--sk" title="Счёт серии">Серия</div>}
          <div className="mc__h"><span className="mc__tn"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="mc__bo">Bo{m.bo}</span></span><span className="mc__stg">{m.stage}</span></div>
          {killsCol && <div className="mc__lb">Убийства</div>}
          <div className="mc__lb">Золото</div><div className="mc__lb">Башни</div><div className="mc__lb">Перевес</div><div className="mc__lb">Кэф</div>
          {row(0)}{row(1)}
        </div>
        <div className="mc__ft">{stt}<span className="mc__dt">·</span><Facts m={m} /><Acts bell={m.state === 'soon'} /></div>
      </div>
      {k === 6 && <div className="sc6-mid">{big('sc6-big')}<span className="sc-cap">{on ? 'убийства · карта ' + m.map : m.state === 'draft' ? 'драфт' : 'до старта'}</span></div>}
      {k === 9 && <div className="sc9-col num">{on ? <><Bump v={m.k[0]} className={m.k[0] >= m.k[1] ? 'is-hi' : ''} /><Bump v={m.k[1]} className={m.k[1] > m.k[0] ? 'is-hi' : ''} /></> : <><b>—</b><b>—</b></>}</div>}
      <div className="mc__r v5-r">{k === 7 && on && big('sc7-big')}{right}</div>
    </article>
  )
}
