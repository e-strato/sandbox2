/** Лаба home-live: главная с живыми карточками (созвон 07.12) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { LabPage } from './LabPage'
import { StatesPage } from './states'
import { DonePage } from './done'
// ?states=1 — лаба «(A) Карточка матча — состояния» (та же сборка)
createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).get('states') ? <StatesPage /> : new URLSearchParams(location.search).get('done') ? <DonePage /> : <LabPage />)
