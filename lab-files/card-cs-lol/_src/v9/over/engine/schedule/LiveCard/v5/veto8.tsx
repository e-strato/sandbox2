/** ЛАБА card-cs-lol v27 — вето CS2 (дирижёр 18.12): крупно карты, на которых сыграют, по порядку; под ними забаненные — серыми плитками той же сетки, пустые места заполняются по ходу */
import { Avatar } from '@/atoms/Avatar'
import { Icon } from '@/atoms/Icon'
import { MapChip } from '@/atoms/MapChip'
import type { SeriesView } from '@/engine/schedule/model'
import type { Cs8Veto } from './cs8'
import { x8 } from './tx8'
import './veto8.css'

const tm = (s: SeriesView, i: 0 | 1) => { const t = s.teams[i]; return t.known ? t.value : { id: '', name: 'TBD', logo: null } }
const Logo = ({ s, i, size = 16 }: { s: SeriesView; i: 0 | 1; size?: number }) => { const t = tm(s, i); return <Avatar kind="team" id={t.id} src={t.logo ?? undefined} size={size} fallback="icon" alt={t.name} /> }

export function Veto8({ s, v, img }: { s: SeriesView; v: Cs8Veto; img: Record<string, string> }) {
  const bo = s.bestOf.known ? s.bestOf.value : 3, M = v.steps.filter((x) => x.map), B = v.steps.filter((x) => x.act === 'ban'), all = v.pool.length - bo   // банов всего: 6 / 4 / 2
  return <div className={'live-card-side v8 is-bo' + bo}>
    <div className="live-card-side__hd"><MapChip live={!!v.next}>{x8('Вето')} · Bo{bo}</MapChip>
      {v.next && <span className="v8-turn"><Logo s={s} i={v.next.team} /><b>{tm(s, v.next.team).name}</b><span>{x8(v.next.act === 'ban' ? 'банит' : 'выбирает')}</span>{v.next.left != null && <b className="num v8-time">0:{String(v.next.left).padStart(2, '0')}</b>}</span>}</div>
    <div className="v8-maps">{Array.from({ length: bo }, (_, k) => { const st = M.find((x) => x.map === k + 1)
      return st ? <span key={k} className="v8-photo">{img[st.name] && <img src={img[st.name]} alt="" />}<span className="v8-photo__tx"><small>Map {st.map}</small><b>{st.name}</b></span>
          <span className="v8-by" title={st.team != null ? x8('Выбор {t}', { t: tm(s, st.team).name }) : x8('Решающая')}>{st.team != null ? <Logo s={s} i={st.team} size={bo === 5 ? 14 : 18} /> : <Icon name="flag" size={14} />}</span></span>
        : <span key={k} className="v8-slot"><small>Map {k + 1}</small></span> })}</div>
    <div className={'v8-bt' + (all > 4 ? ' is-many' : '')}>{Array.from({ length: all }, (_, k) => B[k] ? <span key={k} title={`${x8('Бан')} · ${B[k].name}`}><img src={img[B[k].name]} alt="" /><b>{B[k].name}</b></span> : <span key={k} />)}</div>
  </div>
}
