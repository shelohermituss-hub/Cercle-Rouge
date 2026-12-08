import { useEffect, useRef } from "react"
import { useReducedMotion } from "motion/react"

// Radar du veilleur (canvas) : anneaux, balayage rotatif, échos qui s'éteignent. Pause hors écran / onglet caché.
export function Radar({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext("2d")!
    let w = 0, h = 0, raf = 0, visible = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const blips: { a: number; r: number; life: number }[] = []
    const resize = () => {
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(cv)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(cv)

    const red = "224, 30, 30"
    const draw = (t: number) => {
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - 2
      ctx.clearRect(0, 0, w, h)
      // anneaux et réticule
      for (let i = 1; i <= 5; i++) {
        ctx.beginPath()
        ctx.arc(cx, cy, (R * i) / 5, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${red}, ${0.08 + i * 0.03})`
        ctx.lineWidth = 1
        ctx.stroke()
      }
      ctx.strokeStyle = `rgba(${red}, 0.12)`
      ctx.beginPath()
      ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy)
      ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R)
      ctx.stroke()
      // graduations
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2, l = i % 6 === 0 ? 10 : 4
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R)
        ctx.lineTo(cx + Math.cos(a) * (R - l), cy + Math.sin(a) * (R - l))
        ctx.strokeStyle = `rgba(${red}, 0.35)`
        ctx.stroke()
      }
      // balayage
      const ang = reduce ? -Math.PI / 4 : (t / 4000) * Math.PI * 2
      const g = ctx.createConicGradient(ang - Math.PI / 2.2, cx, cy)
      g.addColorStop(0, `rgba(${red}, 0)`)
      g.addColorStop(0.45 / Math.PI, `rgba(${red}, 0.28)`)
      g.addColorStop(0.46 / Math.PI, `rgba(${red}, 0)`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, R, ang - Math.PI / 2.2, ang)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R)
      ctx.strokeStyle = `rgba(${red}, 0.8)`
      ctx.lineWidth = 1.5
      ctx.stroke()
      // échos
      if (!reduce && Math.random() < 0.025) blips.push({ a: ang - 0.05, r: R * (0.2 + Math.random() * 0.75), life: 1 })
      for (let i = blips.length - 1; i >= 0; i--) {
        const b = blips[i]
        b.life -= 0.006
        if (b.life <= 0) { blips.splice(i, 1); continue }
        const x = cx + Math.cos(b.a) * b.r, y = cy + Math.sin(b.a) * b.r
        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 90, 80, ${b.life})`
        ctx.shadowColor = `rgba(${red}, 1)`
        ctx.shadowBlur = 12
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }
    const loop = (t: number) => {
      if (visible && !document.hidden) draw(t)
      raf = requestAnimationFrame(loop)
    }
    if (reduce) draw(0)
    else raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [reduce])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
