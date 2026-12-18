/** Лаба: следующая версия MatchScore (копия v1) — новое свойство nodata, остальное как есть. Выберут — станет версией компонента */
import { Icon, type IconName } from '@/atoms/Icon'
import '@/engine/match/MatchScore/v1/MatchScore.css'
import './nodata.css'

export type MatchScoreProps = {
  /** Счёт серии [первая, вторая]; null — неизвестен: «– : –» */
  score: [number, number] | null
  /** Карта стоит: вместо двоеточия — значок паузы. Значение — подпись для подсказки и читалки («Пауза») */
  paused?: string
  /** Данные не приходят: вместо двоеточия — значок «нет связи». label — подпись; lost — дольше 2 минут (красный) */
  nodata?: { label: string; lost: boolean; /** значок; по умолчанию — «нет связи» */ icon?: IconName }
  className?: string
}

/** Счёт серии в шапке матча. Размер шрифта задаёт место (обложка сжимает его сама), цифры всегда цветом текста; жёлтый — только у паузы. */
export function MatchScore({ score, paused, nodata, className }: MatchScoreProps) {
  const [a, b] = score ?? ['–', '–']
  if (nodata) return <b className={['num match-score match-score--nodata', nodata.lost && 'is-lost', className].filter(Boolean).join(' ')}>
    {a}<span className="match-score__nodata" role="img" aria-label={nodata.label} title={nodata.label}><Icon name={nodata.icon ?? 'wifi-off'} size={18} /></span>{b}
  </b>
  return <b className={['num match-score', paused && 'match-score--paused', className].filter(Boolean).join(' ')}>
    {paused ? <>{a}<span className="match-score__pause" role="img" aria-label={paused} title={paused}><Icon name="pause" size={18} /></span>{b}</> : <>{a} : {b}</>}
  </b>
}
