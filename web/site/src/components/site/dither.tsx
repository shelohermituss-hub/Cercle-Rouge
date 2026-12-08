import { useEffect, useRef } from "react"

/**
 * Champ de points « cercle » : des ondes partent de toi (point rouge) et atteignent tes 5 proches.
 * Canvas DPR-aware, en pause hors écran / onglet caché, figé si « réduire les animations ».
 */
export function Dither({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")!
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    const mouse = { x: -1e4, y: -1e4 }
    const GAP = 9

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduce) draw(1.2)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const cx = w * (w > 900 ? 0.68 : 0.5)
      const cy = h * 0.6
      const R = Math.min(w, h) * 0.34
      // Onde qui part du centre toutes les 3,2 s.
      const wave = ((t % 3.2) / 3.2) * R * 1.9
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const d = Math.hypot(x - cx, y - cy)
          const ring = Math.exp(-((d - R) ** 2) / 260) * 0.75
          const pulse = Math.exp(-((d - wave) ** 2) / 500) * (1 - wave / (R * 1.9)) * 0.9
          const md = Math.hypot(x - mouse.x, y - mouse.y)
          const hover = Math.exp(-(md * md) / 9000) * 0.6
          const base = 0.05 + 0.05 * Math.sin(x * 0.013 + y * 0.021 + t * 0.6)
          const a = Math.min(1, base + ring + pulse + hover)
          if (a < 0.07) continue
          ctx.fillStyle = `rgba(94,255,136,${a * 0.8})`
          const s = a > 0.5 ? 2.2 : 1.6
          ctx.fillRect(x - s / 2, y - s / 2, s, s)
        }
      }
      // Toi, au centre.
      ctx.fillStyle = "#ff3346"
      ctx.shadowColor = "#ff3346"
      ctx.shadowBlur = 24
      ctx.fillRect(cx - 5, cy - 5, 10, 10)
      // Tes 5 proches, sur le cercle : ils s'allument quand l'onde les atteint.
      for (let i = 0; i < 5; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5 + t * 0.05
        const px = cx + Math.cos(ang) * R
        const py = cy + Math.sin(ang) * R
        const lit = Math.exp(-((wave - R) ** 2) / 900)
        ctx.shadowColor = "#5eff88"
        ctx.shadowBlur = 10 + lit * 30
        ctx.fillStyle = `rgba(200,255,217,${0.55 + lit * 0.45})`
        ctx.fillRect(px - 4, py - 4, 8, 8)
      }
      ctx.shadowBlur = 0
    }

    const loop = (ms: number) => {
      draw(ms / 1000)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (!reduce && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener("visibilitychange", onVis)
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    addEventListener("pointermove", onMove, { passive: true })
    resize()
    start()
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      removeEventListener("pointermove", onMove)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
