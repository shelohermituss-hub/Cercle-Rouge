import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

/** Phase partagée avec le plan animé (`city.tsx`). */
export const demo = { phase: 0 }

const SPOTS = ["left-[8%] top-[30%] md:left-[14%] md:top-[40%]", "left-[30%] top-[38%] md:left-[44%] md:top-[34%]"]
const ease = [0.23, 1, 0.32, 1] as const

function Tag({ children, className }: { children: string; className?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6, clipPath: "inset(0 100% 0 0)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease }}
      className={cn(
        "absolute flex items-center gap-2 rounded-t-md rounded-b-md bg-danger px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-white",
        className,
      )}
    >
      <span className="size-2.5 bg-white" />
      {children}
    </motion.span>
  )
}

/**
 * Démonstration en boucle par-dessus la ville : un signal est détecté, Cercle Rouge te demande
 * si tout va bien (compte à rebours accéléré), puis prévient tes proches.
 */
export function DetectCard() {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState(reduce ? 3 : 0) // 0 rien · 1 détecté · 2 compte à rebours · 3 proches prévenus
  const [count, setCount] = useState(20)
  const [spot, setSpot] = useState(0)

  useEffect(() => {
    if (reduce) return
    const at = [
      [2600, () => setPhase(1)],
      [3300, () => setPhase(2)],
      [7000, () => setPhase(3)],
      [10500, () => setPhase(0)],
    ] as const
    let timers: ReturnType<typeof setTimeout>[] = []
    const cycle = () => {
      setCount(20)
      timers = at.map(([t, f]) => setTimeout(f, t))
      timers.push(
        setTimeout(() => {
          setSpot((s) => (s + 1) % SPOTS.length)
          cycle()
        }, 12000),
      )
    }
    cycle()
    return () => timers.forEach(clearTimeout)
  }, [reduce])

  useEffect(() => {
    demo.phase = phase
  }, [phase])

  useEffect(() => {
    if (phase !== 2) return
    const id = setInterval(() => setCount((c) => Math.max(0, c - 1)), 180)
    return () => clearInterval(id)
  }, [phase])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <AnimatePresence>
        {phase > 0 && (
          <motion.div
            key={spot}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
            transition={{ duration: 0.4, ease }}
            className={cn("absolute w-[min(64vw,18rem)]", SPOTS[spot])}
          >
            <Tag className="-top-7 left-0">SIGNAL_DÉTECTÉ !</Tag>
            <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl border-2 border-danger bg-black/45 backdrop-blur-md">
              <div className="absolute top-[30%] left-[12%] size-8 rounded-full bg-danger/40 blur-lg" />
              <div className="absolute top-[34%] left-[30%] size-8 rounded-full bg-[#ffb35c]/30 blur-lg" />
              <div className="absolute right-[18%] bottom-[20%] h-6 w-16 bg-mint/10 blur-md" />
              <motion.div
                layout
                transition={{ duration: 0.3, ease }}
                className="relative flex flex-col items-center gap-1 rounded-2xl bg-danger px-5 py-3 text-center text-white shadow-[0_0_40px_rgb(255_51_70/45%)]"
              >
                <span className="text-lg leading-tight">{phase < 3 ? "Tout va bien ?" : "Alerte envoyée"}</span>
                <span className="font-mono text-[10px] text-white/80 tabular-nums">
                  {phase < 3 ? `réponds avant ${count} s` : "3 proches · position 6 h"}
                </span>
              </motion.div>
            </div>
            <AnimatePresence>{phase === 3 && <Tag className="-bottom-7 left-[70%]">PROCHES_PRÉVENUS !</Tag>}</AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
