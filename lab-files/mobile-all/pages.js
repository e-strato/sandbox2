// Список страниц лабы: ключ, подпись, адрес внутри _app/
window.PAGES = [
  ['matches', 'Матчи', 'app.html#/matches'], ['match', 'Матч · Dota 2', 'app.html#/match'], ['match-pre', 'Матч · до старта', 'app.html#/match/od-1132426'],
  ['match-cs', 'Матч · CS2', 'app.html#/match/cs2-example'], ['match-lol', 'Матч · LoL', 'app.html#/match/lol-example'],
  ['tournaments', 'Турниры', 'app.html#/tournaments'], ['tournament', 'Турнир', 'app.html#/tournament'],
  ['teams', 'Команды', 'app.html#/teams'], ['team', 'Команда', 'app.html#/team'], ['players', 'Игроки', 'app.html#/players'], ['player', 'Игрок', 'app.html#/player'],
  ['heroes', 'Герои', 'app.html#/heroes'], ['hero', 'Герой', 'app.html#/hero'], ['profile', 'Профиль', 'app.html#/profile'],
  ['login', 'Вход', 'login-engine.html'], ['legal', 'Соглашение', 'legal-engine.html?doc=terms'],
]
window.pageUrl = (k, q) => { const u = new URL((window.APP_DIR || '_app/') + window.PAGES.find((x) => x[0] === k)[2], location.href); for (const [a, b] of Object.entries(q)) u.searchParams.set(a, b); return u.href }
