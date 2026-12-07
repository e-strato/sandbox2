/** Лаба home-live: главная с живыми карточками (созвон 07.12) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { LabPage } from './LabPage'
createRoot(document.getElementById('root')!).render(<LabPage />)
