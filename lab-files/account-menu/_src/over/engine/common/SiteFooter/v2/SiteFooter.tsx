/** ЛАБА account-menu v1 (созвон 11.12, блок 8; GS-014): копия футера v2 — «Соглашение» и «Конфиденциальность» ведут на юридическую страницу
 *  (шаблон «заголовок + текст», в лабе — та же страница с ?page=terms / privacy). Остальное как было.
 *  Футер сайта движка v2 (27.11, лаба site-footer v32 «Россыпью» — Claude-B, задача 166-7; дирижёр: «перенесём россыпью в продукт»).
 *  Как v1 (полоса разделов, соцсети, мелкий текст, правила раскладки и страниц — без изменений), меняется только GOATSCOUT внизу:
 *  надпись из целых точек (шаг 6, радиус 1,8 — точка ставится, только если вся помещается в букву), серые 18 %;
 *  появление — точки загораются вразнобой, каждая на миг вспыхивает фиолетовым и остаётся серой (≈ 2,5 с), повторяется, когда футер снова заходит в окно;
 *  под мышью — большое мягкое пятно света по точкам (фиолетовый, синий, розовый плывут), плавно набирает силу и тает.
 *  Canvas: кадры только пока идёт появление или мышь над надписью. */
import { useLayoutEffect, useRef } from 'react'
import { t } from '@/i18n'
import { Icon, type IconName } from '@/atoms/Icon'
import { SITE_SECTIONS, useSiteNav } from '@/engine/common/SiteHeader'
import './SiteFooter.css'

type L = [string, string?]   // подпись, адрес (нет — «скоро»)
const legal = (doc: string) => { const q = new URLSearchParams(location.search); q.set('page', doc); return '?' + q.toString() }
const MORE: L[] = [[t('common:footer.about')], [t('common:footer.terms'), legal('terms')], [t('common:footer.privacy'), legal('privacy')], [t('common:footer.cookies')]]
const SOC: [string, IconName][] = [['Telegram', 'telegram'], ['Twitch', 'twitch'], ['YouTube', 'youtube'], ['Discord', 'discord'], ['X', 'x-logo']]   // значки — атомом Icon (сверка ДС 04.12)
const FINE = t('common:footer.fine')
const WORD = 'GOATSCOUT', FONT = "800 200px 'Inter Tight GS', 'Inter Tight', sans-serif", SHOW = .62, STEP = 6, DOT = 1.8

const Link = ([s, h]: L) => h ? <a key={s} href={h}>{s}</a> : <span key={s} className="site-footer-soon" title={t('common:soon')}>{s}</span>

