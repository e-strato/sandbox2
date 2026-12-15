// Лаба role-placeholders — подпись версии, затем главная (приложение движка, карточка матча подменена копией из _src/over) или одна карточка / большие аватары
import '../lab'
const MODE = (window as unknown as { RP_MODE?: string }).RP_MODE ?? 'page'
if (MODE === 'page') import('../../../../../ui/build-pages/app')
else import('../solo').then((m) => m.mount(MODE))
