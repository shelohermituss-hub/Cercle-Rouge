import { useRef } from "react"
import { motion } from "motion/react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { Phone } from "@/components/site/phone"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { screen } from "@/lib/screens"

const shots = [
  { name: "VerreTrajet", title: "Trajet protégé", text: "Suivi par tes proches : écart, marge, batterie." },
  { name: "VerreProches", title: "Tes proches", text: "Jusqu'à 5 personnes de confiance." },
  { name: "VerreVeilleur", title: "Le veilleur IA", text: "Ce qu'il entend, ce qu'il pense, en clair." },
  { name: "VerreParler", title: "Parler au veilleur", text: "Il conseille, sans jamais prétendre prédire." },
  { name: "VerreJournal", title: "Journal", text: "Tout ce que le veilleur a vu. Rien n'est envoyé." },
  { name: "VerreHistorique", title: "Historique", text: "Tes trajets et alertes des 30 derniers jours." },
  { name: "VerreReglages", title: "Réglages", text: "Phrase secrète, délais, proches, coffre de preuves." },
  { name: "VerreOnb1", title: "Bienvenue", text: "Un seul bouton, au centre, pour activer." },
]

export function Gallery() {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 320, behavior: "smooth" })

  return (
    <section id="ecrans" className="overflow-hidden border-t bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-xl flex-col items-start gap-3">
            <Badge variant="outline">L'application</Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Claire, calme, faite pour les moments difficiles.</h2>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="pressable" onClick={() => scroll(-1)} aria-label="Écrans précédents">
              <ArrowLeftIcon />
            </Button>
            <Button variant="outline" size="icon" className="pressable" onClick={() => scroll(1)} aria-label="Écrans suivants">
              <ArrowRightIcon />
            </Button>
          </div>
        </div>
      </div>
      <div
        ref={track}
        className="mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto px-[max(1rem,calc((100vw_-_72rem)/2_+_1.5rem))] scroll-px-[max(1rem,calc((100vw_-_72rem)/2_+_1.5rem))] pb-6 [scrollbar-width:none]"
        tabIndex={0}
        aria-label="Captures d'écran de l'application"
      >
        {shots.map((s, i) => (
          <motion.figure
            key={s.name}
            className="flex shrink-0 snap-start flex-col gap-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: Math.min(i, 4) * 0.06, ease: [0.23, 1, 0.32, 1] }}
          >
            <Phone src={screen(s.name)} alt={`Écran ${s.title}`} className="w-[240px] transition-transform duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-2" />
            <figcaption className="flex w-[240px] flex-col gap-0.5 px-1">
              <span className="font-semibold">{s.title}</span>
              <span className="text-sm text-muted-foreground">{s.text}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
