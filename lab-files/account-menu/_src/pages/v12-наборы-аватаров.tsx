/** Лаба account-menu v12 — сравнение бесплатных наборов аватаров (DiceBear, CC0) для продукта (дирижёр 14.12: «покажи в лабе все варианты»).
 *  По набору: сетка окна выбора (как в Dialog v11), шапка меню «кто вошёл» (32) и аватар в шапке сайта (32) — на фоне шапки. */
import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import '@/tokens/tokens.css'
import { Avatar } from '@/atoms/Avatar'
import { Icon } from '@/atoms/Icon'
import { AvatarPicker } from '~lab/kit/AvatarPicker/v1/AvatarPicker'
import '~lab/sets.css'

const SETS = [
  ['thumbs', 'Thumbs', 'DiceBear · CC0 1.0 · цветные, без фона светлого'],
  ['lorelei', 'Lorelei', 'Lisa Wischofsky, ремикс DiceBear · CC0 1.0 · линия на светлом'],
  ['notionists', 'Notionists', 'Zoish, ремикс DiceBear · CC0 1.0 · линия на светлом'],
] as const
const items = (s: string) => Array.from({ length: 10 }, (_, i) => `avatars/${s}/${i + 1}.svg`)

function Set({ id, name, note }: { id: string; name: string; note: string }) {
  const [v, setV] = useState(items(id)[0])
  return (
    <section className="sets-col">
      <h2>{name}</h2><p>{note}</p>
      <div className="sets-box"><div className="sets-cap">Окно выбора</div><AvatarPicker items={items(id)} value={v} onChange={setV} /></div>
      <div className="sets-box"><div className="sets-cap">Меню · кто вошёл</div>
        <div className="sets-me"><Avatar src={v} size={32} radius={8} /><span><b>goat_fan</b><small><Icon name="telegram" size={12} />Telegram</small></span></div></div>
      <div className="sets-box sets-box--hd"><div className="sets-cap">Шапка сайта</div>
        <div className="sets-hd">{items(id).slice(0, 6).map((s) => <Avatar key={s} src={s} size={32} radius={8} />)}</div></div>
    </section>
  )
}
createRoot(document.getElementById('root')!).render(<main className="sets">{SETS.map(([id, n, note]) => <Set key={id} id={id} name={n} note={note} />)}</main>)
