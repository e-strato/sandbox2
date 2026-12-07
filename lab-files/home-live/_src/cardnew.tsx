/** v18–v19 (дирижёр 07.12: «оставим v17 и v0; несколько версий, пусть выберут»).
 *  v18 — график посередине карточки, ему больше места; счёт карт — туда, над графиком; команды по краям.
 *  v19 — от v14 (команды столбиком), красивее и понятнее: у каждой команды в строке Карты · Kills · Gold, перевес — золотым у ведущей; справа — график выше.
 *  Низ — как v17: «Идёт» плашкой, время карты, лента фактов. ‼️ Данные выдуманные. */
import type { MouseEvent } from 'react'
import { img, DB } from '@/data/db'
import { Button } from '@/atoms/Button'
import { Form } from '@/atoms/Form'
import { EntityTag } from '@/atoms/EntityTag'
import { SIcon } from '@/engine/schedule/icons'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead, short } from './sim'
import { Facts, PreBanner, useFresh, until } from './parts'
import { DraftMini } from './cards'
import { MiniMG } from './cardmc'
import { Flash } from './cardmt'

const stop = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation() }
const lose = (m: LM, i: number) => m.state === 'done' && m.series[i] < m.series[1 - i]
const form = (m: LM, id: string) => { const s = (DB() as any).teamStats(m.tour, id); return s?.form ? <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} /> : null }

function Head({ m }: { m: LM }) {
  const t = tourOf(m.tour), tl = img(t.logo)
  return <div className="mc__h"><span className="mc__tn"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="mc__bo">Bo{m.bo}</span></span><span className="mc__stg">{m.stage}</span></div>
}
function Foot({ m, now }: { m: LM; now: number }) {
  const live = m.state === 'live' || m.state === 'draft'
  const stt = m.state === 'live' ? 'Идёт' : m.state === 'draft' ? 'Драфт' : m.state === 'done' ? 'Завершён' : 'Скоро'
  const tm = m.state === 'live' ? `Карта ${m.map} · ${clock(m.t)}` : m.state === 'draft' ? `Карта ${m.map}` : m.state === 'done' ? 'Итог' : until(m.start! - now)
  return <div className="mc__ft">
    {live ? <span className="mtc__live"><i />{stt}</span> : <span className="mc__st"><i />{stt}</span>}
    {m.state === 'soon' && <Button variant="ghost" size="xs" iconOnly title="Напомнить о старте" onClick={stop}><SIcon name="bell-off" /></Button>}
    <span className="mc__dt">·</span><span className="mc__tm"><SIcon name="clock" /><span>{tm}</span></span><span className="mc__dt">·</span>
    <Facts m={m} />
    <Button variant="ghost" size="xs" iconOnly title="Трансляция" onClick={stop}><SIcon name="tv" /></Button>
    <Button variant="ghost" size="xs" iconOnly className="mc__ib-x" title="Чат" onClick={stop}><SIcon name="chat" /></Button>
  </div>
}
const Side = ({ i }: { i: 0 | 1 }) => <span className={'mtc__side is-' + (i ? 'b' : 'a')}>{i ? 'Dire' : 'Radiant'}</span>

/* ── v18 · график посередине ── */
export function CardMid({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m)
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'cm__tm is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (fresh && fresh.side === i ? ' is-hit' : '')}>
      <EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} />
      <span className="mtc__sd"><Side i={i} />{form(m, id)}</span>
      {on && <span className="cm__k num"><Flash v={m.k[i]} /><span className="mtc__lb">Kills</span></span>}
    </div> }
  const center = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={84} noVal />
  return (
    <article className={'mc cm' + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <Head m={m} />
        <div className="cm__body">
          {team(0)}
          <div className="cm__c">
            <div className="cm__top">
              <span className="cm__sc num"><b className={lose(m, 0) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[0]}</b><span>:</span><b className={lose(m, 1) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[1]}</b></span>
              {on && <span className={'mtc__lead cm__lead is-' + (L >= 0 ? 'a' : 'b')}><Flash v={(L ? short(L > 0 ? m.a : m.b) + ' +' : '') + k1(Math.abs(L))} /><span className="mtc__lb">Gold</span></span>}
            </div>
            <div className="cm__g">{center}</div>
          </div>
          {team(1)}
        </div>
        <Foot m={m} now={now} />
      </div>
    </article>
  )
}

