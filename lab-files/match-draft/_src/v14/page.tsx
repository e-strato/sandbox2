/** Лаба match-draft v14 (162-3) — актуальная страница матча движка (ui: engine/pages/Match — index), драфт и строка игроков подменены сборкой (_build14.mjs). */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage } from '@/engine/pages/Match'

createRoot(document.getElementById('root')!).render(<MatchPage state="draft" />)
