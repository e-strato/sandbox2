/** Скрытие счёта карточки — вынесено из LiveCard v5, чтобы то же самое работало у CS2 и LoL */
import { createContext, useContext, type ReactNode } from 'react'
import { Button } from '@/atoms/Button'
import { t } from '@/i18n'

export type Feed = 'fresh' | 'stale' | 'offline'
export const Hide = createContext<{ hide: boolean; show: () => void; feed: Feed }>({ hide: false, show: () => {}, feed: 'fresh' })
export const useHide = () => useContext(Hide)
/** значение под скрытием — размыто и без цвета (по цвету пятна не понять, кто ведёт) */
export const H = ({ v }: { v: ReactNode }) => (useHide().hide ? <span className="live-card-blur">{v}</span> : <>{v}</>)
export const ShowBtn = () => { const { show } = useHide(); return <Button variant="tonal" size="s" iconStart="eye" onClick={show}>{t('schedule:liveCard.st.show')}</Button> }
