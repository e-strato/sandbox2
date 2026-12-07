/** Лаба home-banner v5–v9 (дирижёр 07.12: «кардинально другое, поярче; сначала исследование — как баннеры выглядят у лучших, потом версии»).
 *  Исследование 07.12 — 22 главные (Apple, Apple TV, Netflix, DAZN, NFL, UFC, F1, ESPN, UEFA, Premier League, Riot, Dota 2, LoL Esports, VCT, BLAST, ESL, HLTV, Twitch, Spotify…).
 *  Пять приёмов → пять баннеров:
 *  b5 — постер боя (UFC): лица звёзд друг напротив друга, огромное слово фоном, счёт по центру;
 *  b6 — ключ-арт (Netflix / Apple TV / DAZN): рендер героя на весь блок, заголовок слева, кнопки «Смотреть» / «Напомнить»;
 *  b7 — типографика факта (NFL / Dota 2): факт из данных — огромной цифрой и словами, матч — тонкой строкой снизу;
 *  b8 — отсчёт как у VCT: сочный фирменный фон, огромные цифры до старта финала в плитках;
 *  b9 — стена афиш (Apple TV): наклонная мозаика всех матчей дня, сверху — главный.
 *  Матч выбирается правилом (why / topOf из banners.tsx). ‼️ Данные выдуманные; фото игроков, рендер героя, фото с турнира — из единой базы лабы. */
import { useEffect, useRef, useState } from 'react'
import { img, DB } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead, short } from './sim'
import { useFresh, EV_ICON } from './parts'
import { MiniMG } from './cardmc'
import { why, topOf } from './banners'

const nm = (id: string) => DB().team(id)?.name ?? id
/** звезда команды — вырезанное фото (есть у части игроков) */
const STAR: Record<string, [string, string]> = { 'team-spirit': ['Yatoro', 'widget-mvp-2/faces/yatoro.webp'], parivision: ['Satanic', 'widget-mvp-2/faces/satanic.webp'],
  'nigma-galaxy': ['SumaiL', 'widget-mvp-2/faces/sumail.webp'], 'betboom-team': ['Pure', 'widget-mvp-2/faces/pure.webp'], 'team-liquid': ['Insania', 'widget-mvp-2/faces/insania.webp'],
  'team-falcons': ['skiter', 'widget-mvp-2/faces/skiter.webp'], 'xtreme-gaming': ['Ame', 'widget-mvp-2/faces/ame.webp'], 'aurora-gaming': ['Nightfall', 'widget-mvp-2/faces/nightfall.webp'], og: ['Wisper', 'widget-mvp-2/faces/wisper.webp'] }
const Score = ({ m }: { m: LM }) => <span className="num">{m.series[0]}<i>:</i>{m.series[1]}</span>
const LivePill = ({ m }: { m: LM }) => m.state === 'live' || m.state === 'draft' ? <span className="b5-live"><i />{m.state === 'draft' ? 'Драфт' : 'LIVE · Map ' + m.map + ' · ' + clock(m.t)}</span> : null

