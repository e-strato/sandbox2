// Комментарии лабы: примеры + свои (хранятся в этом браузере, localStorage). Ключ — «страница/виджет».
window.CM = (() => {
  const KEY = 'site-map-comments'
  const DEMO = {
    'match/MapGraph': [{ t: 'Наведение на момент — проработать подсказку драки', who: 'пример' }],
    'match/MatchCover': [{ t: 'Состояния до матча / live / после — сверить с CS2', who: 'пример' }, { t: 'Перенос и отмена — нужен референс', who: 'пример' }],
    'match/Predictions': [{ t: 'Что видит гость без входа?', who: 'пример' }],
    'schedule/MatchCard': [{ t: 'Карточка live — анимация счёта', who: 'пример' }],
    'team/TeamRoster': [{ t: 'Замена игрока в составе — отдельное состояние', who: 'пример' }],
  }
  const own = () => JSON.parse(localStorage.getItem(KEY) || '{}')
  return {
    list: k => [...(DEMO[k] || []), ...(own()[k] || [])],
    count: k => (DEMO[k] || []).length + (own()[k] || []).length,
    page: p => window.SITEMAP.find(x => x.id === p).widgets.reduce((n, w) => n + window.CM.count(p + '/' + w.id), 0),
    add(k, t, state) { const o = own(); (o[k] ||= []).push({ t, who: 'вы', state }); localStorage.setItem(KEY, JSON.stringify(o)) },
  }
})()
