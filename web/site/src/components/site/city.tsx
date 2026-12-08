import { useEffect, useRef } from "react"

import { demo } from "@/components/site/detect-card"

type P = { x: number; y: number }
type Win = P & { on: number; target: number; c: string }

const WIN = ["#ff8a95", "#ffb35c", "#ffd08a", "#7ee8a0", "#e7b3c4", "#ff4d5e", "#c8ffd9", "#ff8a95"]
const TONES = ["#151012", "#1a1316", "#121a1b", "#1d1719", "#0f1415", "#181214"]

/**
 * Quartier de nuit vu d'en haut, en mosaïque de gros pixels avec halo (rendu basse résolution + copie floutée).
 * Les fenêtres s'allument l'une après l'autre, puis tu (point rouge) suis ton trajet protégé : lampadaires et
 * fenêtres s'éclairent sur ton passage. Au signal, l'alerte part vers 3 de tes 5 proches (`demo.phase`).
 */
export function City({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const glowRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const glow = glowRef.current!
    const ctx = canvas.getContext("2d")!
    const gctx = glow.getContext("2d")!
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    let cols = 0
    let rows = 0
    let tones: string[] = []
    let isStreet: Uint8Array = new Uint8Array()
    let xs: number[] = []
    let ys: number[] = []
    let route: P[] = []
    let proches: P[] = []
    let wins: Win[] = []
    let order: number[] = []
    let lit = 0
    let pos = 0
    let alertT = 0
    let raf = 0
    let last = 0
    let visible = true

    let seed = 11
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

    const build = () => {
      seed = 11
      const cell = canvas.clientWidth < 640 ? 8 : 11
      cols = Math.ceil(canvas.clientWidth / cell)
      rows = Math.ceil(canvas.clientHeight / cell)
      canvas.width = glow.width = cols
      canvas.height = glow.height = rows
      xs = []
      ys = []
      for (let x = 2 + Math.floor(rnd() * 4); x < cols - 1; x += 8 + Math.floor(rnd() * 6)) xs.push(x)
      for (let y = 1 + Math.floor(rnd() * 3); y < rows - 1; y += 6 + Math.floor(rnd() * 5)) ys.push(y)
      isStreet = new Uint8Array(cols * rows)
      for (const x of xs) for (let y = 0; y < rows; y++) isStreet[y * cols + x] = 1
      for (const y of ys) for (let x = 0; x < cols; x++) isStreet[y * cols + x] = 1
      tones = Array.from({ length: cols * rows }, () => TONES[Math.floor(rnd() * TONES.length)])
      // fenêtres : uniquement dans les pâtés, en grappes
      wins = []
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++)
          if (!isStreet[y * cols + x] && rnd() < 0.3) wins.push({ x, y, on: 0, target: 0, c: WIN[Math.floor(rnd() * WIN.length)] })
      order = wins.map((_, i) => i).sort(() => rnd() - 0.5)
      lit = 0
      // trajet en escalier dans la bande visible (entre le titre et le texte)
      const mobile = canvas.clientWidth < 640
      const band = ys.filter((y) => (mobile ? y > rows * 0.46 && y < rows * 0.62 : y > rows * 0.3 && y < rows * 0.75))
      const yl = band.length >= 2 ? band : ys
      route = []
      let xi = 0
      let yi = yl.length - 1
      const push = (a: P, b: P) => {
        const n = Math.abs(b.x - a.x) + Math.abs(b.y - a.y)
        for (let k = 0; k < n; k++) route.push({ x: a.x + Math.sign(b.x - a.x) * k, y: a.y + Math.sign(b.y - a.y) * k })
      }
      while (xi < xs.length - 1 || yi > 0) {
        const a = { x: xs[xi], y: yl[yi] }
        if ((rnd() < 0.62 && xi < xs.length - 1) || yi === 0) xi++
        else yi--
        push(a, { x: xs[xi], y: yl[yi] })
      }
      route.push({ x: xs[xi], y: yl[yi] })
      // 5 proches sur des intersections hors trajet, dans la bande
      const onRoute = new Set(route.map((p) => `${p.x},${p.y}`))
      proches = []
      for (let k = 0; k < 5; k++)
        for (let t = 0; t < 40; t++) {
          const p = { x: xs[Math.floor(rnd() * xs.length)], y: yl[Math.floor(rnd() * yl.length)] }
          if (!onRoute.has(`${p.x},${p.y}`) && !proches.some((q) => q.x === p.x && q.y === p.y)) {
            proches.push(p)
            break
          }
        }
      pos = reduce ? route.length * 0.55 : 0
      alertT = reduce ? 1.2 : 0
      if (reduce) {
        order.slice(0, Math.floor(wins.length * 0.35)).forEach((i) => (wins[i].on = wins[i].target = 1))
        draw(0)
      }
    }

    const px = (x: number, y: number, c: string, a = 1, s = 1) => {
      ctx.globalAlpha = a
      ctx.fillStyle = c
      ctx.fillRect(x, y, s, s)
    }

    const draw = (time: number) => {
      // sol : mosaïque de tons, plus sombre vers le haut (profondeur)
      for (let y = 0; y < rows; y++) {
        const depth = 0.45 + 0.55 * (y / rows)
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x
          px(x, y, isStreet[i] ? "#0a0f10" : tones[i], depth)
        }
      }
      for (const w of wins) if (w.on > 0.03) px(w.x, w.y, w.c, w.on * (0.35 + 0.65 * (w.y / rows)))

      // trajet prévu (pointillé) puis parcouru (vert = protégé)
      const here = Math.floor(pos)
      route.forEach((p, k) => {
        if (k <= here) px(p.x, p.y, "#5eff88", 0.9)
        else if (k % 2 === 0) px(p.x, p.y, "#ffd6da", 0.22)
      })
      // lampadaires aux intersections déjà traversées
      route.forEach((p, k) => {
        if (k <= here && xs.includes(p.x) && ys.includes(p.y)) px(p.x, p.y, "#e6fff0", 1)
      })
      const end = route[route.length - 1]
      px(end.x, end.y, "#ffd6da", 0.6 + 0.4 * Math.sin(time * 3))

      const me = route[Math.min(route.length - 1, here)]
      const phase = demo.phase
      proches.forEach((p, k) => {
        const reached = phase === 3 && k < 3 && alertT > 0.9
        px(p.x, p.y, reached ? "#5eff88" : "#2a9b5c", reached ? 1 : 0.8)
        if (reached) {
          const r = 1 + Math.floor((time * 4) % 3)
          ctx.globalAlpha = 0.6
          ctx.strokeStyle = "#5eff88"
          ctx.lineWidth = 1
          ctx.strokeRect(p.x - r + 0.5, p.y - r + 0.5, r * 2, r * 2)
        }
        if (phase === 3 && k < 3) {
          const n = Math.max(Math.abs(p.x - me.x), Math.abs(p.y - me.y))
          for (let s = 0; s <= n; s++) {
            const f = s / n
            if (f > alertT) break
            px(Math.round(me.x + (p.x - me.x) * f), Math.round(me.y + (p.y - me.y) * f), "#ff3346", s % 2 ? 0.45 : 0.9)
          }
        }
      })
      // toi
      const r = phase === 1 || phase === 2 ? 1 + Math.floor((time * 6) % 3) : 1 + Math.floor((time * 2) % 2)
      ctx.globalAlpha = phase ? 0.9 : 0.4
      ctx.strokeStyle = "#ff3346"
      ctx.lineWidth = 1
      ctx.strokeRect(me.x - r + 0.5, me.y - r + 0.5, r * 2, r * 2)
      px(me.x, me.y, "#ff3346", 1)
      ctx.globalAlpha = 1
      // halo : copie floutée par CSS
      gctx.clearRect(0, 0, cols, rows)
      gctx.drawImage(canvas, 0, 0)
    }

    const step = (ms: number) => {
      const dt = Math.min(64, ms - (last || ms)) / 1000
      last = ms
      if (route.length) {
        // 1) allumage progressif des fenêtres, puis la ville vit
        const target = Math.floor(wins.length * 0.3)
        if (lit < target) for (let k = 0; k < Math.max(2, dt * 260) && lit < target; k++) wins[order[lit++]].target = 1
        else if (Math.random() < 0.25) {
          const w = wins[Math.floor(Math.random() * wins.length)]
          w.target = w.target ? 0 : 1
        }
        // 2) trajet et alerte
        if (demo.phase === 0) {
          pos += dt * 9
          if (pos >= route.length - 1) pos = 0
          alertT = 0
          const me = route[Math.floor(pos)]
          for (const w of wins) if (Math.abs(w.x - me.x) + Math.abs(w.y - me.y) < 3) w.target = 1
        } else if (demo.phase === 3) alertT = Math.min(1.2, alertT + dt * 0.9)
        for (const w of wins) w.on += (w.target - w.on) * Math.min(1, dt * 6)
        draw(ms / 1000)
      }
      raf = requestAnimationFrame(step)
    }
    const start = () => {
      if (!reduce && !raf && visible && !document.hidden) {
        last = 0
        raf = requestAnimationFrame(step)
      }
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const ro = new ResizeObserver(() => {
      build()
      if (route.length) draw(0)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener("visibilitychange", onVis)
    start()
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])

  return (
    <div aria-hidden="true" className={className}>
      <div className="city-drift absolute inset-0">
        <canvas ref={ref} className="absolute inset-0 size-full" style={{ imageRendering: "pixelated" }} />
        <canvas ref={glowRef} className="absolute inset-0 size-full opacity-80 mix-blend-screen blur-[10px] saturate-150" />
      </div>
    </div>
  )
}
