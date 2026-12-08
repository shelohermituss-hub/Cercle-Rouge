import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, RotateCcwIcon } from "lucide-react"

import { Phone } from "@/components/site/phone"
import { SectionLabel } from "@/components/site/section-label"
import { Button } from "@/components/ui/button"
import { screen } from "@/lib/screens"

const HOLD_MS = 1500

// Démo du vrai geste SOS (appui long de 1,5 s). Rien n'est envoyé : c'est une simulation dans la page.
export function SosDemo() {
  const [state, setState] = useState<"idle" | "holding" | "sent">("idle")
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const start = () => {
    if (state === "sent") return
    setState("holding")
    timer.current = window.setTimeout(() => {
      setState("sent")
      navigator.vibrate?.(200)
    }, HOLD_MS)
  }
  const cancel = () => {
    window.clearTimeout(timer.current)
    setState((s) => (s === "holding" ? "idle" : s))
  }

  const label = state === "sent" ? "Alerte de démo envoyée" : state === "holding" ? "Continue…" : "SOS · maintenir 1,5 s"

  return (
    <section className="relative isolate overflow-hidden border-t py-24 sm:py-32">
      <div className="absolute bottom-[-30%] left-1/2 -z-10 size-[50rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <SectionLabel
            align="left"
            index="02"
            label="essaie-le"
            title="Le SOS tient en un seul geste."
            text="Maintiens le bouton 1,5 seconde, comme dans l'app. Assez long pour éviter un appui par erreur, assez court pour une vraie urgence. Ici, c'est une démonstration : rien n'est envoyé."
          />

          <div className="flex flex-col items-start gap-4">
            <button
              type="button"
              aria-label="Maintenir pour déclencher le SOS de démonstration"
              onPointerDown={start}
              onPointerUp={cancel}
              onPointerLeave={cancel}
              onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && start()}
              onKeyUp={cancel}
              onContextMenu={(e) => e.preventDefault()}
              className="group relative h-16 w-72 font-mono tracking-wide uppercase text-base touch-none overflow-hidden rounded-full bg-brand-soft font-semibold ring-1 ring-primary/50 transition-transform duration-150 ease-out outline-none select-none focus-visible:ring-4 focus-visible:ring-ring/50 active:scale-[0.97]"
            >
              {/* Deux libellés superposés : rouge sur le fond, blanc dans le remplissage (lent à l'appui, rapide au relâchement). */}
              <span className="relative text-primary">{label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-0 grid place-items-center bg-primary text-primary-foreground"
                style={{
                  clipPath: state === "idle" ? "inset(0 100% 0 0)" : "inset(0 0 0 0)",
                  transition:
                    state === "holding" ? `clip-path ${HOLD_MS}ms linear` : "clip-path 200ms cubic-bezier(0.23, 1, 0.32, 1)",
                }}
              >
                {label}
              </span>
            </button>
            <AnimatePresence>
              {state === "sent" && (
                <motion.div
                  className="flex flex-col items-start gap-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                >
                  <ul className="flex flex-col gap-2 font-mono text-xs text-muted-foreground" aria-live="polite">
                    {["Compte à rebours de 5 s pour annuler", "Jean et Nadège · notification et SMS", "Ta position pendant 6 h", "Enregistrement chiffré"].map((t, i) => (
                      <motion.li
                        key={t}
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.08, duration: 0.3 }}
                      >
                        <CheckIcon className="size-4 text-signal" aria-hidden="true" />
                        {t}
                      </motion.li>
                    ))}
                  </ul>
                  <Button variant="ghost" size="sm" onClick={() => setState("idle")}>
                    <RotateCcwIcon data-icon="inline-start" />
                    Recommencer
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="relative mx-auto">
          <Phone
            src={screen(state === "sent" ? "VerreSosCompte" : "VerreSos")}
            alt={state === "sent" ? "Écran du compte à rebours SOS" : "Écran SOS : maintenir pour alerter"}
          />
        </div>
      </div>
    </section>
  )
}
