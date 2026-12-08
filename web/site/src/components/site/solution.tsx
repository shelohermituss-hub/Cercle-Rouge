import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

const ease = [0.23, 1, 0.32, 1] as const

/** « LA SOLUTION » puis la grille de tuiles qui épelle CERCLE / ROUGE. */
export function Solution() {
  const reduce = useReducedMotion()
  const rows = ["CERCLE", "      ", "      ", "ROUGE "]

  return (
    <section id="veilleur" className="relative">
      <div className="relative flex min-h-[90svh] flex-col items-center justify-center gap-8 px-6 py-24 text-center">
        <motion.h2
          initial={reduce ? false : { opacity: 0, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9, ease }}
          className="glow font-pixel text-[clamp(3rem,10vw,7.5rem)] leading-none text-primary"
        >
          LA SOLUTION
        </motion.h2>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.7, delay: 0.25, ease }}
          className="max-w-2xl text-[clamp(1.25rem,2.6vw,2rem)] leading-[1.05] font-normal tracking-[-0.03em] text-foreground uppercase"
        >
          Un veilleur sur ton téléphone qui écoute, vérifie, puis alerte ton cercle
        </motion.p>
        <div aria-hidden="true" className="mt-10 flex flex-col items-center">
          <span className="font-mono text-primary">+</span>
          <motion.span
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease }}
            className="h-40 w-px origin-top bg-gradient-to-b from-foreground/50 to-transparent"
          />
        </div>
      </div>

      <div className="relative overflow-hidden px-2 pb-2">
        <div className="relative grid grid-cols-6 gap-2.5 sm:gap-3">
          {rows.flatMap((row, r) =>
            row.split("").map((ch, c) => {
              const lit = r === 2 && c === 0
              return (
                <div
                  key={`${r}-${c}`}
                  className={cn(
                    "relative aspect-square rounded-lg border",
                    lit ? "border-primary bg-primary" : "border-foreground/15 bg-background",
                  )}
                >
                  <span aria-hidden="true" className="absolute -top-[9px] -left-[9px] z-10 size-1.5 rotate-45 bg-foreground/80 sm:-top-[10px] sm:-left-[10px]" />
                  {lit && <span className="absolute top-2 left-2 font-mono text-[9px] text-primary-foreground">◉ toi</span>}
                  {ch.trim() && (
                    <motion.span
                      aria-hidden="true"
                      initial={reduce ? false : { opacity: 0, y: "30%" }}
                      whileInView={{ opacity: 1, y: "0%" }}
                      viewport={{ once: true, margin: "-10%" }}
                      transition={{ duration: 0.6, delay: c * 0.07, ease }}
                      className="absolute inset-0 grid place-items-center font-pixel text-[clamp(2rem,9vw,6.5rem)] text-foreground"
                    >
                      {ch}
                    </motion.span>
                  )}
                </div>
              )
            }),
          )}
          <h3 className="sr-only">Cercle Rouge</h3>
          <div className="pointer-events-none absolute inset-x-0 top-[25%] flex h-1/2 flex-col items-center justify-center gap-6 px-[17%] text-center">
            <p className="max-w-md text-[clamp(1rem,2vw,1.4rem)] leading-tight tracking-[-0.02em] text-foreground/45">
              La rapidité d'une détection locale, la confiance de tes proches.
            </p>
            <span className="flex items-center gap-2 rounded-md border bg-panel px-3 py-1.5 font-mono text-[10px] text-primary">
              <span className="size-1.5 bg-primary" />
              <span className="caret">cercle.rouge --veille</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
