import { useRef, useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { BellRingIcon, EarIcon, HandIcon, VibrateIcon } from "lucide-react"

import { Phone } from "@/components/site/phone"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { screen } from "@/lib/screens"

const steps = [
  {
    icon: HandIcon,
    title: "Tu actives la protection",
    text: "Un geste sur le bouton central. Une notification reste visible tant que l'écoute est active : aucun mode caché.",
    shot: "VerreAccueilActif",
    alt: "Accueil, protection active",
  },
  {
    icon: EarIcon,
    title: "L'IA écoute, sur ton téléphone",
    text: "Cri, choc, vitre brisée, phrase secrète : les sons sont analysés localement. Aucun audio n'est envoyé.",
    shot: "VerreEcoute",
    alt: "Écran de l'écoute IA",
  },
  {
    icon: VibrateIcon,
    title: "On te demande d'abord",
    text: "Vibration et question « Es-tu en sécurité ? ». Une fausse alerte s'annule en un geste, avec ton code.",
    shot: "VerreVerification",
    alt: "Écran de vérification",
  },
  {
    icon: BellRingIcon,
    title: "Tes proches sont prévenus",
    text: "Sans réponse, jusqu'à 3 proches reçoivent un SMS et un lien de suivi qui expire. Les secours passent toujours par ton composeur.",
    shot: "VerreAlerte",
    alt: "Écran d'alerte en cours",
  },
]

// Récit au défilement : le téléphone reste fixe, l'écran suit l'étape lue.
export function Escalation() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] })
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)))))

  return (
    <section id="demo" className="relative border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-16 flex max-w-2xl flex-col items-center gap-3 text-center">
          <Badge variant="outline">Fonctionnement</Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Une alerte progressive, jamais précipitée</h2>
          <p className="text-lg text-pretty text-muted-foreground">Fais défiler : voici les vrais écrans de l'app, étape par étape.</p>
        </div>

        <div ref={ref} className="grid gap-12 lg:grid-cols-2">
          <div className="sticky top-24 hidden h-[calc(100vh-8rem)] items-center justify-center lg:flex">
            <div className="relative">
              <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-primary/15 blur-3xl" />
              <Phone src={screen(steps[active].shot)} alt={steps[active].alt} className="w-[300px]" />
              <div className="absolute top-1/2 -left-14 flex -translate-y-1/2 flex-col gap-2" aria-hidden="true">
                {steps.map((s, i) => (
                  <span key={s.title} className="relative h-10 w-1 overflow-hidden rounded-full bg-border">
                    <motion.span
                      className="absolute inset-0 origin-top rounded-full bg-primary"
                      animate={{ scaleY: i <= active ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <ol className="flex flex-col gap-6 lg:gap-0">
            {steps.map(({ icon: Icon, title, text, shot, alt }, i) => (
              <li key={title} className="flex flex-col gap-6 lg:min-h-[75vh] lg:justify-center">
                <motion.div
                  className={cn(
                    "flex flex-col gap-4 rounded-2xl border p-6 transition-colors duration-300 sm:p-8",
                    i === active ? "bg-card shadow-lg" : "bg-transparent lg:opacity-50"
                  )}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-muted-foreground tabular-nums">Étape {i + 1} / 4</span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{text}</p>
                </motion.div>
                <Phone src={screen(shot)} alt={alt} className="mx-auto w-[240px] lg:hidden" />
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Le SOS manuel et la phrase secrète sautent la vérification : ils alertent tes proches immédiatement.
        </p>
      </div>
    </section>
  )
}
