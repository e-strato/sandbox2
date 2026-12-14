/** Лаба account-menu v13 — все бесплатные наборы аватаров DiceBear под CC0 (дирижёр 14.12: «есть что-то интереснее?»).
 *  Строка на набор: название и лицензия, 10 аватаров крупно (окно выбора) и 6 в размере шапки (32) на её фоне. Нажатие — выбор, выбранный — рамкой бренда. */
import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import '@/tokens/tokens.css'
import { Avatar } from '@/atoms/Avatar'
import { AvatarPicker } from '~lab/kit/AvatarPicker/v1/AvatarPicker'
import '~lab/sets.css'

const SETS: [string, string, string][] = [
  ['pixel-art', 'Pixel Art', 'пиксельные человечки, как в ретро-играх'],
  ['pixelbot', 'Pixelbot', 'пиксельные роботы'],
  ['voxel-art', 'Voxel Art', 'объёмные кубики, как в Minecraft'],
  ['voxel-bot', 'Voxel Bot', 'объёмные роботы из кубиков'],
  ['critters', 'Critters', 'зверушки'],
  ['clay', 'Clay', 'пластилиновые'],
  ['open-peeps', 'Open Peeps', 'Pablo Stanley — рисованные люди'],
  ['cutouts', 'Cutouts', 'вырезки из бумаги'],
  ['shadows', 'Shadows', 'силуэты с тенью'],
  ['moods', 'Moods', 'эмоции'],
  ['thumbs', 'Thumbs', 'цветные «пальцы» с лицами'],
  ['lorelei', 'Lorelei', 'Lisa Wischofsky — лица линией'],
  ['notionists', 'Notionists', 'Zoish — люди в стиле Notion'],
]
const items = (s: string) => Array.from({ length: 10 }, (_, i) => `avatars/${s}/${i + 1}.svg`)

function Row({ id, name, note }: { id: string; name: string; note: string }) {
  const [v, setV] = useState(items(id)[0])
  return (
    <section className="sets-row">
      <div className="sets-row__hd"><h2>{name}</h2><p>{note} · CC0 1.0</p></div>
      <div className="sets-row__pick"><AvatarPicker items={items(id)} value={v} onChange={setV} /></div>
      <div className="sets-box sets-box--hd"><div className="sets-cap">Шапка · 32</div><div className="sets-hd">{items(id).slice(0, 6).map((s) => <Avatar key={s} src={s} size={32} radius={8} />)}</div></div>
    </section>
  )
}
createRoot(document.getElementById('root')!).render(<main className="sets-list">{SETS.map(([id, n, note]) => <Row key={id} id={id} name={n} note={note} />)}</main>)
