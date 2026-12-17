import { t } from '@/i18n'
import { Widget } from '@/atoms/Widget'
import { EntityTag } from '@/atoms/EntityTag'
import { PosIcon, POS_ROLE } from '@/atoms/PosIcon'
import { pct, type PlayerView } from '../../data'
import './PlayerRoster.css'
import { Avatar } from '@/atoms/Avatar'   // лаба v36 (317-2)

export type PlayerRosterProps = { p: PlayerView }
/** Про — «Состав Team Spirit» на турнире: все пятеро, сам игрок подсвечен, справа роль (дирижёр 23.11: «почему 4 игрока»).
 *  Паблик — «Играет с»: с кем чаще всего в пати, карты вместе и винрейт (пример). */
export function PlayerRoster({ p }: PlayerRosterProps) {
  const pro = p.who === 'pro'
  return (
    <Widget head="card" fluid title={pro ? t('player:roster.titlePro', { team: 'Team Spirit' }) : t('player:roster.playsWith')} icon={pro ? 'wd-groups' : 'wd-group'} tone="green">
      <ul className="player-roster">
        {p.mates.map((m) => (
          <li key={m.nick} className={m.me ? 'is-me' : undefined}>
            {m.pos && <PosIcon pos={m.pos as 1} />}
            {m.id ? <EntityTag kind="player" id={m.id} pos={m.pos} size="m" /> : <span className="player-roster__nick"><Avatar kind="player" id="" pos={m.pos} size={20} alt="" />{m.nick}</span>}
            {pro ? <span className="player-roster__role">{m.me ? t('player:roster.itsHim') : ''}{m.pos ? POS_ROLE[m.pos] : ''}</span> : <>
              <span className="player-roster__num">{m.maps}<small>{t('player:roster.maps')}</small></span>
              <span className={'player-roster__wr' + (pct(m.wins, m.maps) >= 55 ? ' is-up' : '')}>{pct(m.wins, m.maps)}%</span></>}
          </li>))}
      </ul>
    </Widget>)
}
