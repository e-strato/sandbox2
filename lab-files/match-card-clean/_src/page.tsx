/** Лаба «(B) Карточка — чистовой вид»: страница «Матчи» v9 из ui как есть. v0 — карточка LiveCard v1 из ui, v1+ — копия карточки из _src/card (подменяется при сборке). */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { SchedulePageV9 } from '@/engine/pages/Schedule/v9/SchedulePage'
createRoot(document.getElementById('root')!).render(<SchedulePageV9 state="ok" />)
