import { EyeOffIcon, FileLockIcon, HandIcon, LinkIcon, MessageSquareIcon, MicOffIcon, PhoneIcon, WifiOffIcon } from "lucide-react"

const items = [
  { icon: MicOffIcon, text: "Aucun audio envoyé" },
  { icon: HandIcon, text: "Écoute uniquement si tu l'actives" },
  { icon: FileLockIcon, text: "Preuves chiffrées sur l'appareil" },
  { icon: LinkIcon, text: "Liens de suivi qui expirent" },
  { icon: WifiOffIcon, text: "SMS de secours hors ligne" },
  { icon: PhoneIcon, text: "Les secours via ton composeur" },
  { icon: EyeOffIcon, text: "Jamais de surveillance d'un tiers" },
  { icon: MessageSquareIcon, text: "Français · Kreyòl · English" },
]

// Bandeau défilant continu (linéaire) ; figé si « réduire les animations ».
export function Marquee() {
  return (
    <div className="dark border-y border-border bg-background py-5 text-foreground">
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max shrink-0 gap-10 pr-10 motion-safe:animate-marquee">
          {[...items, ...items].map(({ icon: Icon, text }, i) => (
            <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-2.5 text-sm whitespace-nowrap text-muted-foreground">
              <Icon className="size-4 text-primary" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