/* ── v19 · от v14: команды столбиком, у каждой — Карты · Kills · Gold ── */
export function CardStack({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m)
  const row = (i: 0 | 1) => { const id = i ? m.b : m.a, ld = i ? -L : L
    return <div className={'cs__row is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (fresh && fresh.side === i ? ' is-hit' : '')}>
      <span className="cs__tm"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} /><span className="mtc__sd"><Side i={i} />{form(m, id)}</span></span>
      <span className="cs__ser num"><b className={lose(m, i) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[i]}</b></span>
      <span className="cs__n num">{on ? <Flash v={m.k[i]} /> : '—'}</span>
      <span className={'cs__n num' + (ld > 0 ? ' is-lead' : '')}>{on ? (ld > 0 ? <Flash v={'+' + k1(ld)} /> : <span className="cs__dim">—</span>) : '—'}</span>
    </div> }
  const right = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={112} noVal />
  return (
    <article className={'mc cs' + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <div className="cs__hd"><Head m={m} /><span className="mtc__lb">Карты</span><span className="mtc__lb">Kills</span><span className="mtc__lb">Gold</span></div>
        {row(0)}{row(1)}
        <Foot m={m} now={now} />
      </div>
      <div className="mc__r cs__r">{right}</div>
    </article>
  )
}

/* ── v20 · от v19, согласовано с графиком: всё в одной чёрной подложке; график — рядом со строками, верхняя половина — строка первой команды (Radiant),
 *  нижняя — второй (Dire), ноль — по линии между строками. Строка ведущей подкрашена цветом стороны, событие — вспышка тем же цветом. ── */
export function CardStack2({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m), led = !on || !L ? -1 : L > 0 ? 0 : 1
  const row = (i: 0 | 1) => { const id = i ? m.b : m.a, ld = i ? -L : L
    return <div className={'c20__row is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (led === i ? ' is-lead' : '') + (fresh && fresh.side === i ? ' is-hit' : '')} key={i + '-' + (fresh && fresh.side === i ? fresh.id : '')}>
      <span className="cs__tm"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} /><span className="mtc__sd"><Side i={i} />{form(m, id)}</span></span>
      <span className="cs__ser num"><b className={lose(m, i) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[i]}</b></span>
      <span className="cs__n num">{on ? <Flash v={m.k[i]} /> : '—'}</span>
      <span className={'cs__n num c20__gold is-' + (i ? 'b' : 'a')}>{on && ld > 0 ? <Flash v={'+' + k1(ld)} /> : <span className="cs__dim">—</span>}</span>
    </div> }
  const g = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={96} noVal />
  return (
    <article className={'mc c20' + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <div className="c20__grid">
          <div className="cs__hd c20__hd"><Head m={m} /><span className="mtc__lb">Карты</span><span className="mtc__lb">Kills</span><span className="mtc__lb">Gold</span></div>
          <div className="c20__rows">{row(0)}{row(1)}</div>
          <div className="c20__g">{g}</div>
        </div>
        <Foot m={m} now={now} />
      </div>
    </article>
  )
}

/* ── v21 · от v18: график посередине без серых коробок — всё в одной чёрной подложке; выше нуля — первая команда (слева), ниже — вторая (справа) ── */
export function CardMid2({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m), led = !on || !L ? -1 : L > 0 ? 0 : 1
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'cm__tm c21__tm is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (led === i ? ' is-lead' : '') + (fresh && fresh.side === i ? ' is-hit' : '')} key={i + '-' + (fresh && fresh.side === i ? fresh.id : '')}>
      <EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} />
      <span className="mtc__sd"><Side i={i} />{form(m, id)}</span>
      {on && <span className="cm__k num"><Flash v={m.k[i]} /><span className="mtc__lb">Kills</span></span>}
    </div> }
  const center = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={84} noVal />
  return (
    <article className={'mc cm c21' + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <Head m={m} />
        <div className="cm__body">
          {team(0)}
          <div className="c21__c">
            <div className="cm__top">
              <span className="cm__sc num"><b className={lose(m, 0) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[0]}</b><span>:</span><b className={lose(m, 1) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[1]}</b></span>
              {on && <span className={'mtc__lead cm__lead is-' + (L >= 0 ? 'a' : 'b')}><Flash v={(L ? short(L > 0 ? m.a : m.b) + ' +' : '') + k1(Math.abs(L))} /><span className="mtc__lb">Gold</span></span>}
            </div>
            {center}
          </div>
          {team(1)}
        </div>
        <Foot m={m} now={now} />
      </div>
    </article>
  )
}

/* ── v22–v24 · от v20 (дирижёр 07.12: «всю строку красить вместе с графиком, чтобы была одна строка, и мигала вся строка; ещё версии предложи»).
 *  Строка команды — на всю ширину карточки, её половина графика — внутри строки. Ведущая подкрашена целиком, событие — вспышка всей строки.
 *  band — график справа (как v20) · bg — график во всю ширину строк, тихо за цифрами · wide — график 40%, без колонки Gold: перевес плашкой на конце линии. ── */
export function CardBand({ m, now, mode }: { m: LM; now: number; mode: 'band' | 'bg' | 'wide' | 'v25' | 'v26' | 'v27' | 'v28' | 'v29' }) {
  const clean = mode === 'v28' || mode === 'v29', midG = mode === 'v29'
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m), led = !on || !L ? -1 : L > 0 ? 0 : 1
  const gold = mode !== 'wide'
  const row = (i: 0 | 1) => { const id = i ? m.b : m.a, ld = i ? -L : L
    return <div className={'cb__row is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (led === i ? ' is-lead' : '') + (fresh && fresh.side === i ? ' is-hit' : '')} key={i + '-' + (fresh && fresh.side === i ? fresh.id : '')}>
      <span className="cs__tm"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} /><span className="mtc__sd"><Side i={i} />{form(m, id)}</span></span>
      {midG && <span />}
      <span className="cs__ser num"><b className={lose(m, i) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[i]}</b></span>
      <span className="cs__n num">{on ? <Flash v={m.k[i]} /> : '—'}</span>
      {gold && <span className={'cs__n num c20__gold is-' + (i ? 'b' : 'a')}>{on && ld > 0 ? <Flash v={'+' + k1(ld)} /> : <span className="cs__dim">—</span>}</span>}
      {!midG && <span />}
    </div> }
  const g = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={96} noVal={mode !== 'wide'} clean={clean} />
  return (
    <article className={'mc cb cb--' + (mode === 'v25' ? 'band cb--v25' : mode === 'v26' || mode === 'v27' ? 'band cb--v25 cb--' + mode : mode === 'v28' ? 'band cb--v25 cb--v26' : mode === 'v29' ? 'band cb--v25 cb--v26 cb--v29' : mode) + (on ? '' : ' is-pre') + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <div className="cb__hd"><Head m={m} />{midG && <span />}<span className="mtc__lb">Карты</span><span className="mtc__lb">Kills</span>{gold && <span className="mtc__lb">Gold</span>}{!midG && <span />}</div>
        <div className="cb__rows">{row(0)}{row(1)}<div className="cb__g"><div className="cb__gw">{g}</div></div></div>
        <Foot m={m} now={now} />
      </div>
    </article>
  )
}

/* ── v30 · график посередине, команды с двух сторон (дирижёр 07.12: «v29 — не то, команды должны быть с двух сторон»). Язык v28:
 *  одна чёрная подложка, черты 1px сплошные, график без ромбов, плавный. Колонка ведущей подкрашена целиком цветом стороны, событие — вспышка колонки. ── */
export function CardMid3({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m), led = !on || !L ? -1 : L > 0 ? 0 : 1
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a, ld = i ? -L : L
    return <div className={'c30__tm is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (led === i ? ' is-lead' : '') + (fresh && fresh.side === i ? ' is-hit' : '')} key={i + '-' + (fresh && fresh.side === i ? fresh.id : '')}>
      <EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} />
      <span className="mtc__sd"><Side i={i} />{form(m, id)}</span>
      <span className="c30__st">
        <span className="c30__n"><span className="mtc__lb">Kills</span><b className="num">{on ? <Flash v={m.k[i]} /> : '—'}</b></span>
        <span className={'c30__n c20__gold is-' + (i ? 'b' : 'a')}><span className="mtc__lb">Gold</span><b className="num">{on && ld > 0 ? <Flash v={'+' + k1(ld)} /> : <span className="cs__dim">—</span>}</b></span>
      </span>
    </div> }
  const center = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={80} noVal clean />
  return (
    <article className={'mc c30' + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <Head m={m} />
        <div className="c30__body">
          {team(0)}
          <div className="c30__c">
            <span className="cm__sc c30__sc num"><b className={lose(m, 0) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[0]}</b><span>:</span><b className={lose(m, 1) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[1]}</b></span>
            {center}
          </div>
          {team(1)}
        </div>
        <Foot m={m} now={now} />
      </div>
    </article>
  )
}

/* ── v31 · от v30 (дирижёр 07.12: «kills показывать по центру, перевес золота тоже по центру, в стилистике с областями»).
 *  Команды по краям — тег, сторона, форма, счёт карт крупно со стороны центра. В центре над графиком — строка как на матче:
 *  Kills первой (область цвета её стороны) · перевес Gold цветом ведущей с её именем · Kills второй (область её цвета). Ведущая колонка — областью, вспышка. ── */
export function CardMid4({ m, now }: { m: LM; now: number }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m), led = !on || !L ? -1 : L > 0 ? 0 : 1
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'c31__tm is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (led === i ? ' is-lead' : '') + (fresh && fresh.side === i ? ' is-hit' : '')} key={i + '-' + (fresh && fresh.side === i ? fresh.id : '')}>
      <span className="c31__id"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} /><span className="mtc__sd"><Side i={i} />{form(m, id)}</span></span>
      <span className="c31__ser"><span className="mtc__lb">Карты</span><b className={'num' + (lose(m, i) ? ' is-lose' : '')}>{m.state === 'soon' ? '—' : m.series[i]}</b></span>
    </div> }
  const kills = (i: 0 | 1) => <span className={'c31__k is-' + (i ? 'b' : 'a') + (fresh && fresh.side === i ? ' is-hit' : '')} key={'k' + i + (fresh && fresh.side === i ? fresh.id : '')}><span className="mtc__lb">Kills</span><b className="num"><Flash v={m.k[i]} /></b></span>
  const center = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={72} noVal clean />
  return (
    <article className={'mc c30 c31' + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <Head m={m} />
        <div className="c30__body c31__body">
          {team(0)}
          <div className="c30__c c31__c">
            {on && <div className="c31__strip">{kills(0)}<span className={'c31__gold is-' + (L >= 0 ? 'a' : 'b')}><span className="mtc__lb">Gold</span><b className="num"><Flash v={(L ? short(L > 0 ? m.a : m.b) + ' +' : '') + k1(Math.abs(L))} /></b></span>{kills(1)}</div>}
            {center}
          </div>
          {team(1)}
        </div>
        <Foot m={m} now={now} />
      </div>
    </article>
  )
}