/* b5 — постер боя */
function B5({ m }: { m: LM }) {
  const w = why(m), sa = STAR[m.a], sb = STAR[m.b], L = lead(m)
  return <div className="bx b5">
    <span className="b5-bg is-a"><img src={img((DB() as any).team(m.a)?.logo)} alt="" /></span><span className="b5-bg is-b"><img src={img((DB() as any).team(m.b)?.logo)} alt="" /></span>
    <span className="b5-word">{w.tag}</span>
    {sa && <img className="b5-p is-a" src={img(sa[1])} alt={sa[0]} />}{sb && <img className="b5-p is-b" src={img(sb[1])} alt={sb[0]} />}
    <span className="b5-nm is-a"><TeamLogo team={m.a} size={28} /><b>{nm(m.a)}</b>{sa && <small>{sa[0]}</small>}</span>
    <span className="b5-nm is-b"><TeamLogo team={m.b} size={28} /><b>{nm(m.b)}</b>{sb && <small>{sb[0]}</small>}</span>
    <span className="b5-c"><LivePill m={m} /><span className="b5-sc"><Score m={m} /></span>{L ? <span className={'b5-gold is-' + (L > 0 ? 'a' : 'b')}>Gold · {short(L > 0 ? m.a : m.b)} +{k1(Math.abs(L))}</span> : null}<span className="b5-tour">{tourOf(m.tour).name} · {m.stage}</span></span>
  </div>
}
/* b6 — ключ-арт */
function B6({ m }: { m: LM }) {
  const w = why(m), fresh = useFresh(m)
  return <div className="bx b6">
    <img className="b6-art" src={img('_db/img/heroes-render/earth_spirit.png')} alt="" />
    <span className="b6-glow" />
    <span className="b6-l">
      <span className="b6-eye"><LivePill m={m} /><span>{tourOf(m.tour).name}</span></span>
      <span className="b6-h">{w.tag}.<br />{nm(m.a)} — {nm(m.b)}</span>
      <span className="b6-sub">{w.sub}</span>
      <span className="b6-act"><button type="button" className="b6-btn is-main"><Icon name="play" size={16} />Смотреть матч</button><button type="button" className="b6-btn"><Icon name="bell" size={16} />Напомнить о финале</button></span>
    </span>
    <span className="b6-sc"><TeamLogo team={m.a} size={32} /><b><Score m={m} /></b><TeamLogo team={m.b} size={32} /></span>
    {fresh && <span key={fresh.id} className="b6-ev"><Icon name={EV_ICON[fresh.kind]} size={14} />{fresh.text}</span>}
  </div>
}
/* b7 — типографика факта */
function B7({ m }: { m: LM }) {
  const f = m.facts.find((x) => /\d/.test(x)) ?? m.facts[0], num = (f.match(/\d+/) ?? [''])[0], rest = f.replace(num, '').replace(/\s+/g, ' ').trim()
  return <div className="bx b7">
    <span className="b7-num num">{num}</span>
    <span className="b7-txt"><span className="b7-eye"><Icon name="flame" size={14} />Факт матча · {why(m).tag}</span><span className="b7-h">{rest}</span></span>
    <span className="b7-bar"><LivePill m={m} /><TeamLogo team={m.a} size={22} /><b>{nm(m.a)}</b><span className="b7-sc"><Score m={m} /></span><b>{nm(m.b)}</b><TeamLogo team={m.b} size={22} /><span className="b7-g"><MiniMG m={m} h={28} noVal clean /></span></span>
  </div>
}
/* b8 — отсчёт как у VCT */
function B8({ m, now }: { m: LM; now: number }) {
  const ms = Math.max(0, m.start! - now), d = [Math.floor(ms / 3600000), Math.floor(ms / 60000) % 60, Math.floor(ms / 1000) % 60]
  return <div className="bx b8">
    <span className="b8-l"><span className="b8-eye">Следующий главный матч</span><span className="b8-h">{m.stage}</span><span className="b8-vs"><TeamLogo team={m.a} size={44} /><b>{short(m.a)}</b><i>vs</i><b>{short(m.b)}</b><TeamLogo team={m.b} size={44} /></span><span className="b8-sub">{why(m).sub}</span></span>
    <span className="b8-cd">{['ЧАС', 'МИН', 'СЕК'].map((u, i) => <span key={u} className="b8-cell"><b className="num">{String(d[i]).padStart(2, '0')}</b><small>{u}</small></span>)}</span>
    <button type="button" className="b6-btn is-main b8-btn"><Icon name="bell" size={16} />Напомнить</button>
  </div>
}
/* b9 — стена афиш */
function B9({ M, now }: { M: LM[]; now: number }) {
  const top = topOf(M, 1)[0], all = [...M, ...M, ...M]
  return <div className="bx b9">
    <span className="b9-wall">{all.map((m, i) => <span key={i} className="b9-p"><span className="b9-pb"><img src={img((DB() as any).team(m.a)?.logo)} alt="" /><img src={img((DB() as any).team(m.b)?.logo)} alt="" /></span><TeamLogo team={m.a} size={30} /><small>vs</small><TeamLogo team={m.b} size={30} /></span>)}</span>
    <span className="b9-veil" />
    <span className="b9-l"><span className="b9-eye">Сегодня — {M.length * 17} матчей</span><span className="b9-h">Главный — сейчас</span>
      <span className="b9-card"><LivePill m={top} /><span className="b9-vs"><TeamLogo team={top.a} size={36} /><b className="num"><Score m={top} /></b><TeamLogo team={top.b} size={36} /></span><span className="b9-why"><Icon name="flame" size={14} />{why(top).tag} · {tourOf(top.tour).name}</span></span></span>
  </div>
}

