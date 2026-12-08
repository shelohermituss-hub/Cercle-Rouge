import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduce) {
      ref.current.textContent = `${to}${suffix}`
      return
    }
    const c = animate(0, to, {
      duration: 1.4,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => ref.current && (ref.current.textContent = `${Math.round(v)}${suffix}`),
    })
    return () => c.stop()
  }, [inView, reduce, to, suffix])
  return <span ref={ref}>{`0${suffix}`}</span>
}

const stats = [
  { to: 0, suffix: " octet", label: "d'audio envoyé en fonctionnement normal" },
  { to: 20, suffix: " s", label: "pour répondre « je vais bien » avant toute alerte (par défaut)" },
  { to: 6, suffix: " h", label: "au plus : la durée de vie d'un lien de suivi" },
  { to: 5, suffix: "", label: "proches de confiance au maximum" },
]

export function Stats() {
  return (
    <section aria-label="Chiffres clés" className="border-t">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y px-0 sm:px-6 lg:grid-cols-4 lg:divide-y-0">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-2 px-6 py-10">
            <span className="font-mono text-4xl font-semibold tracking-tight text-primary tabular-nums [text-shadow:0_0_24px_oklch(0.62_0.22_27/45%)] sm:text-5xl">
              <Count to={s.to} suffix={s.suffix} />
            </span>
            <span className="font-mono text-xs text-muted-foreground">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
