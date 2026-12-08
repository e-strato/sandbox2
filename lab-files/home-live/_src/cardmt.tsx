/** v13–v14 (дирижёр 07.12 по v10–v12: «команды — как на странице матча, тоже мигают; Кэф, Лайв, Ценность убрать — не используем;
 *  череп непонятен — счёт карт по-другому; над графиком есть место — туда Gold / Kills»).
 *  Команды — языком блока команд страницы матча (MapTeams: имя, сторона Radiant / Dire, форма точками), счёт карт — «1 : 1», как в шапке матча.
 *  Над мини-графиком — строка Gold · Kills · Kills · Gold, как в центре блока команд матча; перевес — золотым, смена — вспышкой. ‼️ Данные выдуманные. */
import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { img, DB } from '@/data/db'
import { Button } from '@/atoms/Button'
import { Form } from '@/atoms/Form'
import { EntityTag } from '@/atoms/EntityTag'
import { SIcon } from '@/engine/schedule/icons'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead, short, HEROES, nick, CM, draftTurn } from './sim'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Avatar } from '@/atoms/Avatar'
import { Icon } from '@/atoms/Icon'
import { Segment } from '@/atoms/Segment'
import { Facts, PreBanner, useFresh, until } from './parts'
import { DraftMini } from './cards'
import { MiniMG } from './cardmc'

/** v42: герои команды — у драфта из драфта, у идущей / завершённой карты ‼️ выдуманные (5 по id матча, без повторов) */
const heroes = (m: LM, i: 0 | 1): (string | null)[] => {
  if (m.state === 'draft' && m.draft) return Array.from({ length: 5 }, (_, k) => m.draft!.picks[i][k] ?? null)
  if (m.state === 'soon') return Array(5).fill(null)
  let h = 0; for (const c of m.id) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return Array.from({ length: 5 }, (_, k) => HEROES[(h + (i * 5 + k) * 7) % HEROES.length])
}
/** v44: линия героя по позиции 1–5 — Easy (лёгкая), Mid, Hard (сложная), Hard, Easy; процент ‼️ выдуманный (30–65 по id матча) */
const LANE = ['Easy', 'Mid', 'Hard', 'Hard', 'Easy'] as const
const lanePct = (m: LM, i: 0 | 1, k: number) => { let h = 7; for (const c of m.id) h = (h * 33 + c.charCodeAt(0)) >>> 0; return 30 + ((h + i * 13 + k * 29) % 36) }
/** v47–v48: драфт справа вместо графика — пики и баны обеих команд + таймер. На драфте — из драфта и таймер хода,
 *  на идущей карте ‼️ баны выдуманные (7 на команду, без повторов с пиками), таймер — время карты. */
