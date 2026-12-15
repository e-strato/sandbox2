// Карта и виджеты (map.html, widgets.html, widget.html): версии — у песочницы, одним источником с кодом (sandbox-project/versions.ts,
// window.SITE_VERSIONS); выгрузка site-map/_data.js — только состав страниц и снимки. Открыто без песочницы — версии из выгрузки.
// pubVer — публичный номер: vN → 0.0.N, принятая версия — 0.1.N (дирижёр 15.12). Ключи снимков и комментариев остаются vN.
;(function () {
  var V = null
  try { V = (parent !== window && parent.SITE_VERSIONS) || (top !== window && top.SITE_VERSIONS) || null } catch (e) {}
  var ACC = (V && V.принятые) || {}
  window.pubVer = function (v, key) {
    var m = /^v(\d+)$/.exec(v || '')
    if (!m) return v || ''
    return (key && ACC[key] === v ? '0.1.' : '0.0.') + m[1]
  }
  // версия виджета на странице из кода: codeVer('gs-match-engine', 'match/MatchCover') → 'v3'
  window.codeVer = function (gs, key) { return (V && (V.виджеты[String(gs || '').replace(/^gs-/, '')] || {})[key]) || null }
  // показатели страницы (widget-metrics/_data.js) — версии виджетов тоже из кода
  window.codeVerMetrics = function (M, gs) { if (M) M.widgets.forEach(function (w) { w.ver = window.codeVer(gs, w.snap) || w.ver }); return M }
  if (!V || !window.SITEMAP) return
  window.SITEMAP.forEach(function (p) {
    if (V.страницы[p.file]) p.ver = V.страницы[p.file]
    var W = V.виджеты[p.file] || {}
    var key = function (w) { return String(w.file || '').replace(/^ui\/src\/engine\//, '').split('/').slice(0, 2).join('/') }
    // состав — тоже по коду: виджет, которого текущая версия страницы не подключает, не показываем (части страниц-списков — snapKey page:… — как есть)
    if (Object.keys(W).length) p.widgets = (p.widgets || []).filter(function (w) { return /^page:/.test(w.snapKey || '') || W[key(w)] })
    ;(p.widgets || []).forEach(function (w) { if (W[key(w)]) w.ver = W[key(w)] })
  })
})()