/* ── v32–v35 · график посередине, области как в v17 (нейтральные скруглённые, светлее фона), без цветных полос (дирижёр 07.12: «области как в 17-м, несколько версий сразу»).
 *  32 — как v31, области нейтральные · 33 — график в серой области (как правая колонка v17) · 34 — Kills крупно в области команды, в центре Gold и график ·
 *  35 — строка над графиком как в v17 (без коробок), область у команды — только на событии. ── */
export function CardMid5({ m, now, k }: { m: LM; now: number; k: 32 | 33 | 34 | 35 }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m), led = !on || !L ? -1 : L > 0 ? 0 : 1
  const hit = (i: number) => !!fresh && fresh.side === i
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'c32__tm is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (led === i && k !== 35 ? ' is-lead' : '') + (hit(i) ? ' is-hit' : '')} key={i + '-' + (hit(i) ? fresh!.id : '')}>
      <span className="c31__id"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} /><span className="mtc__sd"><Side i={i} />{form(m, id)}</span></span>
      {k === 34 && on ? <span className="c32__kbig"><span className="mtc__lb">Kills</span><b className="num"><Flash v={m.k[i]} /></b></span> : null}
      <span className="c31__ser"><span className="mtc__lb">Карты</span><b className={'num' + (lose(m, i) ? ' is-lose' : '')}>{m.state === 'soon' ? '—' : m.series[i]}</b></span>
    </div> }
  const gold = <span className={'c31__gold is-' + (L >= 0 ? 'a' : 'b')}><span className="mtc__lb">Gold</span><b className="num"><Flash v={(L ? short(L > 0 ? m.a : m.b) + ' +' : '') + k1(Math.abs(L))} /></b></span>
  const kbox = (i: 0 | 1) => <span className={'c32__k' + (hit(i) ? ' is-hit' : '')} key={'k' + i + (hit(i) ? fresh!.id : '')}><span className="mtc__lb">Kills</span><b className="num"><Flash v={m.k[i]} /></b></span>
  const strip = !on ? null
    : k === 34 ? <div className="c32__strip is-one">{gold}</div>
    : k === 35 ? <div className="mtc__strip2 c32__s35"><span className="mtc__k is-a"><Flash v={m.k[0]} /><span className="mtc__lb">Kills</span></span>{gold}<span className="mtc__k is-b"><span className="mtc__lb">Kills</span><Flash v={m.k[1]} /></span></div>
    : <div className="c32__strip">{kbox(0)}{gold}{kbox(1)}</div>
  const center = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={k === 34 ? 84 : 72} noVal clean />
  return (
    <article className={'mc c32 c32--' + k + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <Head m={m} />
        <div className="c32__body">{team(0)}<div className="c32__c">{strip}{center}</div>{team(1)}</div>
        <Foot m={m} now={now} />
      </div>
    </article>
  )
}

