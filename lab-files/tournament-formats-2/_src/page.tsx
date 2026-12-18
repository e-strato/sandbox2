/** Лаба tournament-formats-2: ?p=page — страница турнира целиком (v4), остальное — прежние подборки блоков (сняты, v1–v3) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { PAGE } from './data'
import { BlocksPage } from './blocks'
import { TourPage } from './tour'
createRoot(document.getElementById('root')!).render(PAGE === 'page' ? <TourPage /> : <BlocksPage />)