/* v10 — от v6: размеры в балансе (заголовок 42, баннер 260, герой на всю высоту, счёт с названиями) */
function B10({ m }: { m: LM }) {
  const w = why(m), fresh = useFresh(m)
  return <div className="bx b6 b10">
    <img className="b6-art" src={img('_db/img/heroes-render/earth_spirit.png')} alt="" />
    <span className="b6-glow" />
    <span className="b6-l">
      <span className="b6-eye"><LivePill m={m} /><span>{tourOf(m.tour).name} · {m.stage}</span></span>
      <span className="b6-h">{w.tag}.<br />{nm(m.a)} — {nm(m.b)}</span>
      <span className="b6-sub">{w.sub}</span>
      <span className="b6-act"><button type="button" className="b6-btn is-main"><Icon name="play" size={16} />Смотреть матч</button><button type="button" className="b6-btn"><Icon name="bell" size={16} />Напомнить</button></span>
    </span>
    <span className="b10-sc"><span className="b10-t"><TeamLogo team={m.a} size={28} /><b>{short(m.a)}</b></span><b className="b10-n"><Score m={m} /></b><span className="b10-t is-b"><b>{short(m.b)}</b><TeamLogo team={m.b} size={28} /></span></span>
    {fresh && <span key={fresh.id} className="b6-ev"><Icon name={EV_ICON[fresh.kind]} size={14} />{fresh.text}</span>}
  </div>
}
/* v11 — от v9: стена ровная — без перекоса, лёгкий наклон в глубину, афиши одного размера, идущие — с LIVE; карточка главного крупнее */
function B11({ M }: { M: LM[] }) {
  const top = topOf(M, 1)[0], all = [...M, ...M, ...M, ...M]
  return <div className="bx b9 b11">
    <span className="b11-stage"><span className="b11-wall">{[0, 1, 2, 3].map((c) => <span key={c} className={'b11-col' + (c % 2 ? ' is-up' : '')}>{all.filter((_, i) => i % 4 === c).concat(all.filter((_, i) => i % 4 === c)).map((m, i) => { const lv = m.state === 'live' || m.state === 'draft'
      return <span key={i} className={'b9-p b11-p' + (lv ? ' is-live' : '')}><span className="b9-pb"><img src={img((DB() as any).team(m.a)?.logo)} alt="" /><img src={img((DB() as any).team(m.b)?.logo)} alt="" /></span>
        {lv && <span className="b11-lv"><i />LIVE</span>}<TeamLogo team={m.a} size={32} /><b className="num">{m.state === 'soon' ? 'vs' : m.series.join(':')}</b><TeamLogo team={m.b} size={32} /></span> })}</span>)}</span></span>
    <span className="b9-veil b11-veil" />
    <span className="b9-l"><span className="b9-eye">Сегодня — {M.length * 17} матчей</span><span className="b9-h b11-h">Главный — сейчас</span>
      <span className="b9-card b11-card"><span className="b11-cardh"><LivePill m={top} /><span className="b9-why"><Icon name="flame" size={14} />{why(top).tag}</span></span>
        <span className="b11-vs"><span className="b10-t"><TeamLogo team={top.a} size={36} /><b>{short(top.a)}</b></span><b className="num">{top.series[0]}<i>:</i>{top.series[1]}</b><span className="b10-t is-b"><b>{short(top.b)}</b><TeamLogo team={top.b} size={36} /></span></span>
        <span className="b11-tour">{tourOf(top.tour).name} · {top.stage}</span></span></span>
  </div>
}

