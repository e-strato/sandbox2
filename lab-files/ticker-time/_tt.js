/* Лаба ticker-time, v1 — время в бегущей строке по созвону 17.12 (блок 21, 326-11), поверх готовой страницы:
   • без иконки часов у запланированного матча — она сбивает с толку и ничего не сообщает;
   • время без двоеточия (двоеточием у CS пишется счёт): по-английски «21.08 · 5.30 PM», по-русски и по-испански «21.08 · 17.30»;
   • начало матча — круглое, по четвертям часа (12.30, 12.45): демо-время округляем до 15 мин. В продукте это свойство данных, не вида.
   v2 (дирижёр 17.12 по v1): «в русской версии — 17:15 через двоеточие»; AM / PM с точкой — только по-английски.
   Перенос (жёлтая плашка) — тот же формат новой даты, его значок остаётся. Язык — как на сайте (меню аватара). */
(() => {
  const pad = (n) => String(n).padStart(2, '0')
  const fmt = (h, m, lang) => {
    let q = Math.round((h * 60 + m) / 15) * 15 % 1440
    const H = Math.floor(q / 60), M = q % 60
    if (lang.startsWith('en')) return `${H % 12 || 12}.${pad(M)} ${H < 12 ? 'AM' : 'PM'}`
    // v2 (дирижёр 17.12): по-русски — «17:15» через двоеточие; испанский — так же
    return `${pad(H)}${window.TT_V === 'v1' ? '.' : ':'}${pad(M)}`
  }
  const fix = () => {
    const lang = document.documentElement.lang || 'en'
    document.querySelectorAll('.site-header-ticker__s--time').forEach((b) => {
      if (!b.classList.contains('site-header-ticker__s--moved')) b.querySelector(':scope > svg')?.remove()
      for (const n of b.childNodes) {
        if (n.nodeType !== 3) continue
        const m = n.textContent.match(/^(\s*)(\d{1,2}):(\d{2})(\s*)$/)
        const t = m && m[1] + fmt(+m[2], +m[3], lang) + m[4]
        if (t && t !== n.textContent) n.textContent = t   // то же значение не пишем — иначе наблюдатель крутится
      }
    })
  }
  fix()
  new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true })
})()