/* ── v36 · от v34 (дирижёр 07.12: «лучше v34; карты — посередине, как Map 3, последовательность, кто выиграл; перевес по золоту — влево и вправо»).
 *  Над графиком — карты серии, как вкладки страницы матча: Map 1 [лого победителя] · Map 2 [лого] · ● Map 3 31′.
 *  Перевес Gold — над графиком у стороны ведущей (слева — первая, справа — вторая), при смене лидера переезжает. В командах — тег, сторона, форма, Kills крупно. ── */
import { TeamLogo } from '@/atoms/TeamLogo'
const mapWins = (m: LM): (0 | 1)[] => { const w: (0 | 1)[] = []; let a = m.series[0], b = m.series[1], t: 0 | 1 = m.id.charCodeAt(m.id.length - 1) % 2 ? 1 : 0
  while (a + b > 0) { if ((t === 0 && a) || !b) { w.push(0); a-- } else { w.push(1); b-- } t = t ? 0 : 1 } return w }
export function CardMid6({ m, now, ahead, v38, big, tight }: { m: LM; now: number; ahead?: boolean; v38?: boolean; big?: boolean; tight?: boolean }) {
  const fresh = useFresh(m), on = m.state === 'live' || m.state === 'done', L = lead(m), led = !on || !L ? -1 : L > 0 ? 0 : 1
  const hit = (i: number) => !!fresh && fresh.side === i
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a
    return <div className={'c32__tm is-' + (i ? 'b' : 'a') + (lose(m, i) ? ' is-lose' : '') + (led === i ? ' is-lead' : '') + (hit(i) ? ' is-hit' : '')} key={i + '-' + (hit(i) ? fresh!.id : '')}>
      {tight ? <span className="c40__id"><TeamLogo team={id} size={32} /><span className="c40__tx"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} noPic /><span className="mtc__sd"><Side i={i} />{form(m, id)}</span></span></span>
        : <span className="c31__id"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(m, i)} /><span className="mtc__sd"><Side i={i} />{form(m, id)}</span></span>}
      {v38 && on && led === i ? <span className={'c38__gold is-' + (i ? 'b' : 'a')}><span className="mtc__lb">Gold</span><b className="num"><Flash v={'+' + k1(Math.abs(L))} /></b></span> : null}
      {on ? <span className="c32__kbig"><span className="mtc__lb">Kills</span><b className="num"><Flash v={m.k[i]} /></b></span> : null}
    </div> }
  const W = mapWins(m), total = m.state === 'done' ? W.length : m.state === 'soon' ? 0 : W.length + 1
  // v37: карты впереди — тусклые, пунктиром; серия решена — лишних нет
  const need = Math.ceil(m.bo / 2), decided = Math.max(...m.series) >= need, left = ahead && !decided ? m.bo - (m.state === 'soon' ? 0 : total) : 0
  const later = Array.from({ length: Math.max(0, left) }, (_, j) => <span key={'f' + j} className="c36__map is-next">Map {(m.state === 'soon' ? 0 : total) + j + 1}{v38 && <i className="c38__slot" />}</span>)
  const maps = ahead ? <div className="c36__maps">{m.state !== 'soon' && Array.from({ length: total }, (_, j) => j < W.length
      ? <span key={j} className="c36__map is-done">Map {j + 1}<TeamLogo team={W[j] ? m.b : m.a} size={14} /></span>
      : <span key={j} className="c36__map is-now"><i />Map {j + 1}{m.state === 'live' ? <small className="num">{Math.floor(m.t / 60)}′</small> : <small>драфт</small>}</span>)}{later}</div>
    : <div className="c36__maps">{m.state === 'soon' ? <span className="c36__map">Bo{m.bo}</span>
    : Array.from({ length: total }, (_, j) => j < W.length
      ? <span key={j} className="c36__map is-done">Map {j + 1}<TeamLogo team={W[j] ? m.b : m.a} size={14} /></span>
      : <span key={j} className="c36__map is-now"><i />Map {j + 1}{m.state === 'live' ? <small className="num">{Math.floor(m.t / 60)}′</small> : <small>драфт</small>}</span>)}</div>
  const gold = on && L ? <div className={'c36__gold is-' + (L > 0 ? 'a' : 'b')}><span className={'c31__gold is-' + (L > 0 ? 'a' : 'b')}><span className="mtc__lb">Gold</span><b className="num"><Flash v={short(L > 0 ? m.a : m.b) + ' +' + k1(Math.abs(L))} /></b></span></div> : on ? <div className="c36__gold" /> : null
  const center = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={76} noVal clean />
  return (
    <article className={'mc c32 c32--34 c36' + (v38 ? ' c38' : '') + (big ? ' c39' : '') + (tight ? ' c40' : '') + (m.state === 'live' ? ' is-live' : '')} tabIndex={0}>
      <div className="mc__l">
        <Head m={m} />
        <div className="c32__body">{team(0)}<div className="c32__c">{maps}{!v38 && gold}{center}</div>{team(1)}</div>
        <Foot m={m} now={now} />
      </div>
    </article>
  )
}