/** GOATSCOUT точками (canvas): ширина букв = ширина колонки, видны верхние 62 % заглавных. Слои: серые точки (появление россыпью) + свет — копия точек, окрашенная мягкими градиентами под мышью */
function Word() {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const b = box.current, el = cv.current
    if (!b || !el) return
    const g = el.getContext('2d')!, full = document.createElement('canvas'), lt = document.createElement('canvas')
    let L = 0, W = 1, A = 1, H = 1, dots: [number, number, number][] = [], born = -1, raf = 0, k = 1, maxD = 2
    let mouse: [number, number] | null = null, mAmt = 0, mPos: [number, number] = [0, 0]
    const fit = () => {
      const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
      const ls = (x: CanvasRenderingContext2D) => { x.font = FONT; (x as unknown as { letterSpacing: string }).letterSpacing = '-4px' }
      ls(c); const m = c.measureText(WORD); L = m.actualBoundingBoxLeft; W = L + m.actualBoundingBoxRight; A = m.actualBoundingBoxAscent; H = A * SHOW
      c.canvas.width = Math.ceil(W) + 4; c.canvas.height = Math.ceil(A) + 4; ls(c); c.fillStyle = '#fff'; c.fillText(WORD, L + 2, A + 2)
      const px = c.getImageData(0, 0, c.canvas.width, c.canvas.height), at = (x: number, y: number) => px.data[(Math.round(y + 2) * px.width + Math.round(x + 2)) * 4 + 3] > 140
      dots = []
      for (let y = STEP / 2; y < H - DOT; y += STEP) for (let x = STEP / 2; x < W; x += STEP)
        if (at(x, y) && at(x - DOT, y) && at(x + DOT, y) && at(x, y - DOT) && at(x, y + DOT)) dots.push([x, y, Math.abs((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1) * 2.4])
      maxD = Math.max(2, ...dots.map((d) => d[2]))
      size()
    }
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2), w = b.clientWidth
      el.style.height = (w * H / W) + 'px'; el.width = full.width = lt.width = Math.round(w * dpr); el.height = full.height = lt.height = Math.round(w * H / W * dpr); k = el.width / W
      const f = full.getContext('2d')!; f.fillStyle = '#fff'; for (const [x, y] of dots) { f.beginPath(); f.arc(x * k, y * k, DOT * k, 0, 6.2832); f.fill() }
      kick()
    }
    const draw = (now: number) => {
      raf = 0
      const t = born < 0 ? 99 : (now - born) / 1000, T = now / 1000, wave = t < maxD + 1.8
      mAmt += ((mouse ? 1 : 0) - mAmt) * .08
      if (mouse) mPos = [mPos[0] + (mouse[0] - mPos[0]) * .18, mPos[1] + (mouse[1] - mPos[1]) * .18]
      g.clearRect(0, 0, el.width, el.height)
      if (!wave) { g.globalAlpha = .18; g.drawImage(full, 0, 0); g.globalAlpha = 1 }
      else {
        for (const [x, y, dl] of dots) {
          const p = Math.max(0, Math.min(1, (t - dl) / 1.2)); if (p <= 0) continue
          const e = p * p * (3 - 2 * p), cr = Math.exp(-Math.pow((t - dl - .3) / .35, 2))
          g.fillStyle = '#fff'; g.globalAlpha = .18 * e; g.beginPath(); g.arc(x * k, y * k, DOT * k * (.6 + .4 * e), 0, 6.2832); g.fill()
          if (cr > .03) { g.fillStyle = '#a996ff'; g.globalAlpha = .85 * cr; g.beginPath(); g.arc(x * k, y * k, DOT * k * (1 + .3 * cr), 0, 6.2832); g.fill() }
        }
        g.globalAlpha = 1
      }
      if (mAmt > .01) {   // свет под мышью: большое мягкое пятно, цвета внутри плывут; красим копию точек
        const c = lt.getContext('2d')!, mx = mPos[0] * k, my = mPos[1] * k, R = A * 2.4 * k
        c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, lt.width, lt.height)
        const spot = (ox: number, oy: number, col: string, r: number) => { const gr = c.createRadialGradient(mx + ox, my + oy, 0, mx + ox, my + oy, r)
          gr.addColorStop(0, col.replace('A', String(.9 * mAmt))); gr.addColorStop(.5, col.replace('A', String(.35 * mAmt))); gr.addColorStop(1, col.replace('A', '0')); c.fillStyle = gr; c.fillRect(0, 0, lt.width, lt.height) }
        spot(0, 0, 'rgba(139,108,255,A)', R)
        spot(Math.sin(T * .9) * R * .45, Math.cos(T * .7) * R * .2, 'rgba(79,124,255,A)', R * .75)
        spot(Math.cos(T * .6) * R * .5, Math.sin(T * 1.1) * R * .25, 'rgba(211,107,255,A)', R * .6)
        c.globalCompositeOperation = 'destination-in'; c.drawImage(full, 0, 0); g.drawImage(lt, 0, 0)
      }
      if (wave || mouse || mAmt > .01) raf = requestAnimationFrame(draw)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw) }
    const onMove = (e: PointerEvent) => { const r = el.getBoundingClientRect(), q: [number, number] = [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; if (!mouse && mAmt < .05) mPos = q; mouse = q; kick() }
    const onLeave = () => { mouse = null; kick() }
    el.addEventListener('pointermove', onMove); el.addEventListener('pointerleave', onLeave)
    fit(); document.fonts?.load(FONT).then(fit); document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(size); ro.observe(b)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !matchMedia('(prefers-reduced-motion: reduce)').matches) { born = performance.now() + 200; kick() } }, { threshold: .6 }); io.observe(b)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave) }
  }, [])
  return <div className="site-footer-word site-footer-word" ref={box} aria-hidden="true"><canvas ref={cv} /></div>
}

export function SiteFooter() {
  const nav = useSiteNav()
  const sections: L[] = SITE_SECTIONS.map((s) => [s.label, nav.href?.(s.value)])
  return (
    <div className="site-footer-w">
      <footer className="site-footer">
        <nav className="site-footer-row" aria-label={t('common:nav.aria')}>{[...sections, ...MORE].map(Link)}</nav>
        <div className="site-footer-soc">{SOC.map(([n, d]) => <span key={n} className="site-footer-soc__i" role="img" aria-label={n} title={n + ' · ' + t('common:soonLower')}><Icon name={d} size={18} /></span>)}</div>
        <p className="site-footer-fine">{FINE}</p>
        <Word />
      </footer>
    </div>
  )
}
