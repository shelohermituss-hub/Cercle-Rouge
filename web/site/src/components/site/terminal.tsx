import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

export type Line = { t: string; text: string; tone?: "ok" | "warn" | "alert" | "dim" }

const tones = {
  ok: "text-signal",
  warn: "text-amber-300",
  alert: "text-primary",
  dim: "text-muted-foreground",
}

// Fenêtre de terminal : les lignes s'écrivent une à une puis la séquence recommence (journal simulé du veilleur).
export function Terminal({ title, lines, className, loop = true, speed = 650 }: { title: string; lines: Line[]; className?: string; loop?: boolean; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-40px" })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? lines.length : 0)

  useEffect(() => {
    if (reduce || !inView) return
    const id = window.setTimeout(() => setN((v) => (v >= lines.length ? (loop ? 0 : v) : v + 1)), n >= lines.length ? 3200 : speed)
    return () => window.clearTimeout(id)
  }, [n, inView, reduce, lines.length, loop, speed])

  return (
    <div ref={ref} className={cn("dark overflow-hidden rounded-xl border border-white/10 bg-neutral-950/95 text-foreground font-mono text-[12px] shadow-2xl backdrop-blur-md", className)} aria-hidden="true">
      <div className="flex items-center gap-2 border-b px-3 py-2 text-muted-foreground">
        <span className="size-2.5 rounded-full bg-primary/80" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-2 truncate">{title}</span>
      </div>
      <div className="flex min-h-[13rem] flex-col gap-1 p-3 leading-relaxed">
        {lines.slice(0, n).map((l, i) => (
          <div key={i} className="flex gap-3">
            <span className="shrink-0 text-muted-foreground/60 tabular-nums">{l.t}</span>
            <span className={cn("min-w-0", tones[l.tone ?? "dim"], i === n - 1 && "caret")}>{l.text}</span>
          </div>
        ))}
        {n === 0 && <span className="caret text-muted-foreground" />}
      </div>
    </div>
  )
}
