// Вид показателей виджета — один для лабы «(A) Показатели виджетов» и вкладки «Виджеты» песочницы (_sandbox-map/widgets.html, widget.html).
// Данные — _data.js рядом. Стили — токены site-map/_t.css.
(function () {
  const SRC = window.WMETRICS_SRC
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const st = document.createElement('style')
  st.textContent = `
    /* виджет во всю ширину страницы (~1040), показатели справа; не влезает — показатели под виджетом */
    .wm-body { display: flex; flex-wrap: wrap; gap: var(--space-16); align-items: flex-start; width: 100%; }
    .wm-body > :first-child { flex: 1 1 1040px; min-width: 0; }
    .wm-met { flex: 1 0 280px; max-width: 560px; }
    .wm-live { display: block; width: 100%; border: 0; border-radius: var(--radius-card); background: var(--w-page); }
    .wm-met h4 { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4); margin: 0 0 var(--space-6); font-size: var(--fs-caption-1); line-height: var(--lh-caption-1); font-weight: 600; color: var(--w-muted-fg); }
    .wm-met h4 span:first-child { margin-right: var(--space-4); }
    .wm-row { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-8); padding: var(--space-4) 0; border-top: 1px solid var(--w-border); font-size: var(--fs-caption-1); line-height: var(--lh-caption-1); }
    .wm-src { flex: none; padding: 0 var(--space-6); border-radius: var(--radius-4); font-size: var(--fs-caption-2); line-height: var(--lh-caption-2); font-weight: 600; }
    .wm-src--prov { color: var(--w-green); background: color-mix(in srgb, var(--w-green) 14%, transparent); }
    .wm-src--db { color: var(--w-a); background: color-mix(in srgb, var(--w-a) 16%, transparent); }
    .wm-src--calc { color: var(--w-muted-fg); background: var(--w-white-8); }
    .wm-row > span:first-child { display: inline-flex; align-items: center; gap: var(--space-4); }
    .wm-ex { display: inline-flex; align-items: center; gap: var(--space-2); flex: none; color: var(--w-gold); font-size: var(--fs-caption-2); line-height: var(--lh-caption-2); font-weight: 600; }
    .wm-ex svg { width: 12px; height: 12px; fill: currentColor; }
    .wm-none { font-size: var(--fs-caption-1); line-height: var(--lh-caption-1); color: var(--w-muted-fg); }`
  document.head.appendChild(st)
  // живой виджет — история Storybook: у нас — сервер :6007, в песочнице для отправки — собранный Storybook в /storybook/ рядом с lab-files (deploy-public.sh)
  const local = ['localhost', '127.0.0.1'].includes(location.hostname)
  const SB = local ? location.protocol + '//' + location.hostname + ':6007/iframe.html?viewMode=story&id=' : new URL('../../storybook/iframe.html?viewMode=story&id=', document.currentScript.src).href
  const chip = (s, n) => `<span class="wm-src wm-src--${s}">${SRC[s]}${n != null ? ' ' + n : ''}</span>`
  // значок «сейчас пример» — колба (данных ещё нет, в лабе стоит выдуманное)
  const EX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6v2h-1v4.6l5.4 8.9A2 2 0 0 1 17.7 21H6.3a2 2 0 0 1-1.7-2.5L10 9.6V5H9V3Zm3 8.2L8.6 17h6.8L12 11.2Z"/></svg>'
  const ex = (n) => `<span class="wm-ex" title="Сейчас пример — данных ещё нет">${EX}${n != null ? 'пример ' + n : ''}</span>`
  const count = (m) => Object.keys(SRC).map((k) => [k, m.filter((x) => x[1] === k).length]).filter((x) => x[1])
  window.WM = {
    page: (gs) => (window.WMETRICS || {})[gs],
    chip, count, local, ex,
    // показатели — только у текущей версии; у прошлой — пояснение
    metrics: (w, ver) => ver && ver !== w.ver
      ? `<div class="wm-met"><div class="wm-none">Показатели — у текущей версии ${w.ver}: у прошлых набор мог быть другим</div></div>`
      : `<div class="wm-met"><h4><span>Показатели · ${w.m.length}</span>${count(w.m).map(([k, n]) => chip(k, n)).join('')}${w.m.filter((x) => x[2]).length ? ex(w.m.filter((x) => x[2]).length) : ''}</h4>${w.m.map(([n, s, e]) => `<div class="wm-row"><span>${esc(n)}${e ? ex() : ''}</span>${chip(s)}</div>`).join('')}</div>`,
    // живой кадр: src ставим по очереди (queue), 12 историй сразу Storybook собирает долго
    live: (w) => `<iframe class="wm-live" data-src="${SB + encodeURIComponent(w.story)}" style="height:${w.h}px" title="${esc(w.name)}"></iframe>`,
    queue: function q() { const f = document.querySelector('iframe.wm-live[data-src]:not([src])'); if (!f) return; f.onload = () => setTimeout(q, 50); f.src = f.dataset.src },
  }
})()
