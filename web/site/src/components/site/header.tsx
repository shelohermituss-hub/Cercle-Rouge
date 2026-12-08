import { useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { DownloadIcon } from "lucide-react"

import logo from "@/assets/logo.png"
import { Button } from "@/components/ui/button"
import { repoUrl } from "@/lib/releases"
import { cn } from "@/lib/utils"

const nav = [
  { href: "#demo", label: "Fonctionnement" },
  { href: "#fonctions", label: "Fonctions" },
  { href: "#ecrans", label: "Écrans" },
  { href: "#vie-privee", label: "Vie privée" },
  { href: "#faq", label: "FAQ" },
]

// En-tête sombre et transparent sur le héros, puis verre clair (thème du système) une fois défilé.
export function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [overHero, setOverHero] = useState(true)
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 12)
    setOverHero(y < window.innerHeight * 0.85)
  })

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className={cn("fixed inset-x-0 top-0 z-40 px-3 pt-3", overHero && "dark")}
    >
      <div
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center gap-6 rounded-2xl border px-4 text-foreground transition-[background-color,border-color,box-shadow] duration-300",
          scrolled ? "border-border bg-background/75 shadow-lg backdrop-blur-xl" : "border-transparent bg-transparent"
        )}
      >
        <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
          <img src={logo} alt="" className="size-7 object-contain" />
          Cercle Rouge
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Button key={item.href} variant="ghost" size="sm" asChild>
              <a href={item.href}>{item.label}</a>
            </Button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
            <a href={repoUrl}>GitHub</a>
          </Button>
          <Button size="sm" className="pressable" asChild>
            <a href="#telecharger">
              <DownloadIcon data-icon="inline-start" />
              Télécharger
            </a>
          </Button>
        </div>
      </div>
    </motion.header>
  )
}