function DraftPanel({ m, lay }: { m: LM; lay: 'row' | 'stack' | 'mini' }) {
  const d = m.draft, dr = m.state === 'draft' && d
  const picks = [0, 1].map((i) => heroes(m, i as 0 | 1))
  let h = 3; for (const c of m.id) h = (h * 37 + c.charCodeAt(0)) >>> 0
  const used = new Set(picks.flat()), pool = HEROES.filter((x) => !used.has(x))
  const bans = [0, 1].map((i) => dr ? Array.from({ length: 7 }, (_, k) => d!.bans[i][k] ?? null) : Array.from({ length: 7 }, (_, k) => pool[(h + i * 7 + k) % pool.length]))
  const cap = dr ? `Ход ${Math.min(d!.step + 1, 24)} / 24` : m.state === 'done' ? 'Итог' : `Карта ${m.map}`
  const tm = dr ? `0:${String(Math.max(0, d!.left)).padStart(2, '0')}` : clock(m.t)
  const P = (i: number, size: number) => <span className="hl-dr__p">{picks[i].map((x, k) => <span key={k} className="hl-dr__slot"><HeroIcon hero={x} size={size} /></span>)}</span>
  const B = (i: number, size: number) => <span className="hl-dr__b">{bans[i].map((x, k) => <span key={k} className="hl-dr__ban"><HeroIcon hero={x} size={size} ban={!!x} /></span>)}</span>
  const T = <span className="dr47__tm"><span className="dr47__cap">{cap}</span><b className="num">{tm}</b></span>
  // v50: вместе с графиком — время строкой сверху, под графиком драфт двумя строками без середины
  if (lay === 'mini') return <div className="lv50">
    <div className="lv50__hd"><span>{cap}</span><b className="num">{tm}</b></div>
    {m.state !== 'draft' && <MiniMG m={m} h={56} noVal clean split />}
    <div className="hl-dr dr48 lv50__dr"><div className="hl-dr__r is-a">{P(0, 22)}{B(0, 12)}</div><div className="hl-dr__r is-b">{P(1, 22)}{B(1, 12)}</div></div>
  </div>
  if (lay === 'row') return <div className="dr47">
    <div className="dr47__top"><span className="hl-dr__r is-a">{P(0, 22)}</span>{T}<span className="hl-dr__r is-b">{P(1, 22)}</span></div>
    <div className="dr47__bans">{B(0, 12)}{B(1, 12)}</div>
  </div>
  return <div className="hl-dr dr48">
    <div className="hl-dr__r is-a">{P(0, 28)}{B(0, 14)}</div>
    <div className="hl-dr__mid"><span>{cap}</span><span className="hl-dr__left num">{tm}</span></div>
    <div className="hl-dr__r is-b">{P(1, 28)}{B(1, 14)}</div>
  </div>
}
/** v49: до матча справа — часы как в обложке матча (MatchCover, «до начала»): день, время старта плитками, «Сейчас → время» с полосой и сколько осталось */
function PreClock({ m, now }: { m: LM; now: number }) {
  const ms = Math.max(0, m.start! - now), n = Math.round(ms / 60000), st = new Date(m.start!), nw = new Date(now)
  const hm = `${String(st.getHours()).padStart(2, '0')}:${String(st.getMinutes()).padStart(2, '0')}`
  const day = st.toDateString() === nw.toDateString() ? 'Сегодня' : new Date(now + 86400000).toDateString() === st.toDateString() ? 'Завтра' : st.toLocaleDateString('ru', { day: 'numeric', month: 'long' })
  const left = n >= 60 ? `${Math.floor(n / 60)} ч ${n % 60} мин` : `${n} мин`, p = Math.max(0.05, Math.min(1, 1 - ms / (3 * 3600000)))
  return <div className="pc49">
    <span className="pc49__top"><SIcon name="clock" />{day}</span>
    <span className="pc49__flip num">{hm.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span>
    <span className="pc49__tl"><span>Сейчас</span><span className="pc49__ln" style={{ '--p': p } as CSSProperties}><em>{left}</em></span><b>{hm}</b></span>
  </div>
}
/** v51: драфт как на странице матча (MapDraft v1, «Стандартный драфт» v9): строка «чей ход», два блока команд — имя, сторона, резерв;
 *  5 пиков и 7 банов с номером хода в уголке, текущая ячейка обведена и с таймером хода. ‼️ Резерв выдуманный. */
function DraftStd({ m }: { m: LM }) {
  const d = m.draft!, [side, ban] = draftTurn(d), cur = Math.min(d.step, 23)
  const num: [number[], number[]][] = [[[], []], [[], []]]   // [команда][пики | баны] → номера ходов
  CM.forEach(([s, b], i) => num[s][b ? 1 : 0].push(i + 1))
  const slot = (s: 0 | 1, b: boolean, k: number) => { const hero = (b ? d.bans : d.picks)[s][k] ?? null, n = num[s][b ? 1 : 0][k], now = n === cur + 1
    return <span key={k} className={'ds51__s' + (b ? ' is-ban' : '') + (now ? ' is-now' : '')}><b className="ds51__n num">{n}</b>{hero ? <HeroIcon hero={hero} size={b ? 16 : 24} ban={b} /> : now ? <i className="num">{b ? Math.max(0, d.left) : '0:' + String(Math.max(0, d.left)).padStart(2, '0')}</i> : null}</span> }
  const team = (s: 0 | 1) => <div className={'ds51__t is-' + (s ? 'b' : 'a') + (side === s ? ' is-turn' : '')}>
    <div className="ds51__hd"><span className="ds51__nm">{short(s ? m.b : m.a)}</span><span className={'ds51__side is-' + (s ? 'b' : 'a')}>{s ? 'Dire' : 'Radiant'}</span><span className="ds51__res num" title="Резерв времени">{s ? '1:52' : '2:10'}</span></div>
    <div className="ds51__ln"><div className="ds51__pk">{[0, 1, 2, 3, 4].map((k) => slot(s, false, k))}</div>
    <div className="ds51__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => slot(s, true, k))}</div></div>
  </div>
  return <div className="ds51">
    <div className="ds51__st"><b>{short(side ? m.b : m.a)}</b> {ban ? 'бан' : 'пик'} · ход {cur + 1} из 24</div>
    <div className="ds51__row">{team(0)}{team(1)}</div>
  </div>
}
/** v54: баны на идущей / завершённой карте ‼️ выдуманные — 7 на команду из героев, которых нет в пиках */
const bansOf = (m: LM): string[][] => {
  if (m.state === 'draft' && m.draft) return m.draft.bans
  const used = new Set([0, 1].flatMap((i) => heroes(m, i as 0 | 1))), pool = HEROES.filter((x) => !used.has(x))
  let h = 3; for (const c of m.id) h = (h * 37 + c.charCodeAt(0)) >>> 0
  return [0, 1].map((i) => Array.from({ length: 7 }, (_, k) => pool[(h + i * 7 + k) % pool.length]))
}
/** v54: драфт как в Figma (дирижёр 08.12, узел 2049:227): друг под другом — баны и пики первой команды, строка «чей ход», пики и баны второй.
 *  Пики стоят на одной линии со строкой своей команды. Номер хода в уголке, текущая ячейка обведена с таймером — как v51. */
function DraftFig({ m }: { m: LM }) {
  const d = m.draft!, [side, ban] = draftTurn(d), cur = Math.min(d.step, 23)
  const num: [number[], number[]][] = [[[], []], [[], []]]
  CM.forEach(([s, b], i) => num[s][b ? 1 : 0].push(i + 1))
  const slot = (s: 0 | 1, b: boolean, k: number) => { const hero = (b ? d.bans : d.picks)[s][k] ?? null, n = num[s][b ? 1 : 0][k], now = n === cur + 1
    return <span key={k} className={'ds51__s' + (b ? ' is-ban' : '') + (now ? ' is-now' : '')}><b className="ds51__n num">{n}</b>{hero ? <HeroIcon hero={hero} size={b ? 16 : 24} ban={b} /> : now ? <i className="num">{b ? Math.max(0, d.left) : '0:' + String(Math.max(0, d.left)).padStart(2, '0')}</i> : null}</span> }
  const pk = (s: 0 | 1) => <div className="d54__pk">{[0, 1, 2, 3, 4].map((k) => slot(s, false, k))}</div>
  const bn = (s: 0 | 1) => <div className="d54__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => slot(s, true, k))}</div>
  return <div className="d54">{bn(0)}{pk(0)}<div className="ds51__st d54__st"><b>{short(side ? m.b : m.a)}</b> {ban ? 'бан' : 'пик'} · ход {cur + 1} из 24</div>{pk(1)}{bn(1)}</div>
}
/** v54: все герои игры сеткой (Никита на созвоне 08.12 — как на трансляции): выбранные — рамкой цвета стороны, забаненные — крестом */
function HeroBoard({ m }: { m: LM }) {
  const all = Object.keys((DB() as any).data.heroes as Record<string, unknown>).sort()
  const pk = [0, 1].map((i) => new Set(heroes(m, i as 0 | 1))), bn = new Set(bansOf(m).flat())
  return <div className="hb54">{all.map((h) => { const s = pk[0].has(h) ? ' is-a' : pk[1].has(h) ? ' is-b' : bn.has(h) ? ' is-ban' : ''
    return <span key={h} className={'hb54__h' + s}><HeroIcon hero={h} size={14} ban={s === ' is-ban'} /></span> })}</div>
}
/** v64: сетка всех героев на всю область — размер иконки подбирается по месту (самая крупная, при которой 127 героев влезают) */
function HeroBoardFill({ m }: { m: LM }) {
  const ref = useRef<HTMLDivElement>(null), [box, setBox] = useState<[number, number]>([0, 0])
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const f = () => setBox([el.clientWidth, el.clientHeight]); const ro = new ResizeObserver(f); ro.observe(el); f(); return () => ro.disconnect() }, [])
  const all = Object.keys((DB() as any).data.heroes as Record<string, unknown>).sort(), g = 2, [W, H] = box
  let sz = 10, cols = 1
  for (let t = 40; t >= 10; t--) { const c = Math.floor((W + g) / (t + g)), r = Math.ceil(all.length / Math.max(1, c)); if (c > 0 && r * (t + g) - g <= H) { sz = t; cols = c; break } }
  const pk = [0, 1].map((i) => new Set(heroes(m, i as 0 | 1))), bn = new Set(bansOf(m).flat())
  return <div ref={ref} className="hb64">{W > 0 && <div className="hb64__g" style={{ gridTemplateColumns: `repeat(${cols}, ${sz}px)` }}>{all.map((h) => { const s = pk[0].has(h) ? ' is-a' : pk[1].has(h) ? ' is-b' : bn.has(h) ? ' is-ban' : ''
    return <span key={h} className={'hb54__h' + s}><HeroIcon hero={h} size={sz} ban={s === ' is-ban'} /></span> })}</div>}</div>
}
/** v64: до матча — без «Скоро · день · через N» и полосы «Сейчас»: больше суток до начала — дата и время старта; меньше суток — обратный отсчёт и «Скоро» */
function PreFill64({ m, now }: { m: LM; now: number }) {
  const ms = Math.max(0, m.start! - now), st = new Date(m.start!), p2 = (n: number) => String(n).padStart(2, '0')
  const soon = ms < 86400000, day = st.toLocaleDateString('ru', { day: 'numeric', month: 'long' })
  const big = soon ? `${p2(Math.floor(ms / 3600000))}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)}` : `${p2(st.getHours())}:${p2(st.getMinutes())}`
  return <div className="r56">
    <div className="lv50__hd"><span className="m63">{soon ? 'Скоро' : day[0].toUpperCase() + day.slice(1)}</span><span /></div>
    <div className="r56__body"><span className="pc49__flip p56__flip num">{big.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span></div>
  </div>
}
/** v66–v68: до матча — три направления (дирижёр 08.12: «время показывать красивее, что-то добавить — пустовато»).
 *  cd — обратный отсчёт плитками с подписями (дни · часы · минуты); h2h — время и последние очные встречи ‼️ выдуманные;
 *  bg — время на фоне турнира: лого турнира крупно и тускло, место под брендинг турнира / спонсора (Никита на созвоне 08.12) */
const pl = (n: number, one: string, few: string, many: string) => { const t = n % 100, u = n % 10; return t > 10 && t < 20 ? many : u === 1 ? one : u > 1 && u < 5 ? few : many }
/** v73–v75: до матча — по центру время старта (МСК), внизу — сколько осталось (дирижёр 08.12). Три подачи:
 *  a — время плитками + «МСК», внизу «До матча · 2 дня 01:51»; b — время плитками, внизу отсчёт маленькими плитками; c — время крупным текстом без плиток, внизу «До матча» и полоса-отсчёт */
function Pre73({ m, now, look }: { m: LM; now: number; look: 'a' | 'b' | 'c' }) {
  const ms = Math.max(0, m.start! - now), st = new Date(m.start!), p2 = (n: number) => String(n).padStart(2, '0')
  const wd = st.toLocaleDateString('ru', { weekday: 'short' }), date = wd[0].toUpperCase() + wd.slice(1) + ', ' + st.toLocaleDateString('ru', { day: 'numeric', month: 'long' })
  const hm = `${p2(st.getHours())}:${p2(st.getMinutes())}`, dd = Math.floor(ms / 86400000), hh = Math.floor(ms / 3600000) % 24, mm = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60
  const left = (dd ? `${dd} ${pl(dd, 'день', 'дня', 'дней')} ` : '') + `${p2(hh)}:${p2(mm)}:${p2(ss)}`
  const tiles = (txt: string, cls = '') => <span className={'pc49__flip p56__flip num ' + cls}>{txt.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span>
  return <div className={'r56 p73 p73--' + look}>
    <div className="lv50__hd"><span className="m63"><Icon name="calendar" size={14} />{date}</span><span /></div>
    <div className="r56__body p73__mid">{look === 'c' ? <b className="p73__big num">{hm}</b> : tiles(hm)}<small className="p73__tz">МСК</small></div>
    {look === 'b' ? <div className="p73__ft"><span>До матча</span>{tiles((dd ? p2(dd) + ':' : '') + `${p2(hh)}:${p2(mm)}:${p2(ss)}`, 'p73__sm')}</div>
      : look === 'c' ? <div className="p73__ft"><span>До матча</span><span className="pc49__ln p73__ln" style={{ '--p': Math.max(0.04, Math.min(1, 1 - ms / (3 * 86400000))) } as CSSProperties} /><b className="num">{left}</b></div>
      : <div className="p73__ft"><span>До матча</span><b className="num">{left}</b></div>}
  </div>
}
function Pre66({ m, now, kind, foot }: { m: LM; now: number; kind: 'cd' | 'h2h' | 'bg'; foot?: boolean | 'stake' | 'tv' | 'h2h' }) {
  const ms = Math.max(0, m.start! - now), st = new Date(m.start!), p2 = (n: number) => String(n).padStart(2, '0')
  const wd = st.toLocaleDateString('ru', { weekday: 'short' }), day = st.toLocaleDateString('ru', { day: 'numeric', month: 'long' })
  const date = wd[0].toUpperCase() + wd.slice(1) + ', ' + day, hm = `${p2(st.getHours())}:${p2(st.getMinutes())}`
  const dd = Math.floor(ms / 86400000), hh = Math.floor(ms / 3600000) % 24, mm = Math.floor(ms / 60000) % 60
  const tiles = (txt: string) => <span className="pc49__flip p56__flip num">{txt.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span>
  const hd = <div className="lv50__hd"><span className="m63">{date}</span><span />{kind !== 'cd' && <b className="num p66__hm">{kind === 'h2h' ? hm : ''}</b>}</div>
  if (kind === 'cd') return <div className="r56 p66">
    <div className="lv50__hd"><span className="m63">{foot && <Icon name="calendar" size={14} />}{date} · {hm}</span><span /></div>
    <div className="r56__body p66__cd">{[[dd, pl(dd, 'день', 'дня', 'дней')], [hh, pl(hh, 'час', 'часа', 'часов')], [mm, pl(mm, 'минута', 'минуты', 'минут')]].map(([v, l], i) => <span key={i} className="p66__u"><span className="pc49__flip p56__flip num">{p2(v as number).split('').map((c, j) => <span key={j}>{c}</span>)}</span><small>{l}</small></span>)}</div>
    {foot && (() => { const ok = [0, 1].reduce((n, i) => n + [0, 1, 2, 3, 4].filter((k) => ok54(i as 0 | 1, k)).length, 0)
      // v70–v72: другие идеи низа ‼️ данные выдуманные: на кону · где смотреть · личные встречи
      if (foot === 'stake') return <div className="p69"><span className="p69__ok is-gold"><Icon name="trophy" size={12} />Победитель — чемпион {tourOf(m.tour).short || tourOf(m.tour).name}</span><span title="Время московское">МСК</span></div>
      if (foot === 'tv') return <div className="p69"><span className="p69__ok is-tv"><Icon name="twitch" size={12} />Twitch · YouTube</span><span>RU · EN</span></div>
      if (foot === 'h2h') return <div className="p69"><span>Личные встречи</span><span className="p69__h2h"><EntityTag kind="team" id={m.a} size="s" label={short(m.a)} /><b className="num">2:1</b><EntityTag kind="team" id={m.b} size="s" label={short(m.b)} muted /></span></div>
      return <div className="p69"><span className={'p69__ok' + (ok === 10 ? ' is-all' : '')}><Icon name="check" size={12} />{ok} из 10 в составе</span><span title="Время московское">МСК</span></div> })()}
  </div>
  if (kind === 'h2h') { let h = 11; for (const c of m.id) h = (h * 31 + c.charCodeAt(0)) >>> 0
    const games = [0, 1, 2].map((k) => { const w = (h >> k) & 1, a = w ? 2 : (h >> (k + 3)) & 1, b = w ? (h >> (k + 5)) & 1 : 2; return { a, b, ago: ['3 месяца назад', '5 месяцев назад', '8 месяцев назад'][k] } })
    return <div className="r56 p66">{hd}
      <div className="r56__body p66__h2h"><span className="p66__cap">Очные встречи</span>{games.map((g, k) => <span key={k} className="p66__g"><EntityTag kind="team" id={m.a} size="s" label={short(m.a)} muted={g.a < g.b} /><b className="num">{g.a}:{g.b}</b><EntityTag kind="team" id={m.b} size="s" label={short(m.b)} muted={g.b < g.a} /><small>{g.ago}</small></span>)}</div>
    </div> }
  const tl = img(tourOf(m.tour).logo)
  return <div className="r56 p66 p66--bg">{tl && <img className="p66__art" src={tl} alt="" />}
    <div className="lv50__hd"><span className="m63">{date}</span><span /></div>
    <div className="r56__body">{tiles(hm)}</div>
    <span className="p66__tour">{tourOf(m.tour).name} · {m.stage}</span>
  </div>
}
/** v77–v79: драфт привязан к строкам таблицы слева (дирижёр 08.12: «чей ход» — ровно на линии разделителя команд, по вертикали; по горизонтали — от левого края, выиграть место).
 *  Положение строк команд и разделителя меряется у карточки (ResizeObserver), ряды драфта ставятся на те же высоты.
 *  one — у каждой команды одна строка: 5 пиков и 7 банов подряд, на высоте её строки; two — баны над / под пиками, блок по центру строки команды;
 *  line — как one, а «чей ход» лежит на линии: тонкая черта на всю ширину продолжает разделитель таблицы, надпись — на ней */
function DraftAnch({ m, map, mode, foot }: { m: LM; map?: ReactNode; mode: 'one' | 'two' | 'line'; foot?: boolean }) {
  const d = m.draft!, [side, ban] = draftTurn(d), cur = Math.min(d.step, 23)
  const num: [number[], number[]][] = [[[], []], [[], []]]
  CM.forEach(([s, b], i) => num[s][b ? 1 : 0].push(i + 1))
  const slot = (s: 0 | 1, b: boolean, k: number) => { const hero = (b ? d.bans : d.picks)[s][k] ?? null, n = num[s][b ? 1 : 0][k], now = n === cur + 1
    return <span key={(b ? 'b' : 'p') + k} className={'ds51__s d77__s' + (b ? ' is-ban' : '') + (now ? ' is-now' : '')}>{!now && <b className="ds51__n num">{n}</b>}{hero ? <HeroIcon hero={hero} ban={b} /> : now ? <i className="num">{b ? Math.max(0, d.left) : '0:' + String(Math.max(0, d.left)).padStart(2, '0')}</i> : null}</span> }
  const pk = (s: 0 | 1) => <span className="d77__pk">{[0, 1, 2, 3, 4].map((k) => slot(s, false, k))}</span>
  const bn = (s: 0 | 1) => <span className="d77__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => slot(s, true, k))}</span>
  const ref = useRef<HTMLDivElement>(null), [y, setY] = useState<[number, number, number] | null>(null)
  useLayoutEffect(() => { const el = ref.current, card = el?.closest('.mtc'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.mtc__r42'), p = el.getBoundingClientRect(); if (r.length < 2) return
      const a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect(); setY([a.top + a.height / 2 - p.top, a.bottom - p.top, b.top + b.height / 2 - p.top]) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect() }, [])
  const st = <span className="d77__st"><EntityTag kind="team" id={side ? m.b : m.a} size="s" label={short(side ? m.b : m.a)} /><span>{ban ? 'Бан' : 'Пик'} · Ход {cur + 1} из 24</span></span>
  const team = (s: 0 | 1) => mode === 'two' ? <span className={'d77__t is-two is-' + (s ? 'b' : 'a')}>{s ? <>{pk(s)}{bn(s)}</> : <>{bn(s)}{pk(s)}</>}</span> : <span className="d77__t">{pk(s)}{bn(s)}</span>
  return <div className={'r56 d77 d77--' + mode}>
    <div className="lv50__hd">{map}<span /></div>
    <div ref={ref} className="d77__body">{y && <>
      <div className="d77__at" style={{ top: y[0] }}>{team(0)}</div>
      <div className={'d77__at d77__mid' + (mode === 'line' ? ' is-line' : '')} style={{ top: y[1] }}>{st}</div>
      <div className="d77__at" style={{ top: y[2] }}>{team(1)}</div></>}</div>
    {foot && <div className="p73__ft"><span>Драфт</span><b className="num">0:{String(Math.max(0, d.left)).padStart(2, '0')}</b></div>}
  </div>
}
/** v56: до матча на всю правую часть — шапка как у графика (день · сколько осталось), крупные часы старта, снизу полоса «Сейчас — старт» */
function PreFill({ m, now, lead, tools }: { m: LM; now: number; lead?: ReactNode; tools?: ReactNode }) {
  const ms = Math.max(0, m.start! - now), n = Math.round(ms / 60000), st = new Date(m.start!), nw = new Date(now)
  const hm = `${String(st.getHours()).padStart(2, '0')}:${String(st.getMinutes()).padStart(2, '0')}`
  const day = st.toDateString() === nw.toDateString() ? 'Сегодня' : new Date(now + 86400000).toDateString() === st.toDateString() ? 'Завтра' : st.toLocaleDateString('ru', { day: 'numeric', month: 'long' })
  const left = n >= 60 ? `${Math.floor(n / 60)} ч ${n % 60} мин` : `${n} мин`, p = Math.max(0.05, Math.min(1, 1 - ms / (3 * 3600000)))
  return <div className="r56">
    <div className="lv50__hd">{lead}<span className="r56__day"><SIcon name="clock" />{day}</span><b className="num">через {left}</b>{tools}</div>
    <div className="r56__body"><span className="pc49__flip p56__flip num">{hm.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span></div>
    <div className="p56__tl"><span>Сейчас</span><span className="pc49__ln p56__ln" style={{ '--p': p } as CSSProperties} /><b className="num">{hm}</b></div>
  </div>
}
/** v56: драфт на всю правую часть — шапка «Драфт · Карта N · таймер хода», ряды на всю ширину: баны и пики первой команды, «чей ход», пики и баны второй */
function DraftFill({ m, lead, map, tools, v64, sq }: { m: LM; lead?: ReactNode; map?: ReactNode; tools?: ReactNode; v64?: boolean; sq?: boolean }) {
  const d = m.draft!, [side, ban] = draftTurn(d), cur = Math.min(d.step, 23)
  const num: [number[], number[]][] = [[[], []], [[], []]]
  CM.forEach(([s, b], i) => num[s][b ? 1 : 0].push(i + 1))
  const slot = (s: 0 | 1, b: boolean, k: number) => { const hero = (b ? d.bans : d.picks)[s][k] ?? null, n = num[s][b ? 1 : 0][k], now = n === cur + 1
    return <span key={k} className={'ds51__s d56__s' + (b ? ' is-ban' : '') + (now ? ' is-now' : '')}>{!now && <b className="ds51__n num">{n}</b>}{hero ? <HeroIcon hero={hero} look={sq ? 'icon' : 'portrait'} ban={b} /> : now ? <i className="num">{b ? Math.max(0, d.left) : '0:' + String(Math.max(0, d.left)).padStart(2, '0')}</i> : null}</span> }
  const pk = (s: 0 | 1) => <div className="d56__pk">{[0, 1, 2, 3, 4].map((k) => slot(s, false, k))}</div>
  const bn = (s: 0 | 1) => <div className="d56__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => slot(s, true, k))}</div>
  return <div className="r56">
    <div className="lv50__hd">{map ? <>{map}<span /></> : lead ? <>{lead}<span>Карта {m.map}</span></> : <span>Драфт · Карта {m.map}</span>}{!v64 && <b className="num">0:{String(Math.max(0, d.left)).padStart(2, '0')}</b>}{tools}</div>
    <div className="r56__body d56">{bn(0)}{pk(0)}{v64 ? <div className="ds51__st d56__st d64__st"><EntityTag kind="team" id={side ? m.b : m.a} size="s" label={short(side ? m.b : m.a)} /><span>{ban ? 'Бан' : 'Пик'} · Ход {cur + 1} из 24</span></div>
      : <div className="ds51__st d56__st"><b>{short(side ? m.b : m.a)}</b> {ban ? 'бан' : 'пик'} · ход {cur + 1} из 24</div>}{pk(1)}{bn(1)}</div>
  </div>
}
/** v55: график на всю высоту правой части — высота берётся у места (ResizeObserver), а не числом */
function GraphFill({ m, lean }: { m: LM; lean?: boolean }) {
  const ref = useRef<HTMLDivElement>(null), [h, setH] = useState(0)
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(() => setH(Math.floor(el.clientHeight))); ro.observe(el); setH(Math.floor(el.clientHeight)); return () => ro.disconnect() }, [])
  return <div ref={ref} className="g55">{h > 40 && <MiniMG m={m} h={h} clean split axes noVal={lean} noNow={lean} />}</div>
}
/** v54: игрок до матча — фото (нет — заглушка), ник и отметка «подтверждён на матч». ‼️ Неподтверждённый — 4-й слот второй команды, для показа */
const ok54 = (i: 0 | 1, k: number) => !(i === 1 && k === 3)
const stop = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation() }
/** вспышка при смене значения — как mt9__pulse блока команд матча */
export function Flash({ v, className }: { v: string | number; className?: string }) {
  const [n, setN] = useState(0), prev = useRef(v)
  useEffect(() => { if (prev.current !== v) { prev.current = v; setN((x) => x + 1) } }, [v])
  return <span className={'mtc__v ' + (className ?? '')}>{n > 0 && <i key={n} className="mtc__pulse" />}<b key={'b' + n} className={n ? 'hl-bump' : undefined}>{v}</b></span>
}

export function CardMT({ m, now, lay, mid, v16, v17, v41, v42, v43, v44, v45, v46, dr, v49, v51, v52, v54, v55, v56, v57, v58, v59, v60, v61, v62, v63, v64, v65, pre66, v69, pre73, v76, dr77, v80, v81, v82 }: { m: LM; now: number; lay: 'row' | 'stack'; mid?: boolean; v16?: boolean; v17?: boolean; v41?: boolean; v42?: boolean; v43?: boolean; v44?: boolean; v45?: boolean; v46?: boolean; dr?: 'row' | 'stack' | 'mini'; v49?: boolean; v51?: boolean; v52?: boolean; v54?: boolean; v55?: boolean; v56?: boolean; v57?: boolean; v58?: boolean; v59?: boolean; v60?: boolean; v61?: boolean; v62?: boolean; v63?: boolean; v64?: boolean; v65?: boolean; pre66?: 'cd' | 'h2h' | 'bg'; v69?: boolean | 'stake' | 'tv' | 'h2h'; pre73?: 'a' | 'b' | 'c'; v76?: boolean; dr77?: 'one' | 'two' | 'line'; v80?: boolean; v81?: boolean; v82?: boolean }) {
  const fresh = useFresh(m), live = m.state === 'live', on = live || m.state === 'done', t = tourOf(m.tour), tl = img(t.logo), L = lead(m)
  const lose = (i: number) => m.state === 'done' && m.series[i] < m.series[1 - i]
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a, s = (DB() as any).teamStats(m.tour, id)
    return <div className={'mtc__tm is-' + (i ? 'b' : 'a') + (lose(i) ? ' is-lose' : '') + (fresh && fresh.side === i ? ' is-hit' : '')}>
      <EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(i)} />
      <span className="mtc__sd"><span className={'mtc__side is-' + (i ? 'b' : 'a')}>{i ? 'Dire' : 'Radiant'}</span>{s?.form && <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} />}</span>
    </div> }
  const score = <div className="mtc__sc num"><b className={lose(0) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[0]}</b><span>:</span><b className={lose(1) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[1]}</b></div>
  // v41 (дирижёр 08.12): основа v17, команды — строками друг под другом, как в v28: имя · сторона · форма в строку, справа — счёт карт
  const row41 = (i: 0 | 1) => { const id = i ? m.b : m.a, s = (DB() as any).teamStats(m.tour, id)
    return <div className={'mtc__r41 is-' + (i ? 'b' : 'a') + (lose(i) ? ' is-lose' : '') + (fresh && fresh.side === i ? ' is-hit' : '')}>
      <span className="cs__tm"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={lose(i)} /><span className="mtc__sd"><span className={'mtc__side is-' + (i ? 'b' : 'a')}>{i ? 'Dire' : 'Radiant'}</span>{s?.form && <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} />}</span></span>
      <span className="cs__ser num"><b className={lose(i) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[i]}</b></span>
    </div> }
  // v42 (дирижёр 08.12, Figma «Созвон 08.12»): от v41 — сторона и форма под тегом; слева направо: Карты · Gold · Kills · герои драфта; Kills · Gold над графиком убраны
  const [view, setView] = useState<'g' | 'h'>('g')   // v54: справа «График | Герои»
  const row42 = (i: 0 | 1) => { const id = i ? m.b : m.a, s = (DB() as any).teamStats(m.tour, id), ld = i ? -L : L
    return <div className={'mtc__r42 is-' + (i ? 'b' : 'a') + (lose(i) ? ' is-lose' : '') + (fresh && fresh.side === i ? ' is-hit' : '')}>
      <span className="mtc__t42"><EntityTag kind="team" id={id} size={v59 ? 'l' : undefined} label={DB().team(id)?.name ?? id} muted={lose(i)} /><span className="mtc__sd"><span className={'mtc__side is-' + (i ? 'b' : 'a')}>{i ? 'Dire' : 'Radiant'}</span>{s?.form && <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} />}</span></span>
      <span className="cs__ser num"><b className={lose(i) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[i]}</b></span>
      <span className={'cs__n num c20__gold is-' + (i ? 'b' : 'a')}>{on && ld > 0 ? <Flash v={'+' + k1(ld)} /> : <span className="cs__dim">—</span>}</span>
      <span className="cs__n num">{on ? <Flash v={m.k[i]} /> : '—'}</span>
      {v54 && m.state === 'soon' ? <span className="mtc__hs is-v44">{[0, 1, 2, 3, 4].map((k) => <span key={k} className="mtc__h44">
          <span className="hl-dr__slot"><Avatar kind="player" id={nick(id, k)} size={28} radius={8} fallback="icon" alt="" /></span>
          <span className="mtc__nk">{nick(id, k)}</span>
          <span className={'p54 ' + (ok54(i, k) ? 'is-ok' : 'is-wait')} title={ok54(i, k) ? 'Подтверждён на матч' : 'Участие ещё не подтверждено'}>{ok54(i, k) ? <><Icon name="check" size={10} />В составе</> : 'Ждём'}</span>
        </span>)}</span>
      : v44 ? <span className="mtc__hs is-v44">{heroes(m, i).map((h, k) => { const dt = v54 && live ? (m.dead?.[i][k] ?? 0) - m.t : 0
        return <span key={k} className="mtc__h44">
          <span className="hl-dr__slot">{dt > 0 ? <><HeroIcon hero={h} size={28} dead /><i className="d54__rs num">{dt}</i></> : <HeroIcon hero={h} size={28} />}</span>
          <span className="mtc__nk">{h ? nick(id, k) : '—'}</span>
          {h && m.state !== 'draft' ? <span className={'mtc__ln num is-' + LANE[k].toLowerCase()}>{LANE[k]} {lanePct(m, i, k)}%</span> : <span className="mtc__ln num">&nbsp;</span>}
        </span> })}</span>
        : <span className="mtc__hs">{heroes(m, i).map((h, k) => <span key={k} className="hl-dr__slot"><HeroIcon hero={h} size={28} /></span>)}</span>}
      {v46 && <span className="cs__n num">{on ? <Flash v={m.tw[i]} /> : '—'}</span>}
      {v46 && <span className="cs__n num">{on ? <Flash v={m.rx?.[i] ?? 0} /> : '—'}</span>}
    </div> }
  const strip = on ? <div className="mtc__strip">
    <span className="mtc__lb">Gold</span><span className="mtc__lb">Kills</span><span className="mtc__lb">Kills</span><span className="mtc__lb">Gold</span>
    <Flash v={L > 0 ? '+' + k1(L) : ''} className="is-gold" /><Flash v={m.k[0]} /><Flash v={m.k[1]} /><Flash v={L < 0 ? '+' + k1(-L) : ''} className="is-gold" />
  </div> : null
  // v15: перевес один раз, по центру — цветом ведущей стороны и её именем; по бокам — убийства команд
  const strip2 = on ? <div className="mtc__strip2">
    <span className="mtc__k is-a"><Flash v={m.k[0]} /><span className="mtc__lb">Kills</span></span>
    <span className={'mtc__lead is-' + (L >= 0 ? 'a' : 'b')}><span className="mtc__lb">Gold</span><Flash v={(L ? short(L > 0 ? m.a : m.b) + ' +' : '') + k1(Math.abs(L))} /></span>
    <span className="mtc__k is-b"><span className="mtc__lb">Kills</span><Flash v={m.k[1]} /></span>
  </div> : null
  // v51: состояния отдельно — до матча часы, драфт как на странице матча, идёт / завершён — время и график
  const gr51 = <div className={'lv50' + (v52 ? ' lv52' : '')}><div className="lv50__hd"><span>{m.state === 'done' ? 'Итог' : `Карта ${m.map}`}</span><b className="num">{clock(m.t)}</b></div>{v52 ? <MiniMG m={m} h={124} clean split axes /> : <MiniMG m={m} h={96} noVal clean split />}</div>
  // v54: справа одинаковые поля у всех состояний; идёт / завершён — шапка с переключателем «График | Герои»
  const stt = live ? 'Идёт' : m.state === 'draft' ? 'Драфт' : m.state === 'done' ? 'Завершён' : 'Скоро'
  // v57: статус («Идёт», «Драфт»…) — из подвала в шапку правой части; v58 — туда же кнопки трансляции и чата (и «напомнить» до матча)
  // v63: вместо «Идёт» — «Map N · время», как вкладка идущей карты на странице матча (Header v4: фиолетовая мигающая точка, время фиолетовым); драфт — «Map N · драфт»
  const map63 = v63 && m.state !== 'soon' ? <span className={'m63' + (live || m.state === 'draft' ? ' is-live' : '')}>{(live || m.state === 'draft') && <i className="m63__dot" />}<span>Map {m.map}</span>{!(v80 && m.state === 'draft') && !(v81 && on) && <small className="num">{m.state === 'draft' ? (v64 ? 'Драфт 0:' + String(Math.max(0, m.draft?.left ?? 0)).padStart(2, '0') : 'драфт') : clock(m.t)}</small>}</span> : undefined
  const st57 = !v57 ? undefined : live || m.state === 'draft' ? <span className="mtc__live st57"><i />{stt}</span> : <span className="mc__st st57"><i />{stt}</span>
  const tools58 = v58 ? <span className="t58">{m.state === 'soon' && <Button variant="ghost" size="xs" iconOnly title="Напомнить о старте" onClick={stop}><SIcon name="bell-off" /></Button>}
    {m.state !== 'soon' && <><Button variant="ghost" size="xs" iconOnly title="Трансляция" onClick={stop}><SIcon name="tv" /></Button><Button variant="ghost" size="xs" iconOnly title="Чат" onClick={stop}><SIcon name="chat" /></Button></>}</span> : undefined   // до матча трансляции и чата ещё нет — только «напомнить»
  const gr54 = <div className={'lv50 lv52 lv54' + (v55 ? ' lv55' : '')}><div className="lv50__hd">{map63 ?? <>{st57}<span>{m.state === 'done' ? 'Итог' : `Карта ${m.map}`}</span></>}{map63 && <span />}
      <Segment size="xs" value={view} onChange={setView} options={v65 ? [{ value: 'g', label: <Icon name="trending" size={14} />, title: 'График' }, { value: 'h', label: <Icon name="grid" size={14} />, title: 'Герои' }] : [{ value: 'g', label: 'График' }, { value: 'h', label: 'Герои' }]} aria-label="Вид" />
      {!map63 && <b className="num">{clock(m.t)}</b>}{tools58}</div>
    {view === 'g' ? (v55 ? <GraphFill m={m} lean={v62} /> : <MiniMG m={m} h={124} clean split axes />) : v64 ? <HeroBoardFill m={m} /> : <HeroBoard m={m} />}
    {v81 && <div className="p73__ft"><span>{live ? (v82 ? 'Live' : 'Идёт') : 'Итог'}</span><b className="num">{clock(m.t)}</b></div>}</div>
  const right = v54 ? (m.state === 'soon' ? (pre73 ? <Pre73 m={m} now={now} look={pre73} /> : pre66 ? <Pre66 m={m} now={now} kind={pre66} foot={v69} /> : v64 ? <PreFill64 m={m} now={now} /> : v56 ? <PreFill m={m} now={now} lead={st57} tools={tools58} /> : <PreClock m={m} now={now} />) : m.state === 'draft' ? (dr77 ? <DraftAnch m={m} map={map63} mode={dr77} foot={v80} /> : v56 ? <DraftFill m={m} lead={st57} map={map63} tools={tools58} v64={v64} sq={v76} /> : <DraftFig m={m} />) : gr54) : v51 ? (m.state === 'soon' ? <PreClock m={m} now={now} /> : m.state === 'draft' ? <DraftStd m={m} /> : gr51) : v49 && m.state === 'soon' ? <PreClock m={m} now={now} /> : v49 && m.state === 'done' && dr !== 'mini' ? <MiniMG m={m} h={mid ? 104 : 72} noVal clean split /> : dr && m.state !== 'soon' ? <DraftPanel m={m} lay={dr} /> : m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} h={mid ? 104 : 72} noVal={mid} clean={v45} />
  const tm = live ? `Карта ${m.map} · ${clock(m.t)}` : m.state === 'draft' ? `Карта ${m.map}` : m.state === 'done' ? 'Итог' : until(m.start! - now)
  return (
    <article className={'mc mtc mtc--' + lay + (live || m.state === 'draft' ? ' is-live' : '') + (fresh && !v16 ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '') + (v16 ? ' is-v16' : '') + (v17 ? ' is-v17' : '') + (v59 ? ' is-v59' : '') + (v60 ? ' is-v60' : '') + (v61 ? ' is-v61' : '') + (v62 ? ' is-v62' : '') + (v63 ? ' is-v63' : '') + (v64 ? ' is-v64' : '') + (v65 ? ' is-v65' : '') + (pre66 ? ' is-v66' : '') + (v76 ? ' is-v76' : '') + (v82 ? ' is-v82' : '')} tabIndex={0}>
      <div className="mc__l">
        {!v57 && <div className="mc__h"><span className="mc__tn"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="mc__bo">Bo{m.bo}</span></span><span className="mc__stg">{m.stage}</span></div>}
        {v42 ? <div className={'mtc__rows mtc__rows--42' + (v43 ? ' is-v43' : '') + (v44 ? ' is-v44' : '') + (v46 ? ' is-v46' : '') + (v57 ? ' is-v57' : '')}><div className="mtc__rh">{v57 ? <span className="h57"><span className="mc__tn"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="mc__bo">Bo{m.bo}</span></span><span className="mc__stg">{m.stage}</span></span> : <span />}<span className="mtc__lb">Карты</span><span className="mtc__lb">Gold</span><span className="mtc__lb">Kills</span><span className="mtc__lb">{v54 && m.state === 'soon' ? 'Состав' : 'Драфт'}</span>{v46 && <><span className="mtc__lb">Towers</span><span className="mtc__lb">{v60 ? 'Barracks' : 'Бараки'}</span></>}</div>{row42(0)}{row42(1)}</div>
          : v41 ? <div className="mtc__rows"><div className="mtc__rh"><span /><span className="mtc__lb">Карты</span></div>{row41(0)}{row41(1)}</div>
          : lay === 'row' ? <div className="mtc__row">{team(0)}{score}{team(1)}</div>
          : <div className="mtc__stack">{team(0)}{team(1)}<div className="mtc__sc2 num"><span className="mtc__cap">Карты</span><b className={lose(0) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[0]}</b><b className={lose(1) ? 'is-lose' : undefined}>{m.state === 'soon' ? '—' : m.series[1]}</b></div></div>}
        {v57 ? <div className="mc__ft ft57"><Facts m={m} loop={v61} /></div> : <div className="mc__ft">
          {v16 && (live || m.state === 'draft') ? <span className="mtc__live"><i />{stt}</span> : <span className={'mc__st' + (live || m.state === 'draft' ? ' is-live' : '')}><i />{stt}</span>}
          {(!v16 || m.state === 'soon') && <Button variant="ghost" size="xs" iconOnly title="Напомнить о старте" onClick={stop}><SIcon name="bell-off" /></Button>}
          <span className="mc__dt">·</span>
          <span className="mc__tm"><SIcon name="clock" /><span>{tm}</span></span>
          <span className="mc__dt">·</span>
          <Facts m={m} />
          <Button variant="ghost" size="xs" iconOnly title="Трансляция" onClick={stop}><SIcon name="tv" /></Button>
          <Button variant="ghost" size="xs" iconOnly className="mc__ib-x" title="Чат" onClick={stop}><SIcon name="chat" /></Button>
        </div>}
      </div>
      <div className={'mc__r mtc__r' + (mid ? ' is-mid' : '') + (v51 && !v54 && m.state === 'draft' ? ' is-ds51' : '') + (v54 ? ' is-v54' : '')}>{v42 ? null : mid ? strip2 : strip}{right}</div>
    </article>
  )
}
