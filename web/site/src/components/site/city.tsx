import { useEffect, useRef } from "react"

import { demo } from "@/components/site/detect-card"

type P = { x: number; y: number }

/**
 * Plan de quartier en pixels, la nuit. Tu (point rouge) suis ton trajet protégé : les lampadaires
 * s'allument un à un sur ton passage. Au signal, tu t'arrêtes (vérification), puis l'alerte part
 * vers 3 de tes 5 proches. Synchronisé avec la carte « SIGNAL_DÉTECTÉ » via `demo.phase`.
 */
export function City({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")!
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    const CELL = 6
    let cols = 0
    let rows = 0
    let xs: number[] = []
    let ys: number[] = []
    let route: P[] = []
    let proches: P[] = []
    let windows: { x: number; y: number; a: number; c: string }[] = []
    let pos = 0
    let alertT = 0
    let raf = 0
    let last = 0
    let visible = true

    let seed = 11
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

    const build = () => {
      seed = 11
      cols = Math.ceil(canvas.clientWidth / CELL)
      rows = Math.ceil(canvas.clientHeight / CELL)
      canvas.width = cols
      canvas.height = rows
      xs = []
      ys = []
      for (let x = 3 + Math.floor(rnd() * 6); x < cols - 2; x += 14 + Math.floor(rnd() * 12)) xs.push(x)
      for (let y = Math.floor(rows * 0.3); y < rows * 0.72; y += 9 + Math.floor(rnd() * 7)) ys.push(y)
      // Trajet en escalier à travers les rues, de bas-gauche vers haut-droite.
      route = []
      let xi = 0
      let yi = ys.length - 1
      const push = (a: P, b: P) => {
        const n = Math.abs(b.x - a.x) + Math.abs(b.y - a.y)
        for (let k = 0; k < n; k++) route.push({ x: a.x + Math.sign(b.x - a.x) * k, y: a.y + Math.sign(b.y - a.y) * k })
      }
      while (xi < xs.length - 1 || yi > 0) {
        const a = { x: xs[xi], y: ys[yi] }
        if ((rnd() < 0.6 && xi < xs.length - 1) || yi === 0) xi++
        else yi--
        push(a, { x: xs[xi], y: ys[yi] })
      }
      route.push({ x: xs[xi], y: ys[yi] })
      // Tes 5 proches : des intersections hors du trajet, réparties.
      proches = []
      const onRoute = new Set(route.map((p) => `${p.x},${p.y}`))
      for (let k = 0; k < 5; k++) {
        for (let tries = 0; tries < 30; tries++) {
          const p = { x: xs[Math.floor(rnd() * xs.length)], y: ys[Math.floor(rnd() * ys.length)] }
          if (!onRoute.has(`${p.x},${p.y}`) && !proches.some((q) => q.x === p.x && q.y === p.y)) {
            proches.push(p)
            break
          }
        }
      }
      // Fenêtres dans les pâtés de maisons.
      windows = []
      const street = (x: number, y: number) => xs.includes(x) || ys.includes(y) || y < rows * 0.3 - 1
      for (let y = Math.floor(rows * 0.3); y < rows; y += 2)
        for (let x = 0; x < cols; x += 2)
          if (!street(x, y) && !street(x + 1, y) && rnd() < 0.22)
            windows.push({ x, y, a: rnd(), c: rnd() < 0.12 ? "#ffb35c" : rnd() < 0.2 ? "#e7b3c4" : "#5fcf88" })
      pos = reduce ? route.length * 0.55 : 0
      alertT = reduce ? 1.2 : 0
      if (reduce) draw(0)
    }

    const line = (a: P, b: P, t: number, color: string) => {
      const n = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y))
      for (let k = 0; k <= n; k += 2) {
        const x = Math.round(a.x + ((b.x - a.x) * k) / n)
        const y = Math.round(a.y + ((b.y - a.y) * k) / n)
        ctx.globalAlpha = k / n <= t ? 0.85 : 0.12
        ctx.fillStyle = color
        ctx.fillRect(x, y, 1, 1)
      }
      const h = Math.min(1, t)
      ctx.globalAlpha = 1
      ctx.fillStyle = "#fff"
      ctx.fillRect(Math.round(a.x + (b.x - a.x) * h) - 1, Math.round(a.y + (b.y - a.y) * h) - 1, 2, 2)
    }

    const draw = (time: number) => {
      ctx.globalAlpha = 1
      ctx.fillStyle = "#0b191b"
      ctx.fillRect(0, 0, cols, rows)
      const top = Math.floor(rows * 0.3)
      // pâtés de maisons
      ctx.fillStyle = "#0f2326"
      ctx.fillRect(0, top, cols, rows - top)
      // rues
      ctx.fillStyle = "#16302f"
      for (const x of xs) ctx.fillRect(x, top, 1, rows - top)
      for (const y of ys) ctx.fillRect(0, y, cols, 1)
      // fenêtres, qui vivent doucement
      for (const w of windows) {
        const a = 0.12 + 0.5 * Math.max(0, Math.sin(w.a * 40 + time * 0.25 * (0.5 + w.a)))
        ctx.globalAlpha = a * 0.6
        ctx.fillStyle = w.c
        ctx.fillRect(w.x, w.y, 1, 1)
      }
      // trajet prévu (pointillé) et parcouru (vert), lampadaires allumés sur ton passage
      const here = Math.floor(pos)
      route.forEach((p, k) => {
        if (k <= here) {
          ctx.globalAlpha = 0.55
          ctx.fillStyle = "#5eff88"
          ctx.fillRect(p.x, p.y, 1, 1)
        } else if (k % 3 === 0) {
          ctx.globalAlpha = 0.3
          ctx.fillStyle = "#98feb8"
          ctx.fillRect(p.x, p.y, 1, 1)
        }
        if (k % 6 === 0 && k <= here) {
          const fresh = Math.max(0, 1 - (here - k) / 40)
          ctx.globalAlpha = 0.45 + fresh * 0.55
          ctx.fillStyle = "#c8ffd9"
          ctx.fillRect(p.x - 1, p.y - 1, 3, 3)
        }
      })
      const end = route[route.length - 1]
      ctx.globalAlpha = 0.9
      ctx.fillStyle = "#98feb8"
      ctx.strokeStyle = "#98feb8"
      ctx.lineWidth = 1
      ctx.strokeRect(end.x - 2.5, end.y - 2.5, 5, 5)

      const me = route[Math.min(route.length - 1, here)]
      const phase = demo.phase
      // alerte : 3 proches reçoivent
      proches.forEach((p, k) => {
        const reached = phase === 3 && k < 3 && alertT > 0.9
        ctx.globalAlpha = reached ? 1 : 0.75
        ctx.fillStyle = reached ? "#5eff88" : "#2a9b5c"
        ctx.fillRect(p.x - 1, p.y - 1, 3, 3)
        if (reached) {
          const r = 3 + ((time * 6) % 5)
          ctx.globalAlpha = 0.5
          ctx.strokeStyle = "#5eff88"
          ctx.strokeRect(p.x - r, p.y - r, r * 2, r * 2)
        }
        if (phase === 3 && k < 3) line(me, p, alertT, "#ff3346")
      })
      // toi
      const pulse = phase === 1 || phase === 2 ? 2 + ((time * 5) % 6) : 2 + ((time * 2) % 4)
      ctx.globalAlpha = phase ? 0.8 : 0.35
      ctx.strokeStyle = phase ? "#ff3346" : "#ff8a95"
      ctx.strokeRect(me.x - pulse + 0.5, me.y - pulse + 0.5, pulse * 2, pulse * 2)
      ctx.globalAlpha = 1
      ctx.fillStyle = "#ff3346"
      ctx.fillRect(me.x - 1, me.y - 1, 3, 3)
      ctx.globalAlpha = 1
    }

    const step = (ms: number) => {
      const dt = Math.min(64, ms - (last || ms)) / 1000
      last = ms
      if (route.length) {
        if (demo.phase === 0) {
          pos += dt * 14
          if (pos >= route.length - 1) pos = 0
          alertT = 0
        } else if (demo.phase === 3) alertT = Math.min(1.2, alertT + dt * 0.9)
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

  return <canvas ref={ref} aria-hidden="true" className={className} style={{ imageRendering: "pixelated" }} />
}
