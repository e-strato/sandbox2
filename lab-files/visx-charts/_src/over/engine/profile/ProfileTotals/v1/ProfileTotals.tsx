/** Лаба visx-charts (15.12): кольцо винрейта — полосы Arc (@visx/shape) толщиной в прежнюю обводку; круглый конец = cornerRadius + дуга длиннее на полтолщины с каждой стороны.
 *  ---
 *  Профиль пользователя (концепт, лаба user-profile v9) — «Итоги»: Баллы · ROI · Винрейт (кольцо) · Кэф через тонкие черты.
 *  Период — в шапке виджета (actions). Высота плиток постоянная, подписи в одну строку, кольцо прибито справа — при смене периода ничего не двигается. */
import type { ReactNode } from 'react'
import { t } from '@/i18n'
import { Widget } from '@/atoms/Widget'
import { STAKE, sign, type Profile } from '../../data'
import { Arc } from '@visx/shape'
import { Group } from '@visx/group'
import './ProfileTotals.css'
import './ring-visx.css'

const f1 = (v: number) => v.toFixed(1).replace('.', ',')

export function ProfileTotals({ p, actions }: { p: Profile; actions?: ReactNode }) {
  const R = 22, w = 3, cap = w / R
  return (
    <Widget head="line" fluid title={t('profile:totals.title')} actions={actions} className="pf-tot">
      <div className="pf-tot__row">
        <div className="pf-tot__t"><small>{t('profile:totals.points')}</small><b className="num">{sign(p.points)}</b><span>{t('profile:totals.count', { count: p.count })}</span></div>
        <div className="pf-tot__t"><small>ROI</small><b className="num">{sign(p.roi)}%</b><span>{t('profile:totals.roiSub', { n: STAKE })}</span></div>
        <div className="pf-tot__t pf-tot__t--ring">
          <div><small>{t('profile:totals.wr')}</small><b className="num">{f1(p.winrate)}%</b><span className="num">{t('profile:totals.wls', { w: p.w, l: p.l, s: p.s })}</span></div>
          {/* svg: кольцо прогресса */}
          <svg viewBox="0 0 56 56" aria-hidden className="pf-ring--visx"><Group top={28} left={28}>
            <Arc className="pf-ring__bg" innerRadius={R - w} outerRadius={R + w} startAngle={0} endAngle={Math.PI * 2} />
            {/* у svg в CSS поворот −90° (под circle) — начало дуги visx сдвигаем на четверть, чтобы старт остался сверху */}
            {p.winrate <= 0 ? <circle className="pf-ring" cx={R} cy={0} r={w} /> : <Arc className="pf-ring" innerRadius={R - w} outerRadius={R + w} cornerRadius={w} startAngle={Math.PI / 2 - cap} endAngle={Math.PI / 2 + (Math.PI * 2 * Math.min(100, p.winrate)) / 100 + cap} />}
          </Group></svg>
        </div>
        <div className="pf-tot__t"><small>{t('profile:totals.kef')}</small><b className="num">{f1(p.kef)}</b><span>{t('profile:totals.kefSub')}</span></div>
      </div>
    </Widget>
  )
}
