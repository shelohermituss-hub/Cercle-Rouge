import { useRef, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"

import { cn } from "@/lib/utils"

type Tone = "green" | "red"
type Item = { lines: string[]; outlineFrom?: number; tone?: Tone; notes: [string, string] }

const items: Item[] = [
  { lines: ["Le danger", "va vite"], notes: ["// 21:04 · rue déserte\n// réseau : 1 barre", "sortie.fin()\n  .trop_tard();"] },
  {
    lines: ["Personne", "ne sait", "où tu es"],
    outlineFrom: 1,
    tone: "red",
    notes: ["// position : inconnue\n// proches : 0 prévenu", "while (silence) {\n  attendre();\n}"],
  },
  {
    lines: ["Appeler", "n'est pas", "toujours", "possible"],
    notes: ["// mains occupées\n// écran verrouillé", "appel.impossible\n  = true;"],
  },
]

const ease = [0.23, 1, 0.32, 1] as const

function Cross({ className, tone }: { className: string; tone: Tone }) {
  return (
    <span aria-hidden="true" className={cn("absolute size-3", className)}>
      <span className={cn("absolute top-1/2 left-0 h-px w-full transition-colors duration-500", tone === "red" ? "bg-danger" : "bg-primary/80")} />
      <span className={cn("absolute top-0 left-1/2 h-full w-px transition-colors duration-500", tone === "red" ? "bg-danger" : "bg-primary/80")} />
    </span>
  )
}

/** Les trois énoncés du problème dans un seul cadre épinglé : ils se relaient au défilement. */
export function Problem() {
  const ref = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(items.length - 1, Math.floor(v * items.length))))
  const it = items[i]
  const tone = it.tone ?? "green"

  return (
    <section ref={ref} id="probleme" className="relative h-[220vh]">
      <h2 className="sr-only">{items.map((x) => x.lines.join(" ")).join(". ")}.</h2>
      <div className="sticky top-7 flex h-[calc(100svh-1.75rem)] items-center justify-center overflow-hidden px-4">
        <div aria-hidden="true" className="relative flex aspect-[4/3] w-full max-w-3xl items-center justify-center sm:aspect-[16/10]">
          <div className="absolute inset-0 border border-foreground/[0.06]" />
          <Cross tone="green" className="-top-1.5 -left-1.5" />
          <Cross tone={tone} className="-top-1.5 -right-1.5" />
          <Cross tone={tone} className="-bottom-1.5 -left-1.5" />
          <Cross tone="green" className="-right-1.5 -bottom-1.5" />
          <div className="scanlines absolute inset-0 opacity-60" />
          <div
            className={cn(
              "beam absolute inset-x-[8%] h-24 rounded-[100%] blur-2xl transition-[top,background-color] duration-700",
              tone === "red" ? "top-1/2 bg-danger/35" : "top-[12%] bg-mint/20",
            )}
          />
          <p className="absolute top-3 left-4 font-mono text-[9px] leading-relaxed whitespace-pre text-dim/50">{it.notes[0]}</p>
          <p className="absolute right-4 bottom-6 text-right font-mono text-[9px] leading-relaxed whitespace-pre text-dim/50">{it.notes[1]}</p>
          <div className="absolute right-4 bottom-3 flex gap-1.5">
            {items.map((_, k) => (
              <span key={k} className={cn("h-1 w-5 transition-colors duration-300", k === i ? "bg-primary" : "bg-foreground/15")} />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              exit={{ opacity: 0, filter: "blur(8px)", transition: { duration: 0.2 } }}
              className="relative flex flex-col items-center"
            >
              <p className="text-center font-pixel text-[clamp(2.4rem,8.5vw,6.5rem)] leading-[0.92] text-foreground uppercase">
                {it.lines.map((l, k) => (
                  <motion.span
                    key={l}
                    initial={{ opacity: 0, y: "0.3em", filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
                    transition={{ duration: 0.5, delay: k * 0.09, ease }}
                    className={cn("block", k >= (it.outlineFrom ?? 99) ? "outline-text" : "glow")}
                  >
                    {l}
                  </motion.span>
                ))}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
