import { useRef } from "react"
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { DownloadButton } from "@/components/site/download-button"
import { Phone } from "@/components/site/phone"
import { Radar } from "@/components/site/radar"
import { Scramble } from "@/components/site/scramble"
import { Terminal, type Line } from "@/components/site/terminal"
import { Button } from "@/components/ui/button"
import { latest } from "@/lib/releases"
import { screen } from "@/lib/screens"

const ease = [0.23, 1, 0.32, 1] as const

// Journal simulé, au format du vrai journal de l'app (écran « Journal »).
export const veilleurLog: Line[] = [
  { t: "21:04:02", text: "protection activée · état ARMED_FULL", tone: "ok" },
  { t: "21:04:03", text: "modèle yamnet-1 chargé · 100 % local" },
  { t: "21:12:40", text: "son reconnu · voix au loin p=0.62" },
  { t: "21:17:06", text: "son reconnu · cri p=0.91", tone: "warn" },
  { t: "21:17:06", text: "état → ALERT_PENDING · « Tout va bien ? »", tone: "warn" },
  { t: "21:17:26", text: "aucune réponse en 20 s", tone: "alert" },
  { t: "21:17:26", text: "état → ALERT_SENT · Jean, Nadège, Paul", tone: "alert" },
  { t: "21:17:27", text: "Jean · notification reçue ✓", tone: "ok" },
  { t: "21:17:29", text: "preuves chiffrées · keystore + tink ✓", tone: "ok" },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 })
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
        if (reduce || e.pointerType !== "mouse") return
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      {/* Grille faible + grille vive révélée autour du curseur */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(0_0_0/5%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0_0_0/5%)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(0.6_0.22_27/30%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.6_0.22_27/30%)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(220px_circle_at_var(--mx,-999px)_var(--my,-999px),black,transparent)]" />
      <div className="absolute top-[-20%] right-[-15%] -z-10 size-[56rem] rounded-full bg-primary/10 blur-[150px]" />

      <motion.div style={{ opacity: fade }} className="mx-auto grid max-w-6xl items-center gap-16 px-4 pt-32 pb-24 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-40 lg:pb-32">
        <div className="flex flex-col items-start gap-7">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider uppercase"
          >
            <span className="flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 text-signal">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-signal opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-signal" />
              </span>
              veilleur actif
            </span>
            {latest && (
              <a href="#telecharger" className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
                build {latest.tag} <ArrowRightIcon className="size-3.5" />
              </a>
            )}
          </motion.div>

          <h1 className="text-5xl font-semibold tracking-tighter text-balance sm:text-6xl lg:text-7xl">
            <Scramble text="Si tu es en danger," trigger="mount" delay={150} duration={700} />
            <br />
            <Scramble text="tes proches le savent." trigger="mount" delay={500} duration={900} className="text-primary [text-shadow:0_0_28px_oklch(0.6_0.22_27/25%)]" />
          </h1>

          <motion.p
            className="max-w-xl text-lg text-pretty text-muted-foreground"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease }}
          >
            Cercle Rouge veille sur toi pendant un trajet, une sortie ou une urgence. Son IA repère les signaux de détresse
            directement sur ton téléphone, te demande d'abord si tout va bien, puis prévient les personnes que tu as
            choisies.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease }}
          >
            <DownloadButton className="pressable shadow-[0_10px_40px_-10px] shadow-primary/70" />
            <Button size="lg" variant="outline" className="pressable font-mono text-sm" asChild>
              <a href="#demo">./voir-la-demo</a>
            </Button>
          </motion.div>
          <motion.ul
            className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.15 }}
          >
            {["android ≥ 10", "écoute opt-in", "audio sortant : 0 octet", "fr · ht · en"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckIcon className="size-3.5 text-signal" aria-hidden="true" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div style={{ y: phoneY }} className="relative mx-auto [perspective:1200px]">
          <Radar className="absolute top-1/2 left-1/2 -z-10 size-[620px] max-w-[100vw] -translate-x-1/2 -translate-y-1/2" />
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          >
            <Phone src={screen("VerreAccueilActif")} alt="Écran d'accueil de Cercle Rouge, protection active" />
          </motion.div>
          <motion.div
            className="absolute -bottom-14 -left-28 z-10 hidden w-[20rem] lg:block"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.2, ease }}
          >
            <Terminal title="~/cercle-rouge/veilleur.log" lines={veilleurLog} />
          </motion.div>
        </motion.div>
        <Terminal title="~/cercle-rouge/veilleur.log" lines={veilleurLog} className="lg:hidden" />
      </motion.div>
    </section>
  )
}
