import { t } from '@/i18n'
import { Icon } from '@/atoms/Icon'
import { GAMES } from '@/engine/schedule/data'
import { Button } from '@/atoms/Button'
import MARK from '../../../../../goatscout-design/logo/mark-white.svg'
import { site } from '../routes'
import { back } from './history'

export function Heading({ page }: { page: 'matches' | 'tournaments' | 'tournament' }) {
  const listing = page === 'matches'
  const detail = page === 'tournament'
  const other = listing ? 'tournaments' : 'matches'
  const title = t('common:nav.' + (detail ? 'tournaments' : page))
  return <div className="ios-heading" data-kind={page}>
    {detail ? <Button variant="ghost" size="m" icon="chevron-left" aria-label={title}
      onClick={() => back(site('tournaments'))} /> : <img src={MARK} alt="" width={30} height={30} />}
    <strong>{title}</strong>
    {detail && <span className="ios-platform"><Icon name="chevron-right" size={16} />{GAMES.find(g => g.id === 'dota2')?.name}</span>}
    {!detail && <a href={site(other)}>{listing && <Icon name="wd-trophy" size={16} />}{t('common:nav.' + other)}<Icon name="chevron-right" size={14} /></a>}
  </div>
}
