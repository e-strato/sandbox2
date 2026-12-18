"""Маски козла для перекраски под игру: horns — рога, jacket — чёрная толстовка без обводки, trim — канты, шнурки и предмет в руке (без рогов и бровей).
Запуск: python3 sandbox-project/lab/goat-cards/_src/masks.py  → _src/masks/<поза>-{small,horns,jacket,trim}.webp"""
import os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
H = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(H, '../../../../handoffs/goatscout-egor/mascot'); N = 418
for f in sorted(os.listdir(SRC)):
    p = f[:-5]; a = np.array(Image.open(os.path.join(SRC, f)).convert('RGBA').resize((N, N), Image.LANCZOS)).astype(float)
    r, g, b, al = [a[..., i] for i in range(4)]; lum = .3 * r + .59 * g + .11 * b
    core = nd.binary_erosion((lum < 48) & (al > 200), iterations=3); lab, n = nd.label(core); jacket = np.zeros_like(core)
    for i in range(1, n + 1):
        m = lab == i; cy = nd.center_of_mass(m)[0] / N
        ring = nd.binary_dilation(m, iterations=8) & ~nd.binary_dilation(m, iterations=5); white = ((lum > 170) & (al > 200))[ring].mean()   # нос и рот — внутри белой морды
        if m.sum() > 60 and cy > (.40 if p == 'waiting' else .56) and np.where(m.any(1))[0][0] / N > .36 and white < .6: jacket |= m
    tan = (r - b > (22 if p == 'f3a' else 34)) & (r > (70 if p == 'f3a' else 95)) & (al > 200) & (r >= g) & (g >= b); lab, n = nd.label(tan, np.ones((3, 3))); trim = np.zeros_like(core)
    for i in range(1, n + 1):
        m = lab == i; cy, cx = [x / N for x in nd.center_of_mass(m)]
        if m.sum() > 12 and (cy > .47 or (p == 'hourglass' and cx < .32 and cy > .28)): trim |= m
    horns = np.zeros_like(core)   # рога — крупные бежевые куски в верхней трети; брови мельче
    for i in range(1, n + 1):
        m = lab == i; cy = nd.center_of_mass(m)[0] / N
        if cy < .33 and np.where(m.any(1))[0][0] / N < .30: horns |= m
    # мелочи: знаки вокруг головы (искры, «?», пар — отдельные куски кадра) и предмет в руке; где нет ни того ни другого — канты
    OBJ = {'hourglass': lambda x, y: x < .32, 'headset': lambda x, y: y < .62, 'delay': lambda x, y: .22 < x < .44 and .66 < y < .88, 'postponed': lambda x, y: x > .55, 'break': lambda x, y: x < .42 and y < .84}
    lab2, n2 = nd.label(al > 90); size = nd.sum(al > 90, lab2, range(1, n2 + 1)); small = (lab2 > 0) & (lab2 != 1 + int(np.argmax(size)))
    labt, nt = nd.label(trim, np.ones((3, 3))); extra = np.zeros_like(core)
    for i in range(1, nt + 1):
        m = labt == i; cy, cx = [x / N for x in nd.center_of_mass(m)]
        if OBJ[p](cx, cy) if p in OBJ else p not in ('waiting', 'unknown'): extra |= m
    small |= nd.binary_dilation(extra)
    for k, m in (('small', small), ('jacket', jacket), ('trim', nd.binary_dilation(trim)), ('horns', nd.binary_dilation(horns))):
        al8 = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)); o = Image.new('RGBA', (N, N), 'white'); o.putalpha(al8); o.save(os.path.join(H, 'masks', f'{p}-{k}.webp'), quality=90)
    print(p, 'куртка %.1f%%' % (jacket.mean() * 100), 'канты %.1f%%' % (trim.mean() * 100))
