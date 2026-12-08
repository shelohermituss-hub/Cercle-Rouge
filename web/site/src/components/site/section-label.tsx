import { Scramble } from "@/components/site/scramble"
import { cn } from "@/lib/utils"

// En-tête de section façon console : [01] // FONCTIONNEMENT, titre décodé à l'apparition.
export function SectionLabel({ index, label, title, text, align = "center" }: { index: string; label: string; title: string; text?: string; align?: "center" | "left" }) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-4", align === "center" ? "mx-auto items-center text-center" : "items-start")}>
      <span className="font-mono text-xs tracking-widest text-primary uppercase">
        [{index}] <span className="text-muted-foreground">//</span> <Scramble text={label} duration={600} />
      </span>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h2>
      {text && <p className="text-lg text-pretty text-muted-foreground">{text}</p>}
    </div>
  )
}

// Pose --x / --y sur la carte survolée (halo .spotlight).
export function onSpot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`)
}
