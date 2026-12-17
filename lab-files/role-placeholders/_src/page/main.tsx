// Лаба role-placeholders — подпись версии, затем главная (приложение движка, карточка матча подменена копией из _src/over) или одна карточка / большие аватары
import '../lab'
const MODE = (window as unknown as { RP_MODE?: string }).RP_MODE ?? 'page'
if (MODE === 'page' || MODE === 'site') {
  if (MODE === 'site' && sessionStorage.getItem('rp-nophoto') === '1') for (const p of Object.values((window as unknown as { DB_DATA?: { players: Record<string, { photo?: string }> } }).DB_DATA?.players ?? {})) delete p.photo
  import('../../../../../ui/build-pages/app')
}
// «Все игроки без фото» (настройки примера, v35): у игроков базы убираем фото до первого рендера
else if (MODE === 'all') {
  if (sessionStorage.getItem('rp-nophoto') === '1') for (const p of Object.values((window as unknown as { DB_DATA?: { players: Record<string, { photo?: string }> } }).DB_DATA?.players ?? {})) delete p.photo
  import('../all').then((m) => m.mount())
} else import('../solo').then((m) => m.mount(MODE))