/* v12 — от v10: несколько топ-матчей по очереди (как Apple TV / Netflix): снизу сегменты с прогрессом и названием матча, 7 с, клик — к матчу */
const ART = ['_db/img/heroes-render/earth_spirit.png', '_db/img/heroes-render/hoodwink.png', '_db/img/heroes-render/treant.png']
function B12({ M, now }: { M: LM[]; now: number }) {
  const T = topOf(M, 4), [k, setK] = useState(0), n = T.length, m = T[k % n]
  useEffect(() => { const h = setTimeout(() => setK((x) => (x + 1) % n), 7000); return () => clearTimeout(h) }, [k, n])
  const w = why(m), soon = m.state === 'soon'
  return <div className="bx b6 b10 b12">
    {T.map((x, i) => <img key={x.id} className={'b6-art b12-art' + (i === k % n ? ' is-on' : '')} src={img(ART[i % ART.length])} alt="" />)}
    <span className="b6-glow" />
    <span className="b6-l b12-l" key={m.id}>
      <span className="b6-eye">{soon ? <span className="b12-soon"><Icon name="clock" size={14} />{Math.max(0, Math.round((m.start! - now) / 60000))} мин до старта</span> : <LivePill m={m} />}<span>{tourOf(m.tour).name} · {m.stage}</span></span>
      <span className="b6-h">{w.tag}.<br />{nm(m.a)} — {nm(m.b)}</span>
      <span className="b6-sub">{w.sub}</span>
      <span className="b6-act">{soon ? <button type="button" className="b6-btn is-main"><Icon name="bell" size={16} />Напомнить</button> : <button type="button" className="b6-btn is-main"><Icon name="play" size={16} />Смотреть матч</button>}<button type="button" className="b6-btn">Открыть матч</button></span>
    </span>
    {!soon && <span className="b10-sc" key={'s' + m.id}><span className="b10-t"><TeamLogo team={m.a} size={28} /><b>{short(m.a)}</b></span><b className="b10-n"><Score m={m} /></b><span className="b10-t is-b"><b>{short(m.b)}</b><TeamLogo team={m.b} size={28} /></span></span>}
    <span className="b12-seg">{T.map((x, i) => <button type="button" key={x.id} className={'b12-s' + (i === k % n ? ' is-on' : i < k % n ? ' is-done' : '')} onClick={() => setK(i)}>
      <span className="b12-bar"><i key={k} /></span><span className="b12-lb"><TeamLogo team={x.a} size={14} />{short(x.a)} — {short(x.b)}<TeamLogo team={x.b} size={14} /></span></button>)}</span>
  </div>
}
/* v13 — от v11: стена — все матчи дня, одна афиша выделена; каждые 6 с или колёсиком над баннером стена переезжает к следующему топ-матчу, карточка слева меняется */
function B13({ M, now, v14, v16 }: { M: LM[]; now: number; v14?: boolean; v16?: boolean }) {
  const C = 7, tiles = Array.from({ length: 35 }, (_, i) => M[(i * 3) % M.length])
  const T = topOf(M, 5), spots = [16, 9, 24, 11, 22], [k, setK] = useState(0), n = T.length, f = k % n, at = spots[f]
  tiles[at] = T[f]
  useEffect(() => { const h = setTimeout(() => setK((x) => x + 1), 6000); return () => clearTimeout(h) }, [k])
  // колесо / свайп над баннером — к следующему топ-матчу (страница при этом не крутится)
  const box = useRef<HTMLDivElement>(null), lock = useRef(0)
  useEffect(() => { const el = box.current; if (!el) return
    const fn = (e: WheelEvent) => { e.preventDefault(); const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY, t = Date.now(); if (Math.abs(d) < 8 || t - lock.current < 700) return; lock.current = t; setK((x) => (x + (d > 0 ? 1 : n - 1)) % (n * 100)) }
    el.addEventListener('wheel', fn, { passive: false }); return () => el.removeEventListener('wheel', fn) }, [n])
  const top = T[f], col = at % C, row = Math.floor(at / C)
  const go = (d: number) => setK((x) => (x + d + n * 100) % (n * 100))
  const la = img((DB() as any).team(top.a)?.logo), lb = img((DB() as any).team(top.b)?.logo)
  return <div className={'bx b9 b11 b13' + (v14 ? ' b14' : '') + (v16 ? ' b16' : '')} ref={box}>
    {v14 && <span className="b14-tint" key={'t' + top.id}>{la && <img className="a" src={la} alt="" />}{lb && <img className="b" src={lb} alt="" />}</span>}
    <span className="b13-stage"><span className="b13-wall" style={{ ['--c' as string]: col, ['--r' as string]: row }}>{tiles.map((m, i) => { const lv = m.state === 'live' || m.state === 'draft', on = i === at
      return <span key={i} className={'b9-p b11-p b13-p' + (lv ? ' is-live' : '') + (on ? ' is-on' : '')}><span className="b9-pb"><img src={img((DB() as any).team(m.a)?.logo)} alt="" /><img src={img((DB() as any).team(m.b)?.logo)} alt="" /></span>
        {lv && <span className="b11-lv"><i />LIVE</span>}<TeamLogo team={m.a} size={on ? 40 : 30} /><b className="num">{m.state === 'soon' ? 'vs' : m.series.join(':')}</b><TeamLogo team={m.b} size={on ? 40 : 30} /></span> })}</span></span>
    <span className="b9-veil b11-veil" />
    <span className="b9-l"><span className="b9-eye">Сегодня — {M.length * 17} матчей · главный {f + 1} из {n}</span><span className="b9-h b11-h">{why(top).tag}</span>
      <span className="b9-card b11-card" key={top.id}><span className="b11-cardh"><LivePill m={top} />{top.state === 'soon' && <span className="b12-soon"><Icon name="clock" size={14} />Скоро</span>}</span>
        <span className="b11-vs"><span className="b10-t"><TeamLogo team={top.a} size={36} /><b>{short(top.a)}</b></span>{top.state === 'soon' ? <b className="b13-in">через {Math.max(0, Math.round((top.start! - now) / 60000))} мин</b> : <b className="num">{top.series[0]}<i>:</i>{top.series[1]}</b>}<span className="b10-t is-b"><b>{short(top.b)}</b><TeamLogo team={top.b} size={36} /></span></span>
        <span className="b11-tour">{tourOf(top.tour).name} · {top.stage}</span>
        {v14 && <span className="b14-more" key={'m' + top.id}>{top.state === 'live' ? <span className="b14-g"><MiniMG m={top} h={36} noVal clean /></span> : null}<span className="b14-fact"><Icon name="bolt" size={12} />{top.facts[1] ?? top.facts[0]}</span></span>}</span>
      {v14 ? <span className="b14-nav"><button type="button" className="b14-ar" onClick={() => go(-1)} aria-label="Предыдущий"><Icon name="chevron-left" size={18} /></button>
          <span className="b14-seg">{T.map((x, i) => <button type="button" key={x.id} className={'b12-s' + (i === f ? ' is-on' : i < f ? ' is-done' : '')} onClick={() => setK(i)} aria-label={short(x.a) + ' — ' + short(x.b)}><span className="b12-bar"><i key={k} /></span></button>)}</span>
          <button type="button" className="b14-ar" onClick={() => go(1)} aria-label="Следующий"><Icon name="chevron-right" size={18} /></button></span>
        : <span className="b13-dots">{T.map((x, i) => <button type="button" key={x.id} className={i === f ? 'is-on' : undefined} onClick={() => setK(i)} aria-label={short(x.a) + ' — ' + short(x.b)} />)}<small>колесо — к следующему</small></span>}</span>
  </div>
}

