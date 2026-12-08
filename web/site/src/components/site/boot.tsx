import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

const LINES = [
  ["LOAD", "noyau.veilleur"],
  ["LOAD", "yamnet-1 (local)"],
  ["LOAD", "keystore + tink"],
  ["LOAD", "file.hors_ligne"],
  ["LOAD", "sms.secours"],
  ["CHECK", "audio_sortant = 0 octet"],
] as const

const STEP = 230
const TOTAL = LINES.length * STEP + 900

/** Écran de démarrage « Console.log », une fois par session ; clic ou touche pour passer. */
export function Boot() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem("cr-boot")
    } catch {
      return false
    }
  })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!show) return
    if (reduce) {
      setShow(false)
      return
    }
    try {
      sessionStorage.setItem("cr-boot", "1")
    } catch {
      /* stockage indisponible : on rejouera, sans gravité */
    }
    const tick = setInterval(() => setN((v) => v + 1), STEP)
    const end = setTimeout(() => setShow(false), TOTAL)
    const skip = () => setShow(false)
    addEventListener("keydown", skip)
    addEventListener("pointerdown", skip)
    document.documentElement.style.overflow = "hidden"
    return () => {
      clearInterval(tick)
      clearTimeout(end)
      removeEventListener("keydown", skip)
      removeEventListener("pointerdown", skip)
      document.documentElement.style.overflow = ""
    }
  }, [show, reduce])

  const done = n > LINES.length
  const progress = Math.min(1, n / LINES.length)

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col bg-background font-mono text-xs"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
        >
          <div className="flex h-7 items-center border-b px-3 text-[10px] text-primary">Console.log</div>
          <div className="flex flex-1 flex-col justify-center gap-1.5 px-6 sm:px-16">
            {LINES.slice(0, n).map(([k, v]) => (
              <div key={v} className="flex gap-4 text-foreground/80">
                <span className="w-12 text-dim">{k}</span>
                <span className="flex-1">{v}</span>
                <span className="text-primary">[ok]</span>
              </div>
            ))}
            <div className="mt-4 flex h-3 max-w-md gap-px">
              {Array.from({ length: 32 }, (_, i) => (
                <span
                  key={i}
                  className="flex-1 transition-colors duration-150"
                  style={{ background: i / 32 < progress ? "var(--primary)" : "var(--border)" }}
                />
              ))}
            </div>
            {done && (
              <div className="mt-4 flex flex-col gap-1.5">
                <span className="text-foreground/80">Boot Complete · Exit Code 0</span>
                <span className="w-fit bg-primary px-1.5 py-0.5 text-primary-foreground">&gt; Bienvenue dans Cercle Rouge</span>
                <pre className="mt-4 font-pixel text-3xl leading-none text-primary sm:text-5xl">CERCLE ROUGE</pre>
              </div>
            )}
          </div>
          <div className="px-6 pb-6 text-[10px] text-dim sm:px-16">appuie sur une touche pour passer</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
