import {
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ShieldAlertIcon,
  SmartphoneIcon,
  XIcon,
} from "lucide-react"

import logo from "@/assets/logo.png"
import { Bento } from "@/components/site/bento"
import { DownloadButton } from "@/components/site/download-button"
import { Escalation } from "@/components/site/escalation"
import { Gallery } from "@/components/site/gallery"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Marquee } from "@/components/site/marquee"
import { Radar } from "@/components/site/radar"
import { Scramble } from "@/components/site/scramble"
import { Reveal } from "@/components/site/reveal"
import { SectionLabel, onSpot } from "@/components/site/section-label"
import { Boot } from "@/components/site/boot"
import { SosDemo } from "@/components/site/sos-demo"
import { Stats } from "@/components/site/stats"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { formatDate, formatSize, latest, releases, releasesUrl, repoUrl } from "@/lib/releases"

const latestApk = latest?.apks[0]




const promises = [
  "Le micro ne s'ouvre que si tu as activé la protection, avec un indicateur toujours visible.",
  "Aucun audio brut ne quitte ton téléphone en fonctionnement normal.",
  "Ta position n'est partagée que pendant un trajet protégé ou une alerte, via des liens qui expirent en 2 à 6 h.",
  "Les preuves sont chiffrées sur l'appareil et conservées 24 h par défaut, ou la durée que tu choisis.",
]

const never = [
  "Appeler les secours à ta place : les numéros d'urgence passent toujours par ton composeur.",
  "Servir à surveiller quelqu'un à son insu. Seul·e le ou la détenteur·rice du téléphone active la protection.",
  "Prétendre prédire ou garantir la détection d'une agression.",
  "Entraîner un modèle sur tes données sans ton accord explicite et séparé.",
]

const faq = [
  {
    q: "Sur quels téléphones fonctionne Cercle Rouge ?",
    a: "Sur Android 10 ou plus récent. Une version iPhone est prévue dans une deuxième phase.",
  },
  {
    q: "Comment installer l'APK ?",
    a: "Télécharge le fichier sur ton téléphone, ouvre-le, puis autorise l'installation depuis cette source quand Android le demande. Play Protect peut afficher un avertissement : c'est normal pour une version de test qui ne vient pas du Play Store.",
  },
  {
    q: "Mes proches doivent-ils installer l'application ?",
    a: "Non. Ils reçoivent un SMS avec un lien personnel qui ouvre une page de suivi dans leur navigateur. Le lien expire tout seul.",
  },
  {
    q: "L'application appelle-t-elle la police automatiquement ?",
    a: "Non. L'IA ne décide jamais seule d'appeler les secours. Cercle Rouge prévient tes proches et t'ouvre le composeur avec le numéro d'urgence.",
  },
  {
    q: "À partir de quel âge peut-on l'utiliser ?",
    a: "Dès 12 ans. Entre 12 et 15 ans, un adulte référent (parent ou adulte de confiance) confirme l'inscription dans l'application et devient un de tes proches.",
  },
  {
    q: "Est-ce que Cercle Rouge remplace les secours ?",
    a: "Non. C'est une aide pour que tes proches sachent vite quand quelque chose ne va pas. En cas de danger immédiat, appelle les secours.",
  },
]

