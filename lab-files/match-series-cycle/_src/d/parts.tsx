/** (D) Блоки цикла серии, которых нет в движке: победитель поверх графика, итоги карты в паузе (MVP + 10 игроков), история драфта, факты серии, итоги карт, описание серии */
import { useState, type ReactNode } from 'react'
import { TeamLogo } from '@/atoms/TeamLogo'
import { DraftHero } from '@/common/DraftHero'
import { heroImg } from '@/match/data/refs'
import goat from './goat.svg'
import { A, B, BO, MAPS_INFO, TOUR, clock, factsAt, kfmt, mvpOf, playedMaps, team, type MapInfo, type Stage } from './data'

export function W({ title, extra, children, className, id }: { title?: ReactNode; extra?: ReactNode; children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={'dc-w' + (className ? ' ' + className : '')}>
    {title && <div className="dc-w__hd"><h2>{title}</h2>{extra}</div>}
    {children}
  </section>
}

/** Конец карты: поверх графика — маскот, победитель, счёт по фрагам и время */
export function WinnerOverlay({ m }: { m: MapInfo }) {
  return <div className="dc-win" role="status">
    <img className="dc-win__goat" src={goat} alt="" />
    <div className="dc-win__txt">
      <span className="dc-win__map">Map {m.n} · {clock(m.dur)}</span>
      <span className="dc-win__team"><TeamLogo team={m.winner} size={40} alt="" /><b>{team(m.winner).name}</b></span>
      <span className="dc-win__big">Победа</span>
      <span className="dc-win__kills"><TeamLogo team={A} size={16} alt="" />{m.kills[0]} : {m.kills[1]}<TeamLogo team={B} size={16} alt="" /></span>
    </div>
  </div>
}

/** Пауза до следующего драфта: MVP с героем и десять игроков друг напротив друга по позициям */
export function PauseBoard({ m, timer, compact }: { m: MapInfo; timer: boolean; compact?: boolean }) {
  const mvp = mvpOf(m)
  const by = (t: number) => m.players.filter((p) => p.team === t)
  const [a, b] = [by(A), by(B)]
  const maxNw = Math.max(...m.players.map((p) => p.nw))
  const next = m.n < BO ? `Map ${m.n + 1}` : null
  return <div className={'dc-pause' + (compact ? ' dc-pause--compact' : '')}>
    <div className="dc-pause__hd">
      <span>Итоги Map {m.n}</span>
      {next && <span className="dc-pause__next">{timer ? <>Драфт {next} через <b>4:12</b></> : <>Ждём драфт {next}</>}</span>}
    </div>
    <div className="dc-pause__body">
      <div className="dc-mvp">
        <img className="dc-mvp__hero" src={heroImg(mvp.hero)} alt="" />
        <div className="dc-mvp__info">
          <span className="dc-mvp__tag">MVP карты <small>пример</small></span>
          <b className="dc-mvp__nick">{mvp.nick}</b>
          <span className="dc-mvp__sub"><TeamLogo team={mvp.team} size={16} alt="" />{mvp.heroName}</span>
          <dl className="dc-mvp__nums">
            <div><dt>K/D/A</dt><dd>{mvp.k}/{mvp.d}/{mvp.a}</dd></div>
            <div><dt>Net Worth</dt><dd>{kfmt(mvp.nw)}</dd></div>
            <div><dt>GPM</dt><dd>{mvp.gpm}</dd></div>
            <div><dt>Урон</dt><dd>{kfmt(mvp.dmg)}</dd></div>
          </dl>
        </div>
      </div>
      <div className="dc-ladder" role="table" aria-label={`Игроки Map ${m.n}`}>
        <div className="dc-ladder__row dc-ladder__row--hd" role="row">
          <span className={'dc-ladder__tm' + (m.winner === A ? ' is-win' : '')}><TeamLogo team={A} size={16} alt="" />{team(A).name}</span>
          <span>K/D/A</span><span>NW</span><span />
          <span>NW</span><span>K/D/A</span>
          <span className={'dc-ladder__tm dc-ladder__tm--end' + (m.winner === B ? ' is-win' : '')}>{team(B).name}<TeamLogo team={B} size={16} alt="" /></span>
        </div>
        {a.map((x, i) => { const y = b[i]; return <div key={x.steam} className="dc-ladder__row" role="row">
          <span className="dc-ladder__pl"><DraftHero hero={x.hero} state="pick" size={24} /><b className={x === mvp ? 'is-mvp' : ''}>{x.nick}</b></span>
          <span className="dc-num">{x.k}/{x.d}/{x.a}</span>
          <span className="dc-num dc-nw"><i style={{ width: `${(x.nw / maxNw) * 100}%` }} />{kfmt(x.nw)}</span>
          <span className="dc-ladder__pos">{i + 1}</span>
          <span className="dc-num dc-nw dc-nw--end"><i style={{ width: `${(y.nw / maxNw) * 100}%` }} />{kfmt(y.nw)}</span>
          <span className="dc-num">{y.k}/{y.d}/{y.a}</span>
          <span className="dc-ladder__pl dc-ladder__pl--end"><b className={y === mvp ? 'is-mvp' : ''}>{y.nick}</b><DraftHero hero={y.hero} state="pick" size={24} /></span>
        </div> })}
      </div>
    </div>
  </div>
}

/** История драфта серии компактно: по строке пиков на команду у каждой карты */
export function DraftHistory({ stage, bare }: { stage: Stage; bare?: boolean }) {
  const maps = MAPS_INFO.filter((m) => m.n < stage.map || (m.n === stage.map && stage.kind !== 'draft' && stage.kind !== 'pre'))
  const body = maps.length ? <div className="dc-dh">{maps.map((m) => <div key={m.n} className="dc-dh__map">
    <span className="dc-dh__n">Map {m.n}</span>
    {[A, B].map((t) => <span key={t} className={'dc-dh__side' + (m.n !== stage.map || stage.kind !== 'live' ? (m.winner === t ? ' is-win' : ' is-lose') : '')}>
      <TeamLogo team={t} size={16} alt="" />
      {m.picks[t].map((h) => <DraftHero key={h} hero={h} state="pick" side={t === m.radiant ? 'radiant' : 'dire'} size={24} />)}
    </span>)}
  </div>)}</div> : <p className="dc-empty">Появится после первого драфта</p>
  return bare ? body : <W title="История драфта">{body}</W>
}

export function Facts({ stage, bare, limit }: { stage: Stage; bare?: boolean; /** дирижёр 14.12 (лента): показывать только последние N, остальные — по кнопке */ limit?: number }) {
  const all = factsAt(stage), [more, setMore] = useState(false)
  const list = limit && !more ? all.slice(0, limit) : all
  const body = all.length ? <><ol className="dc-facts">{list.map((f, i) => <li key={i} className={f.fresh ? 'is-fresh' : ''}><span>{f.t}</span>{f.text}</li>)}</ol>
    {limit && all.length > limit && <button type="button" className="dc-more" onClick={() => setMore((x) => !x)}>{more ? 'Свернуть' : `Все факты · ${all.length}`}</button>}</>
    : <p className="dc-empty">Факты появятся с началом серии</p>
  return bare ? body : <W title="Факты серии" extra={<small className="dc-w__note">пример</small>}>{body}</W>
}

/** Итоги сыгранных карт строками — для «О серии» и ленты */
export function MapRecap({ m, onOpen }: { m: MapInfo; onOpen?: () => void }) {
  const mvp = mvpOf(m)
  return <div className="dc-recap">
    <button type="button" className="dc-recap__map" onClick={onOpen}>Map {m.n}</button>
    <span className="dc-recap__win"><TeamLogo team={m.winner} size={20} alt="" /><b>{team(m.winner).name}</b></span>
    <span className="dc-num">{m.kills[0]} : {m.kills[1]}</span>
    <span className="dc-num dc-muted">{clock(m.dur)}</span>
    <span className="dc-recap__mvp"><DraftHero hero={mvp.hero} state="pick" size={20} />MVP {mvp.nick}</span>
  </div>
}

export function SeriesResults({ stage, onOpen }: { stage: Stage; onOpen: (n: number) => void }) {
  const maps = playedMaps(stage)
  if (!maps.length) return null
  return <W title="Карты серии">{maps.map((m) => <MapRecap key={m.n} m={m} onOpen={() => onOpen(m.n)} />)}</W>
}

/** Открытое описание серии для поиска (GS-046/047) — в самом низу, под статистикой */
export function Seo() {
  return <section className="dc-seo">
    <h2>О матче {team(A).name} — {team(B).name}</h2>
    <p>{team(A).name} и {team(B).name} встречаются в серии до {Math.ceil(BO / 2)} побед ({`Bo${BO}`}) на {TOUR.name}, стадия — {TOUR.stage.toLowerCase()}. На странице — драфт и график золота каждой карты, MVP и показатели игроков, статистика команд до серии. ‼️ Текст — пример.</p>
  </section>
}

/** Полка: карточки-заголовки, раскрывается одна (вариант «Полка») */
export function Shelf({ items, initial }: { items: { key: string; title: string; hint: string; body: ReactNode }[]; initial: string }) {
  const [open, setOpen] = useState(initial)
  const cur = items.find((x) => x.key === open)
  return <div className="dc-shelf">
    <div className="dc-shelf__heads" role="tablist">{items.map((x) => <button key={x.key} type="button" role="tab" aria-selected={x.key === open} className={'dc-shelf__head' + (x.key === open ? ' is-on' : '')} onClick={() => setOpen(x.key === open ? '' : x.key)}>
      <b>{x.title}</b><span>{x.hint}</span>
    </button>)}</div>
    {cur && <div className="dc-shelf__body">{cur.body}</div>}
  </div>
}

/** v36 (дирижёр 14.12): драфт карты строкой — в блоке «Map N · итог», не в правой колонке. Слева пики A, справа — B; у проигравшей бледнее. Баны не показываем — строка крестиков читалась как шум */
export function DraftRow({ m, live, label }: { m: MapInfo; live?: boolean; /** подпись «Драфт» слева — когда у блока нет своего заголовка */ label?: boolean }) {
  const side = (t: number, end?: boolean) => <span className={'dc-dr__side' + (end ? ' dc-dr__side--end' : '') + (!live && m.winner !== t ? ' is-lose' : '')}>
    <TeamLogo team={t} size={20} alt="" />
    <span className="dc-dr__picks">{m.picks[t].map((h) => <DraftHero key={h} hero={h} state="pick" side={t === m.radiant ? 'radiant' : 'dire'} size={32} />)}</span>
  </span>
  return <div className="dc-dr">{label && <span className="dc-dr__t">Драфт</span>}{side(A)}{side(B, true)}</div>
}

/** v39: драфт карты столбиками — две команды рядом, по 5 пиков сверху вниз (слева от графика) */
export function DraftCol({ m, live }: { m: MapInfo; live?: boolean }) {
  return <div className="dc-dcol">{[A, B].map((t) => <div key={t} className={'dc-dcol__side' + (!live && m.winner !== t ? ' is-lose' : '')}>
    <TeamLogo team={t} size={20} alt="" />
    {m.picks[t].map((h) => <DraftHero key={h} hero={h} state="pick" side={t === m.radiant ? 'radiant' : 'dire'} size={36} />)}
  </div>)}</div>
}
