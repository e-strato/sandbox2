import { Icon } from '@/atoms/Icon'
import './MatchScore.css'

export type MatchScoreProps = {
  /** Счёт серии [первая, вторая]; null — неизвестен: «– : –» */
  score: [number, number] | null
  /** Карта стоит: вместо двоеточия — значок паузы. Значение — подпись для подсказки и читалки («Пауза») */
  paused?: string
  className?: string
}

/** Счёт серии в шапке матча. Размер шрифта задаёт место (обложка сжимает его сама), цифры всегда цветом текста; жёлтый — только у паузы. */
export function MatchScore({ score, paused, className }: MatchScoreProps) {
  const [a, b] = score ?? ['–', '–']
  return <b className={['num match-score', paused && 'match-score--paused', className].filter(Boolean).join(' ')}>
    {paused ? <>{a}<span className="match-score__pause" role="img" aria-label={paused} title={paused}><Icon name="pause" size={18} /></span>{b}</> : <>{a} : {b}</>}
  </b>
}
