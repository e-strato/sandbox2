import { Icon } from '@/atoms/Icon'
import { HOLD, holdLabel, type HoldKind } from '@/engine/match/hold'
import './MatchScore.css'

export type MatchScoreProps = {
  /** Счёт серии [первая, вторая]; null — неизвестен: «– : –» */
  score: [number, number] | null
  /** Карта стоит: вместо двоеточия — значок (пауза, задержка данных, нет данных) */
  hold?: HoldKind | null
  className?: string
}

/** Счёт серии в шапке матча. Размер шрифта задаёт место (обложка сжимает его сама), цифры всегда цветом текста; цветной — только значок.
 *  Место значка — ровно три знака, как « : »: счёт не меняет ширину и соседи не сдвигаются. */
export function MatchScore({ score, hold, className }: MatchScoreProps) {
  const [a, b] = score ?? ['–', '–'], h = hold ? HOLD[hold] : null
  return <b className={['num match-score', className].filter(Boolean).join(' ')}>
    {h ? <>{a}<span className={'match-score__hold is-' + h.tone} role="img" aria-label={holdLabel(hold!)} title={holdLabel(hold!)}><Icon name={h.icon} size={18} /></span>{b}</> : <>{a} : {b}</>}
  </b>
}
