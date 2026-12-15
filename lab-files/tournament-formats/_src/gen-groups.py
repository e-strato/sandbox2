# Лаба tournament-formats: Round Robin (BLAST SLAM VI) и Swiss (TI 2026) из research.md → _src/groups.json (запуск: python3 _src/gen-groups.py из папки лабы)
import re, json
md = open('research.md').read()
def sec(a, b): return md[md.index(a):md.index(b)]
row = re.compile(r'^\|([^|\n]*\|){4,}', re.M)
cells = lambda l: [c.strip() for c in l.strip().strip('|').split('|')]

# Round Robin
rr = sec('## 3. Round Robin', '## 4. Swiss')
table = [cells(l) for l in rr.split('### Итоговая таблица')[1].split('###')[0].splitlines() if re.match(r'^\| \d+ \|', l)]
order = [r[1] for r in table]
vs = {t: {} for t in order}
for l in rr.split('### Все матчи')[1].splitlines():
    c = cells(l) if l.startswith('| ') else []
    if len(c) == 7 and c[0].isdigit():
        a, s, b = c[2], c[3], c[4]; x, y = map(int, s.split(':'))
        vs[a][b] = [x, y]; vs[b][a] = [y, x]
rrj = [{'team': r[1], 'series': r[2].replace('-', '–'), 'maps': list(map(int, r[2].split('-'))), 'sb': int(r[3]), 'vs': vs[r[1]]} for r in table]
for r in rrj: assert sum(v[0] for v in r['vs'].values()) == r['maps'][0], r['team']

# Swiss
sw = sec('## 4. Swiss', '## 5. GSL')
rounds = {}
for i, part in enumerate(re.split(r'\*\*Раунд \d', sw.split('### Итоговая таблица')[0])[1:], 1):
    for l in part.splitlines():
        c = cells(l) if l.startswith('| ') else []
        if len(c) == 6 and re.match(r'\d-\d', c[0]):
            a, s, b = c[2], c[3], c[4]; x, y = map(int, s.split(':'))
            rounds.setdefault(a, {})[i] = {'vs': b, 'score': [x, y]}; rounds.setdefault(b, {})[i] = {'vs': a, 'score': [y, x]}
elim = {}
for l in sw.split('### Elimination Round')[1].splitlines():
    c = cells(l) if l.startswith('| ') else []
    if len(c) == 5 and ':' in c[2] and c[2][0].isdigit():
        elim[c[1]] = c[4] == c[1]; elim[c[3]] = c[4] == c[3]
fin = [cells(l) for l in sw.split('### Итоговая таблица Swiss')[1].split('###')[0].splitlines() if re.match(r'^\| \d+ \|', l)]
swj = []
for r in fin:
    t = r[1]; w, l_ = map(int, r[2].split('-'))
    zone = 'in' if '⬆' in r[-1] else 'out' if '✖' in r[-1] else ''
    txt = 'Плей-офф' if zone == 'in' else 'Выбыла' if zone == 'out' else ('Плей-офф' if elim.get(t) else 'Выбыла')
    swj.append({'team': t, 'place': int(r[0]), 'rounds': [rounds[t].get(i) for i in range(1, 6)], 'wl': [w, l_], 'zone': zone, 'fin': txt})
for r in swj: assert sum(1 for m in r['rounds'] if m and m['score'][0] > m['score'][1]) == r['wl'][0], r['team']
# v2: BLAST SLAM VII — Round Robin → LCQ → DE (раздел 7)
b7 = md[md.index('## 7. Hybrid'):md.index('## 8.')]
t7 = [cells(l) for l in b7.split('### Итоговая таблица группы')[1].split('###')[0].splitlines() if re.match(r'^\| \d+ \|', l)]
vs7 = {r[1]: {} for r in t7}
for l in b7.split('### Все матчи группы')[1].split('### Last Chance')[0].splitlines():
    c = cells(l) if l.startswith('| ') else []
    if len(c) == 6 and c[0].isdigit():
        a, s_, b = c[1], c[2], c[3]; x, y = map(int, s_.split(':'))
        vs7[a][b] = [x, y]; vs7[b][a] = [y, x]
rr7 = [{'team': r[1], 'series': r[2].replace('-', '–'), 'maps': list(map(int, r[2].split('-'))), 'vs': vs7[r[1]], **({'tag': 'Снялась'} if 'снялась' in r[3] else {})} for r in t7]
for r in rr7: assert sum(v[0] for v in r['vs'].values()) == r['maps'][0] and len(r['vs']) == 11, r['team']
json.dump({'rr': rrj, 'swiss': swj, 'rr7': rr7}, open('_src/groups.json', 'w'), ensure_ascii=False, indent=1)
print(len(rrj), len(swj), sum(len(r['vs']) for r in rrj) // 2)
