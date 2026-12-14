// sandbox-project/public-session.js — «разрыв сессии» песочниц для отправки (дирижёр 14.12: «открыл, вернулся через неделю — смотрел старое»).
// deploy-public.sh кладёт рядом version.json и вписывает сюда номер сборки (1797265446).
// Возврат на вкладку и раз в 5 мин — сверка с version.json мимо кэша. Вышла новая версия:
//   человек ничего не делал 30 мин — перезагрузка сама; иначе — плашка «Вышла новая версия · Обновить».
(function () {
  var BUILD = '1797265446'
  var IDLE = 30 * 60 * 1000
  var last = Date.now()
  var shown = false
  ;['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (e) { addEventListener(e, function () { last = Date.now() }, { passive: true, capture: true }) })

  function plaque() {
    if (shown) return
    shown = true
    var b = document.createElement('div')
    b.setAttribute('role', 'status')
    b.style.cssText = 'position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:2147483647;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border-radius:12px;background:#202023;color:#fff;font:500 14px/20px system-ui,sans-serif;box-shadow:0 8px 32px rgba(0,0,0,.5)'
    b.innerHTML = '<span>Вышла новая версия</span>'
    var btn = document.createElement('button')
    btn.textContent = 'Обновить'
    btn.style.cssText = 'all:unset;cursor:pointer;padding:6px 12px;border-radius:8px;background:#7c5cff;color:#fff;font:600 14px/20px system-ui,sans-serif'
    btn.onclick = function () { location.reload() }
    b.appendChild(btn)
    document.body.appendChild(b)
  }

  function check() {
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null })
      .then(function (v) {
        if (!v || !v.build || v.build === BUILD) return
        if (Date.now() - last >= IDLE) location.reload()
        else plaque()
      })
      .catch(function () {})
  }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') return
    check()
  })
  setInterval(check, 5 * 60 * 1000)
})()
