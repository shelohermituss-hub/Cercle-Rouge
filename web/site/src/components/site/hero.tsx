import { useRef } from "react"
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { ArrowRightIcon, BellRingIcon, CheckIcon, HeadphonesIcon, MapPinIcon } from "lucide-react"

import logo from "@/assets/logo.png"
import { DownloadButton } from "@/components/site/download-button"
import { Phone } from "@/components/site/phone"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { latest } from "@/lib/releases"
import { screen } from "@/lib/screens"

const ease = [0.23, 1, 0.32, 1] as const
const words = ["Si", "tu", "es", "en", "danger,"]
const accent = ["tes", "proches", "le", "savent."]

function Word({ w, i, className }: { w: string; i: number; className?: string }) {
  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      initial={{ opacity: 0, y: "0.35em", filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease }}
    >
      {w}&nbsp;
    </motion.span>
  )
}

// Notification flottante autour du téléphone (décorative).
function Toast({ icon: Icon, title, text, className, delay }: { icon: typeof BellRingIcon; title: string; text: string; className: string; delay: number }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute z-10 flex w-56 items-center gap-3 rounded-2xl border border-white/10 bg-neutral-900/80 p-3 text-left shadow-2xl backdrop-blur-md ${className}`}
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", duration: 0.7, bounce: 0.25, delay }}
    >
      <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-white">{title}</p>
        <p className="truncate text-xs text-neutral-400">{text}</p>
      </div>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  // Inclinaison du téléphone qui suit la souris, amortie par un ressort (décoratif).
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 })
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })
  // Parallaxe à la sortie du héros.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const glow = useTransform(scrollYProgress, [0, 1], [1, 0.3])

  return (
    <section
      ref={ref}
      className="dark relative isolate overflow-hidden bg-background text-foreground"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      {/* Grille et halo rouge */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(1_0_0/4%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/4%)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_70%)]" />
      <motion.div style={{ opacity: glow }} className="absolute top-[-10%] right-[-10%] -z-10 size-[60rem] rounded-full bg-primary/25 blur-[140px]" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 pt-32 pb-24 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:pt-40 lg:pb-32">
        <div className="flex flex-col items-start gap-7">
          {latest && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
              <Badge variant="outline" className="rounded-full px-3 py-1" asChild>
                <a href="#telecharger">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                  </span>
                  Version de test {latest.tag} disponible
                  <ArrowRightIcon />
                </a>
              </Badge>
            </motion.div>
          )}
          <h1 className="text-5xl font-semibold tracking-tighter text-balance sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <Word key={w} w={w} i={i} />
            ))}
            {accent.map((w, i) => (
              <Word
                key={w}
                w={w}
                i={words.length + i}
                className="bg-gradient-to-r from-primary via-[oklch(0.7_0.19_35)] to-primary bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-shine"
              />
            ))}
          </h1>
          <motion.p
            className="max-w-xl text-lg text-pretty text-muted-foreground"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease }}
          >
            Cercle Rouge veille sur toi pendant un trajet, une sortie ou une urgence. L'IA repère les signaux de détresse
            directement sur ton téléphone, te demande d'abord si tout va bien, puis prévient les personnes que tu as
            choisies.
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease }}
          >
            <DownloadButton className="pressable shadow-[0_0_40px_-8px] shadow-primary/70" />
            <Button size="lg" variant="outline" className="pressable" asChild>
              <a href="#demo">Voir comment ça marche</a>
            </Button>
          </motion.div>
          <motion.ul
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            {["Android 10 et plus", "Écoute seulement si tu l'actives", "Français · Kreyòl · English"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckIcon className="size-4 text-primary" aria-hidden="true" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div style={{ y: phoneY }} className="relative mx-auto [perspective:1200px]">
          {/* Anneaux qui rayonnent : le « cercle » de la marque */}
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-[560px] -translate-x-1/2 -translate-y-1/2">
            {[0, 1.2, 2.4].map((d) => (
              <span
                key={d}
                className="absolute inset-0 rounded-full border border-primary/40 motion-safe:animate-ring"
                style={{ animationDelay: `${d}s` }}
              />
            ))}
            <img src={logo} alt="" className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 opacity-0" />
          </div>
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            <Phone src={screen("VerreAccueilActif")} alt="Écran d'accueil de Cercle Rouge, protection active" className="motion-safe:animate-float" />
          </motion.div>
          <Toast icon={HeadphonesIcon} title="Écoute locale" text="Calme · rien n'est envoyé" className="top-16 -left-40 hidden md:flex" delay={1.1} />
          <Toast icon={MapPinIcon} title="Trajet protégé" text="Arrivée prévue 21 h 40" className="top-1/2 -right-36 hidden md:flex" delay={1.35} />
          <Toast icon={BellRingIcon} title="Jean a reçu ton alerte" text="Il ouvre ta position" className="bottom-20 -left-32 hidden md:flex" delay={1.6} />
        </motion.div>
      </div>
    </section>
  )
}
