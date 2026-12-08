import { useRef, useState } from "react"
import { BellRingIcon, EarIcon, ListChecksIcon, type LucideIcon } from "lucide-react"
import { useMotionValueEvent, useScroll } from "motion/react"

import { cn } from "@/lib/utils"

type Step = {
  key: string
  label: string
  Icon: LucideIcon
  color: string
  lead: string
  items: [string, string][]
}

const steps: Step[] = [
  {
    key: "ecouter",
    label: "Écouter",
    Icon: EarIcon,
    color: "#2fb89a",
    lead: "Quand tu actives la protection, un petit modèle tourne sur ton téléphone et reconnaît les cris, les appels à l'aide et ta phrase secrète.",
    items: [
      ["Opt-in, toujours visible", "Une notification reste affichée tant que le micro écoute. Aucun mode caché."],
      ["100 % local", "Le son est analysé sur l'appareil. Aucun audio brut n'est envoyé."],
      ["Ta phrase secrète", "Un mot que toi seul·e connais déclenche l'alerte en silence."],
    ],
  },
  {
    key: "verifier",
    label: "Vérifier",
    Icon: ListChecksIcon,
    color: "#8b5cf6",
    lead: "Avant d'alerter qui que ce soit, Cercle Rouge te demande si tout va bien. Tu as 20 secondes pour répondre, discrètement.",
    items: [
      ["Escalade progressive", "Un son isolé ne déclenche jamais une alerte complète."],
      ["Pas de prédiction", "Des probabilités calibrées, jamais de promesse de détecter un danger."],
      ["Fausse alerte ?", "Un geste suffit pour annuler, et rien n'est envoyé."],
    ],
  },
  {
    key: "alerter",
    label: "Alerter",
    Icon: BellRingIcon,
    color: "#ff3346",
    lead: "Sans réponse, tes proches reçoivent une notification et un SMS avec ta position, valable 2 à 6 heures.",
    items: [
      ["3 proches alertés", "Les premiers de ton cercle de 5, sans qu'ils aient besoin de l'application."],
      ["Même sans internet", "File d'attente persistante et SMS de secours."],
      ["Les secours, c'est toi qui appelles", "Le 114 s'ouvre dans ton composeur. Jamais d'appel automatique."],
    ],
  },
]

/** Mosaïque de pixels qui respire (CSS pur, valeurs pseudo-aléatoires stables). */
function Mosaic({ color, seed }: { color: string; seed: number }) {
  const cells = Array.from({ length: 24 * 12 }, (_, i) => {
    const r = Math.abs(Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453) % 1
    const x = i % 24
    const bias = x / 24
    return { o: r * r * (0.15 + bias * 0.55), d: 3 + r * 5, delay: -r * 8 }
  })
  return (
    <div aria-hidden="true" className="absolute inset-0 grid grid-cols-24 grid-rows-12">
      {cells.map((c, i) => (
        <span
          key={i}
          className="pix"
          style={{ background: color, opacity: c.o, "--o": c.o, "--d": `${c.d}s`, "--delay": `${c.delay}s` } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

/** ÉCOUTER / VÉRIFIER / ALERTER : section épinglée, l'étape ouverte suit le défilement. */
export function Steps() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(2, Math.floor(v * 3))))

  const go = (i: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + scrollY
    const span = el.offsetHeight - innerHeight
    scrollTo({ top: top + span * ((i + 0.5) / 3) })
  }

  return (
    <section ref={ref} id="fonctionnement" className="relative h-[210vh]">
      <div className="sticky top-7 flex h-[calc(100svh-1.75rem)] flex-col justify-center gap-2 px-3 py-6 sm:px-6">
        <h2 className="mb-4 text-center text-[clamp(1.6rem,4vw,3rem)] leading-[0.95] tracking-[-0.04em] uppercase">
          Reste en sécurité
          <br />
          <span className="text-primary">avec Cercle Rouge</span>
        </h2>
        {steps.map((s, i) => {
          const open = i === active
          return (
            <div key={s.key} className={cn("overflow-hidden rounded-xl", open ? "bg-panel-2" : "bg-panel/60")}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`etape-${s.key}`}
                  onClick={() => go(i)}
                  className="flex w-full items-center gap-3 px-5 py-3.5 text-left text-xl tracking-[-0.02em] uppercase outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-2xl"
                >
                  <s.Icon className="size-5" aria-hidden="true" style={{ color: open ? s.color : undefined }} />
                  {s.label}
                  <span className="ml-auto font-mono text-[10px] text-dim">0{i + 1}/03</span>
                </button>
              </h3>
              <div
                id={`etape-${s.key}`}
                className="grid transition-[grid-template-rows] duration-500 ease-out-strong"
                style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative px-5 pt-4 pb-7 sm:px-10 sm:pt-6">
                    <Mosaic color={s.color} seed={i + 1} />
                    <div className="relative flex max-w-xl flex-col gap-6">
                      <p className="text-[clamp(1.15rem,2.2vw,1.75rem)] leading-[1.15] font-light tracking-[-0.03em] text-foreground">
                        {s.lead}
                      </p>
                      <ul className="grid gap-4 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
                        {s.items.map(([t, d]) => (
                          <li key={t} className="flex flex-col gap-1">
                            <span className="text-xs font-medium tracking-wide uppercase">{t}</span>
                            <span className="text-xs leading-snug text-muted-foreground">{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
