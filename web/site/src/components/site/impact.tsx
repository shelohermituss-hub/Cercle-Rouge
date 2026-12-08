import { useEffect, useRef, useState } from "react"
import { animate, motion, useInView, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

function Count({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-15%" })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.4, ease: [0.23, 1, 0.32, 1], onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, reduce, to])
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {v}
    </span>
  )
}

const card = "relative overflow-hidden rounded-xl p-5 sm:p-6"

/** Section claire vert menthe : les chiffres clés en police pixel. */
export function Impact() {
  return (
    <section className="relative bg-[linear-gradient(180deg,#e3fff0_0%,#b9ffd0_45%,#5eff88_100%)] px-4 pt-20 pb-20 text-background sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        <span className="font-mono text-[10px] tracking-widest uppercase">Cercle Rouge · en chiffres</span>
        <h2 className="max-w-3xl text-[clamp(1.8rem,4.4vw,3.2rem)] leading-[0.98] tracking-[-0.04em] uppercase">
          Une protection sans abonnement, sans écoute dans le cloud, sans surveillance.
        </h2>
        <p className="max-w-md text-sm text-background/70">
          L'analyse se fait sur ton téléphone. Tes proches ne reçoivent que ce qu'il faut, quand il le faut, et pour
          un temps limité.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-2">
        <div className={cn(card, "flex min-h-64 flex-col justify-between bg-white/55")}>
          <span className="text-sm">Audio brut qui quitte ton téléphone</span>
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-52 -translate-1/2 rounded-full bg-primary blur-2xl" />
          <span className="relative self-end font-pixel text-6xl leading-none sm:text-7xl">
            <Count to={0} /> octet
          </span>
        </div>

        <div className={cn(card, "flex min-h-64 flex-col justify-between bg-background text-foreground")}>
          <span className="text-sm">Pour répondre « je vais bien » avant l'alerte</span>
          <div className="relative font-pixel leading-[0.85] text-primary">
            <span className="glow relative text-8xl sm:text-9xl">
              <Count to={20} />
              <span className="text-4xl"> s</span>
            </span>
          </div>
          <span className="font-mono text-[10px] text-dim">réglable de 10 à 30 s</span>
        </div>

        <div className={cn(card, "flex min-h-56 flex-col justify-between border border-background/15")}>
          <span className="text-sm">Durée de vie maximale d'un lien de suivi</span>
          <span className="font-pixel text-8xl leading-none">
            <Count to={6} /> h
          </span>
          <span className="font-mono text-[10px] opacity-70">2 à 6 h, puis le lien s'éteint tout seul</span>
        </div>

        <div className={cn(card, "flex min-h-56 flex-col justify-between bg-background/90 text-foreground")}>
          <span className="text-sm">Proches alertés en premier, sur les 5 de ton cercle</span>
          <div className="flex items-end justify-between gap-4">
            <div aria-hidden="true" className="flex gap-2.5">
              {Array.from({ length: 5 }, (_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className={cn(
                    "size-7 rounded-full border-2 sm:size-9",
                    i < 3 ? "border-primary bg-primary shadow-[0_0_16px_rgb(94_255_136/60%)]" : "border-primary/60",
                  )}
                />
              ))}
            </div>
            <span className="font-pixel text-7xl leading-none text-primary">
              <Count to={3} />
              <span className="font-mono text-3xl text-mint/70">/5</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
