import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { latest } from "@/lib/releases"

const lines = [
  `cercle-rouge ${latest?.tag ?? ""} · démarrage du veilleur`,
  "modèle audio yamnet-1 ............ local  [ ok ]",
  "chiffrement keystore + tink ...... prêt   [ ok ]",
  "audio sortant .................... 0 octet [ ok ]",
  "cercle de proches ................ 3 / 5  [ ok ]",
]

// Séquence de démarrage (une fois par session, ~1,6 s, clic ou touche pour passer, ignorée si « réduire les animations »).
export function Boot() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => !sessionStorage.getItem("cr-boot"))
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!show) return
    if (reduce) return setShow(false)
    sessionStorage.setItem("cr-boot", "1")
    const skip = () => setShow(false)
    window.addEventListener("keydown", skip)
    window.addEventListener("pointerdown", skip)
    const ids = lines.map((_, i) => window.setTimeout(() => setN(i + 1), 120 + i * 230))
    ids.push(window.setTimeout(skip, 120 + lines.length * 230 + 380))
    return () => {
      ids.forEach(clearTimeout)
      window.removeEventListener("keydown", skip)
      window.removeEventListener("pointerdown", skip)
    }
  }, [show, reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-background px-6 font-mono text-[13px]"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
        >
          <div className="flex w-full max-w-xl flex-col gap-1.5">
            {lines.slice(0, n).map((l, i) => (
              <div key={i} className={i === 0 ? "mb-2 text-foreground" : "text-muted-foreground"}>
                <span className="text-primary">{i === 0 ? "$ " : "> "}</span>
                {l.replace(/\[ ok \]$/, "")}
                {/\[ ok \]$/.test(l) && <span className="text-signal">[ ok ]</span>}
              </div>
            ))}
            <div className="mt-3 h-px w-full overflow-hidden bg-border">
              <motion.div className="h-full bg-primary" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.4, ease: "linear" }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
