/** Лаба cs-main v3 (cs-match ?v=67, дирижёр 09.12: «при клике на теги — сайдбар»): «Разбор» страницы матча для CS.
 *  Провайдер и «что открыто» — настоящие (ui engine/match/Razbor v1), панель — та же SidePanel; содержимое — CS: игрок (K/D/A, ADR, KAST, рейтинг, деньги, оружие) и команда (счёт карты, убийства, деньги, сторона, состав).
 *  Подключается алиасом сборки вместо '@/engine/match/Razbor'. ‼️ Цифры — пример (csRound.ts). */
import { SidePanel } from '@/engine/common/SidePanel'
import { TeamLogo } from '@/atoms/TeamLogo'
import { useRazbor } from '@/engine/match/Razbor/v1/Razbor'
import '@/engine/match/Razbor/v1/Razbor.css'
import { PLAYERS, STATS, TEAMS, WEAPON_NAME, type Team } from './csRound'
import { TEAM_OD, Photo, useRoundView } from './CsGraph'
import { useMid, moneyK } from './CsTable'
export { RazborProvider, useRazbor, type RazborPick } from '@/engine/match/Razbor/v1/Razbor'

const Plate = ({ items }: { items: [string | number, string][] }) => (
  <div className="razbor-plate" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
    {items.map(([v, l], i) => <div key={i}><b className="num">{v}</b><small>{l}</small></div>)}
  </div>)

export function Razbor() {
  const c = useRazbor()!, v = useRoundView(), m = useMid(), cur = c.stack[c.stack.length - 1]
  const when = m.fin ? 'итог карты' : `Dust2 · раунд ${m.LV}`
  if (cur.kind === 'player') {
    const nick = String(cur.id), p = PLAYERS.find((x) => x.nick === nick)!, st = STATS[nick], h = v.hp(nick), k = v.kills(nick), side = v.side[p.team]
    return <SidePanel className="razbor" label={`Игрок: ${nick}`} title={nick} sub={<>{TEAMS[p.team].name} · {side.toUpperCase()}</>} pic={<Photo nick={nick} size={40} radius={8} />}
      onBack={c.stack.length > 1 ? c.back : undefined} onClose={c.close} cta={{ label: 'Страница игрока' }} bodyKey={c.stack.length + ':' + nick}>
      <div className="razbor-sec"><h4 className="razbor-h">Этот матч · {when}</h4>
        <Plate items={[[st.k + k, 'Kills'], [st.d + (h ? 0 : 1), 'Deaths'], [st.a, 'Assists']]} />
        <Plate items={[[Math.round(st.adr), 'ADR'], [Math.round(st.kast) + '%', 'KAST'], [(0.9 + (st.k % 6) / 10).toFixed(2), 'Рейтинг']]} />
        <Plate items={[[h ? h + ' HP' : 'убит', 'Здоровье'], [h ? WEAPON_NAME[st.weapon] : '—', 'Оружие'], ['$' + st.money.toLocaleString('ru-RU'), 'Деньги']]} />
      </div>
    </SidePanel>
  }
  const x = cur.id as Team, i = x === 'a' ? 0 : 1, side = v.side[x]
  return <SidePanel className="razbor" label={`Команда: ${TEAMS[x].name}`} title={TEAMS[x].name} sub={<>{side.toUpperCase()} · Map 3</>} pic={<TeamLogo team={TEAM_OD[x]} size={40} />}
    onBack={c.stack.length > 1 ? c.back : undefined} onClose={c.close} cta={{ label: 'Страница команды' }} bodyKey={c.stack.length + ':' + x}>
    <div className="razbor-sec"><h4 className="razbor-h">Этот матч · {when}</h4>
      <Plate items={[[`${m.score[i]} : ${m.score[1 - i]}`, 'Счёт карты'], [`${m.k[i]} : ${m.k[1 - i]}`, 'Kills'], [moneyK(m.eq[i]), 'Экипировка']]} />
    </div>
    <div className="razbor-sec"><h4 className="razbor-h">Игроки</h4><div className="razbor-list">
      {PLAYERS.filter((p) => p.team === x).map((p) => { const st = STATS[p.nick]
        return <button key={p.nick} type="button" className="razbor-li" onClick={() => c.open({ kind: 'player', id: p.nick }, true)}><Photo nick={p.nick} size={28} radius={6} /><span><b>{p.nick}</b><small className="num">{st.k}/{st.d}/{st.a} · ${st.money.toLocaleString('ru-RU')}</small></span></button> })}
    </div></div>
  </SidePanel>
}