/* v15 — от v12: вместо рендеров героев — настоящие фото с турниров (арена TI, игроки на сцене, стадион), фото на всю правую часть и медленно наезжает */
const PHOTO = ['_db/img/news/707347.jpg', '_db/img/news/706071.jpg', '_db/img/news/707027.jpg', '_db/img/news/707292.jpg']
function B15({ M, now }: { M: LM[]; now: number }) {
  const T = topOf(M, 4), [k, setK] = useState(0), n = T.length, m = T[k % n]
  useEffect(() => { const h = setTimeout(() => setK((x) => (x + 1) % n), 7000); return () => clearTimeout(h) }, [k, n])
  const w = why(m), soon = m.state === 'soon'
  return <div className="bx b6 b10 b12 b15">
    {T.map((x, i) => <span key={x.id} className={'b15-ph' + (i === k % n ? ' is-on' : '')}><img src={img(PHOTO[i % PHOTO.length])} alt="" /></span>)}
    <span className="b15-veil" />
    <span className="b6-l b12-l" key={m.id}>
      <span className="b6-eye">{soon ? <span className="b12-soon"><Icon name="clock" size={14} />{Math.max(0, Math.round((m.start! - now) / 60000))} мин до старта</span> : <LivePill m={m} />}<span>{tourOf(m.tour).name} · {m.stage}</span></span>
      <span className="b6-h">{w.tag}.<br />{nm(m.a)} — {nm(m.b)}</span>
      <span className="b6-sub">{w.sub}</span>
      <span className="b6-act">{soon ? <button type="button" className="b6-btn is-main"><Icon name="bell" size={16} />Напомнить</button> : <button type="button" className="b6-btn is-main"><Icon name="play" size={16} />Смотреть матч</button>}<button type="button" className="b6-btn">Открыть матч</button></span>
    </span>
    {!soon && <span className="b10-sc" key={'s' + m.id}><span className="b10-t"><TeamLogo team={m.a} size={28} /><b>{short(m.a)}</b></span><b className="b10-n"><Score m={m} /></b><span className="b10-t is-b"><b>{short(m.b)}</b><TeamLogo team={m.b} size={28} /></span></span>}
    <span className="b12-seg">{T.map((x, i) => <button type="button" key={x.id} className={'b12-s' + (i === k % n ? ' is-on' : i < k % n ? ' is-done' : '')} onClick={() => setK(i)}>
      <span className="b12-bar"><i key={k} /></span><span className="b12-lb"><TeamLogo team={x.a} size={14} />{short(x.a)} — {short(x.b)}<TeamLogo team={x.b} size={14} /></span></button>)}</span>
  </div>
}

export function Banner2({ k, M, now }: { k: number; M: LM[]; now: number }) {
  const [, tick] = useState(0)
  useEffect(() => { const h = setInterval(() => tick((x) => x + 1), 1000); return () => clearInterval(h) }, [])
  const live = topOf(M, 5), top = live[0], soon = [...M].filter((m) => m.state === 'soon').sort((a, b) => why(b).score - why(a).score)[0]
  if (!top) return null
  return <div className="bn-wrap">{k === 16 ? <B13 M={M} now={now} v14 v16 /> : k === 14 ? <B13 M={M} now={now} v14 /> : k === 15 ? <B15 M={M} now={now} /> : k === 12 ? <B12 M={M} now={now} /> : k === 13 ? <B13 M={M} now={now} /> : k === 10 ? <B10 m={top} /> : k === 11 ? <B11 M={M} /> : k === 5 ? <B5 m={top} /> : k === 6 ? <B6 m={top} /> : k === 7 ? <B7 m={top} /> : k === 8 ? <B8 m={soon ?? top} now={now} /> : <B9 M={M} now={now} />}</div>
}
