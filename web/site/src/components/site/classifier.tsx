import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"

// Simulation de l'écoute locale : spectre + probabilités par classe (comme l'écran « Le veilleur »). Rien n'est capté.
const classes = [
  { label: "Voix au loin", base: 0.62 },
  { label: "Musique", base: 0.48 },
  { label: "Circulation", base: 0.31 },
  { label: "Cri, appel à l'aide", base: 0.02 },
]

export function Classifier() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const [p, setP] = useState(classes.map((c) => c.base))
  const [bars, setBars] = useState(() => Array.from({ length: 32 }, () => 0.4))

  useEffect(() => {
    if (!inView || reduce) return
    const id = window.setInterval(() => {
      setP(classes.map((c) => Math.max(0.01, Math.min(0.97, c.base + (Math.random() - 0.5) * (c.base > 0.1 ? 0.18 : 0.02)))))
      setBars((b) => b.map((_, i) => 0.15 + Math.abs(Math.sin(Date.now() / 300 + i * 0.7)) * 0.6 + Math.random() * 0.25))
    }, 140)
    return () => window.clearInterval(id)
  }, [inView, reduce])

  return (
    <div ref={ref} aria-hidden="true" className="flex flex-col gap-4 font-mono text-[11px]">
      <div className="flex h-16 items-end gap-[3px]">
        {bars.map((v, i) => (
          <span key={i} className="flex-1 rounded-[1px] bg-gradient-to-t from-primary/30 to-primary transition-[height] duration-150 ease-out" style={{ height: `${v * 100}%` }} />
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {classes.map((c, i) => (
          <div key={c.label} className="grid grid-cols-[1fr_3.5rem] items-center gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-muted-foreground">{c.label}</span>
              <span className="h-1 overflow-hidden rounded-full bg-foreground/10">
                <span className={`block h-full rounded-full transition-[width] duration-200 ease-out ${i === 3 ? "bg-signal" : "bg-primary"}`} style={{ width: `${p[i] * 100}%` }} />
              </span>
            </div>
            <span className="text-right tabular-nums">{p[i].toFixed(2)}</span>
          </div>
        ))}
      </div>
      <span className="text-muted-foreground/70">model=yamnet-1 · local · aucun audio enregistré</span>
    </div>
  )
}
