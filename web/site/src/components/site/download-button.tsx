import { DownloadIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { latest, releasesUrl } from "@/lib/releases"

export function DownloadButton({ className, size = "lg" }: { className?: string; size?: "lg" | "default" }) {
  const apk = latest?.apks[0]
  return (
    <Button size={size} className={className} asChild>
      <a href={apk?.url ?? releasesUrl}>
        <DownloadIcon data-icon="inline-start" />
        {apk ? "Télécharger pour Android" : "Voir les versions"}
      </a>
    </Button>
  )
}
