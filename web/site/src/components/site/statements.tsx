import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"

import { cn } from "@/lib/utils"

type Tone = "green" | "red"

function Cross({ className, tone }: { className: string; tone: Tone }) {
  return (
    <span aria-hidden="true" className={cn("absolute size-3", className)}>
      <span className={cn("absolute top-1/2 left-0 h-px w-full", tone === "red" ? "bg-danger" : "bg-primary/80")} />
      <span className={cn("absolute top-0 left-1/2 h-full w-px", tone === "red" ? "bg-danger" : "bg-primary/80")} />
    </span>
  )
}

function Word({ text, i, p, outline }: { text: string; i: number; p: MotionValue<number>; outline?: boolean }) {
  const a = 0.12 + i * 0.09
  const opacity = useTransform(p, [a, a + 0.08], [0, 1])
  const filter = useTransform(p, [a, a + 0.08], ["blur(10px)", "blur(0px)"])
  const y = useTransform(p, [a, a + 0.08], ["0.3em", "0em"])
  return (
    <motion.span style={{ opacity, filter, y }} className={cn("block", outline ? "outline-text" : "glow")}>
      {text}
    </motion.span>
  )
}

/** Énoncé épinglé dans un cadre à mires, avec faisceau et lignes de balayage (défilement « scrubbé »). */
export function Statement({
  lines,
  outlineFrom = 99,
  tone = "green",
  notes,
  id,
}: {
  lines: string[]
  outlineFrom?: number
  tone?: Tone
  notes: [string, string]
  id?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const still = useTransform(scrollYProgress, () => 1)
  const p = reduce ? still : scrollYProgress
  const scale = useTransform(p, [0.1, 0.4], [0.94, 1])

  return (
    <section ref={ref} id={id} className="relative h-[170vh]">
      <div className="sticky top-7 flex h-[calc(100svh-1.75rem)] items-center justify-center overflow-hidden px-4">
        <motion.div
          style={{ scale }}
          className="relative flex aspect-[4/3] w-full max-w-3xl items-center justify-center sm:aspect-[16/10]"
        >
          <div aria-hidden="true" className="absolute inset-0 border border-foreground/[0.06]" />
          <Cross tone="green" className="-top-1.5 -left-1.5" />
          <Cross tone={tone} className="-top-1.5 -right-1.5" />
          <Cross tone={tone} className="-bottom-1.5 -left-1.5" />
          <Cross tone="green" className="-right-1.5 -bottom-1.5" />
          <div aria-hidden="true" className="scanlines absolute inset-0 opacity-60" />
          <div
            aria-hidden="true"
            className={cn(
              "beam absolute inset-x-[8%] h-24 rounded-[100%] blur-2xl",
              tone === "red" ? "top-1/2 bg-danger/35" : "top-[12%] bg-mint/20",
            )}
          />
          <p aria-hidden="true" className="absolute top-3 left-4 font-mono text-[9px] leading-relaxed whitespace-pre text-dim/50">
            {notes[0]}
          </p>
          <p aria-hidden="true" className="absolute right-4 bottom-3 text-right font-mono text-[9px] leading-relaxed whitespace-pre text-dim/50">
            {notes[1]}
          </p>
          <h2
            aria-label={lines.join(" ")}
            className="relative text-center font-pixel text-[clamp(2.4rem,8.5vw,6.5rem)] leading-[0.92] text-foreground uppercase"
          >
            {lines.map((l, i) => (
              <Word key={l} text={l} i={i} p={p} outline={i >= outlineFrom} />
            ))}
          </h2>
        </motion.div>
      </div>
    </section>
  )
}
