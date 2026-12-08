import { motion } from "motion/react"
import { FileLockIcon, LanguagesIcon, MessageSquareTextIcon, MicIcon, RouteIcon, UsersIcon, WifiOffIcon } from "lucide-react"

import { staggerChild, staggerParent } from "@/components/site/reveal"
import { Badge } from "@/components/ui/badge"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Petites illustrations animées (décoratives, figées si « réduire les animations »).
function Wave() {
  return (
    <div aria-hidden="true" className="flex h-20 items-center gap-1">
      {Array.from({ length: 28 }, (_, i) => (
        <span
          key={i}
          className="h-full w-1.5 origin-center rounded-full bg-primary/80 motion-safe:animate-wave"
          style={{ animationDelay: `${(i * 97) % 1100}ms`, opacity: 0.35 + ((i * 37) % 65) / 100 }}
        />
      ))}
    </div>
  )
}

function Route() {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 90" className="h-20 w-full">
      <path d="M10 70 C 60 70, 70 20, 120 30 S 190 70, 230 20" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="6" strokeLinecap="round" />
      <path d="M10 70 C 60 70, 70 20, 120 30 S 190 70, 230 20" fill="none" className="stroke-primary motion-safe:animate-dash" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 10" />
      <circle cx="10" cy="70" r="6" className="fill-foreground" />
      <circle cx="230" cy="20" r="7" className="fill-primary" />
      <circle cx="230" cy="20" r="14" className="fill-primary/25 motion-safe:animate-ping" style={{ transformOrigin: "230px 20px" }} />
    </svg>
  )
}

function Circle() {
  const people = ["JM", "NB", "RL", "SA", "KD"]
  return (
    <div aria-hidden="true" className="relative mx-auto size-36">
      <span className="absolute inset-0 rounded-full border border-dashed border-primary/40 motion-safe:animate-[spin_24s_linear_infinite]" />
      <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">Toi</span>
      {people.map((p, i) => {
        const a = (i / people.length) * Math.PI * 2 - Math.PI / 2
        return (
          <span
            key={p}
            className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border bg-card text-[11px] font-semibold shadow-sm"
            style={{ left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%` }}
          >
            {p}
          </span>
        )
      })}
    </div>
  )
}

const cells = [
  { icon: MicIcon, title: "Écoute locale", text: "L'IA reconnaît cris, chocs, vitre brisée et alarmes directement sur le téléphone. Aucun audio n'est envoyé.", art: Wave, span: "lg:col-span-2" },
  { icon: UsersIcon, title: "Ton cercle", text: "Jusqu'à 5 proches. Ils suivent l'alerte depuis un simple lien, sans installer d'app.", art: Circle, span: "lg:row-span-2" },
  { icon: RouteIcon, title: "Trajet protégé", text: "Retard, détour ou arrêt anormal : Cercle Rouge vérifie avec toi.", art: Route, span: "" },
  { icon: MessageSquareTextIcon, title: "Phrase secrète", text: "Une phrase que toi seul·e connais déclenche l'alerte sans toucher l'écran.", span: "" },
  { icon: FileLockIcon, title: "Preuves chiffrées", text: "Chiffrées avant d'être écrites, effacées après la durée que tu choisis.", span: "" },
  { icon: WifiOffIcon, title: "Même sans internet", text: "Les alertes attendent le réseau et partent aussi par SMS de secours.", span: "" },
  { icon: LanguagesIcon, title: "Trois langues", text: "Français, créole haïtien et anglais. Pensé d'abord pour Haïti.", span: "" },
]

export function Bento() {
  return (
    <section id="fonctions" className="border-t py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 sm:px-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <Badge variant="outline">Fonctions</Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Tout ce qu'il faut, rien qui t'espionne</h2>
          <p className="text-lg text-pretty text-muted-foreground">Pour les trajets de nuit, les rendez-vous, les sorties, et les moments où tu ne peux pas toucher ton téléphone.</p>
        </div>
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {cells.map(({ icon: Icon, title, text, art: Art, span }) => (
            <motion.div key={title} variants={staggerChild} className={cn(span)}>
              <Card className="group h-full overflow-hidden transition-[box-shadow,translate] duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-lg">
                <CardHeader className="gap-3">
                  <span className="grid size-10 place-items-center rounded-lg bg-brand-soft text-primary transition-transform duration-300 ease-out group-hover:scale-110">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <CardTitle className="text-lg">{title}</CardTitle>
                  <CardDescription className="leading-relaxed">{text}</CardDescription>
                </CardHeader>
                {Art && (
                  <div className="mt-auto px-6">
                    <Art />
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