function Privacy() {
  return (
    <section id="vie-privee" className="border-t py-24 sm:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionLabel
          index="05"
          label="vie privée"
          title="Ton téléphone n'est pas un mouchard"
          text="La sécurité ne doit pas coûter ta vie privée. Ces règles sont écrites dans la conception de l'application."
        />
        <Reveal className="grid gap-6 lg:grid-cols-2">
          <Card onPointerMove={onSpot} className="spotlight bg-card/60">
            <CardHeader>
              <span className="font-mono text-xs text-signal">assert(garanties)</span>
              <CardTitle className="text-lg">Ce que Cercle Rouge garantit</CardTitle>
              <CardDescription>Données minimales, chiffrement, et toujours ton consentement.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-4">
                {promises.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card onPointerMove={onSpot} className="spotlight bg-card/60">
            <CardHeader>
              <span className="font-mono text-xs text-primary">deny(interdits)</span>
              <CardTitle className="text-lg">Ce qu'il ne fera jamais</CardTitle>
              <CardDescription>Des interdits, pas des options.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-4">
                {never.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed">
                    <XIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="px-0" asChild>
                <a href="./confidentialite.html">
                  Lire la politique de confidentialité
                  <ArrowRightIcon data-icon="inline-end" />
                </a>
              </Button>
            </CardFooter>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

function Download() {
  const older = releases.slice(1)
  return (
    <section id="telecharger" className="border-t py-24 sm:py-32">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 sm:px-6">
        <SectionLabel
          index="06"
          label="installation"
          title="Installe Cercle Rouge"
          text="Téléchargement direct de l'APK depuis les versions publiées sur GitHub."
        />

        {latest && latestApk ? (
          <Card onPointerMove={onSpot} className="spotlight brackets overflow-hidden bg-card/60 pb-0">
            <CardHeader>
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-xl">Cercle Rouge {latest.tag}</CardTitle>
                <Badge>Dernière version</Badge>
                {latest.prerelease && <Badge variant="outline">Version de test</Badge>}
              </div>
              <CardDescription>
                Publiée le {formatDate(latest.publishedAt)} · APK · {formatSize(latestApk.size)} · Android 10+
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div aria-hidden="true" className="dark overflow-x-auto rounded-lg border border-white/10 bg-neutral-950 px-4 py-3 font-mono text-xs whitespace-nowrap text-muted-foreground">
                <span className="text-primary">$</span> curl -LO <span className="text-foreground">…/{latestApk.name}</span>
                <br />
                <span className="text-signal">✓</span> {formatSize(latestApk.size)} · android ≥ 10 · {latest.prerelease ? "build de test" : "stable"}
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <DownloadButton />
              <Button size="lg" variant="ghost" asChild>
                <a href={latest.url}>
                  Notes de version
                  <ExternalLinkIcon data-icon="inline-end" />
                </a>
              </Button>
              </div>
            </CardContent>
            <div className="mt-2 border-t bg-muted/50 px-6 py-5">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <SmartphoneIcon className="size-4" aria-hidden="true" />
                Installation en 3 étapes
              </h3>
              <ol className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
                {[
                  "Télécharge l'APK depuis ton téléphone Android.",
                  "Ouvre le fichier et autorise l'installation depuis cette source.",
                  "Lance Cercle Rouge et laisse-toi guider : proches, phrase secrète, durée de conservation.",
                ].map((s, i) => (
                  <li key={s} className="flex gap-2.5">
                    <span className="grid size-5 shrink-0 place-items-center rounded font-mono text-[11px] font-semibold text-primary ring-1 ring-primary/40 tabular-nums">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Aucune version publiée pour l'instant</CardTitle>
              <CardDescription>Les prochaines versions apparaîtront sur GitHub.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="outline" asChild>
                <a href={releasesUrl}>Voir les versions</a>
              </Button>
            </CardFooter>
          </Card>
        )}

        <Alert>
          <ShieldAlertIcon />
          <AlertTitle>Version de test</AlertTitle>
          <AlertDescription>
            <p>
              Cercle Rouge est en cours de développement et ne remplace pas les secours. En cas de danger immédiat,
              appelle le 114 (police) ou le numéro d'urgence de ton pays.
            </p>
          </AlertDescription>
        </Alert>

        {older.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold">Versions précédentes</h3>
            <Card className="gap-0 py-0">
              {older.map((r, i) => (
                <div key={r.tag}>
                  {i > 0 && <Separator />}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-6 py-4">
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="font-medium">{r.tag}</span>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(r.publishedAt)} · {formatSize(r.apks[0].size)}
                      </span>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href={r.apks[0].url} download aria-label={`Télécharger Cercle Rouge ${r.tag}`}>
                        <DownloadIcon data-icon="inline-start" />
                        APK
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </Card>
            <Button variant="link" className="self-start px-0" asChild>
              <a href={releasesUrl}>
                Toutes les versions sur GitHub
                <ExternalLinkIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="border-t py-24 sm:py-32">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 sm:px-6">
        <SectionLabel index="07" label="faq" title="Questions fréquentes" />
        <Reveal>
        <Card className="py-2">
          <CardContent>
            <Accordion type="single" collapsible>
              {faq.map(({ q, a }) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger className="text-base">{q}</AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
        </Reveal>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="brackets relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-3xl border bg-brand-soft/60 px-6 py-20 text-center text-foreground sm:px-12">
          <Radar className="absolute top-1/2 left-1/2 -z-10 size-[640px] -translate-x-1/2 -translate-y-1/2 opacity-60" />
          <img src={logo} alt="" className="size-14 object-contain" />
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            <Scramble text="Garde ton cercle près de toi." />
          </h2>
          <p className="max-w-lg text-pretty text-muted-foreground">
            Installe Cercle Rouge, choisis tes proches, et active la protection quand tu en as besoin.
          </p>
          <DownloadButton className="pressable" />
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t font-mono text-xs">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2">
          <img src={logo} alt="" className="size-5 object-contain" />
          <span className="font-medium text-foreground">Cercle Rouge</span>
          <span>· Sécurité personnelle, pensée pour Haïti</span>
        </div>
        <nav aria-label="Liens du pied de page" className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="hover:text-foreground" href="./confidentialite.html">Confidentialité</a>
          <a className="hover:text-foreground" href={releasesUrl}>Versions</a>
          <a className="hover:text-foreground" href={repoUrl}>Code source</a>
        </nav>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="crt">
      <Boot />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shadow"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <Marquee />
        <Escalation />
        <SosDemo />
        <Bento />
        <Gallery />
        <Stats />
        <Privacy />
        <Download />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
