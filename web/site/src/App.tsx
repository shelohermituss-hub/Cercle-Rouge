import {
  ArrowRightIcon,
  BellRingIcon,
  CheckIcon,
  DownloadIcon,
  EarIcon,
  ExternalLinkIcon,
  FileLockIcon,
  HandIcon,
  LanguagesIcon,
  MessageSquareTextIcon,
  MicIcon,
  RouteIcon,
  ShieldAlertIcon,
  SmartphoneIcon,
  UsersIcon,
  VibrateIcon,
  WifiOffIcon,
  XIcon,
} from "lucide-react"

import logo from "@/assets/logo.png"
import { PhoneMockup } from "@/components/site/phone-mockup"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { formatDate, formatSize, latest, releases, releasesUrl, repoUrl } from "@/lib/releases"

const latestApk = latest?.apks[0]

const nav = [
  { href: "#fonctionnement", label: "Fonctionnement" },
  { href: "#fonctions", label: "Fonctions" },
  { href: "#vie-privee", label: "Vie privée" },
  { href: "#faq", label: "FAQ" },
]

const steps = [
  { icon: HandIcon, title: "Tu actives", text: "La protection ne démarre que sur ton geste. Une notification reste visible tant qu'elle est active." },
  { icon: EarIcon, title: "Un signal est détecté", text: "Cri, choc, vitre brisée, phrase secrète, écart de trajet : l'analyse se fait sur ton téléphone." },
  { icon: VibrateIcon, title: "On te demande d'abord", text: "Vibration et question « Es-tu en sécurité ? ». Une fausse alerte s'annule en un geste." },
  { icon: BellRingIcon, title: "Tes proches sont prévenus", text: "Sans réponse, tes proches reçoivent un SMS et un lien de suivi temporaire avec ta position." },
]

const features = [
  { icon: MicIcon, title: "Écoute locale", text: "L'IA reconnaît les sons de détresse directement sur le téléphone. Aucun audio n'est envoyé." },
  { icon: MessageSquareTextIcon, title: "Phrase secrète", text: "Une phrase que toi seul·e connais déclenche l'alerte sans toucher l'écran." },
  { icon: ShieldAlertIcon, title: "SOS en un geste", text: "Un appui long de 1,5 s sur le bouton SOS, même quand tout le reste est coupé." },
  { icon: RouteIcon, title: "Trajet protégé", text: "Retard, détour ou arrêt anormal sur ton itinéraire : Cercle Rouge vérifie avec toi." },
  { icon: UsersIcon, title: "Ton cercle de proches", text: "Jusqu'à 5 personnes de confiance. Elles suivent l'alerte depuis un simple lien, sans installer d'app." },
  { icon: FileLockIcon, title: "Preuves chiffrées", text: "Les enregistrements sont chiffrés avant d'être écrits, puis effacés après la durée que tu choisis." },
  { icon: WifiOffIcon, title: "Même sans internet", text: "Les alertes attendent le réseau et partent aussi par SMS de secours." },
  { icon: LanguagesIcon, title: "Trois langues", text: "Français, créole haïtien et anglais. Pensé d'abord pour Haïti." },
]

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

function DownloadButton({ size = "lg" }: { size?: "lg" | "default" }) {
  if (!latestApk) {
    return (
      <Button size={size} asChild>
        <a href={releasesUrl}>
          <DownloadIcon data-icon="inline-start" />
          Voir les versions
        </a>
      </Button>
    )
  }
  return (
    <Button size={size} asChild>
      <a href={latestApk.url} download>
        <DownloadIcon data-icon="inline-start" />
        Télécharger pour Android
      </a>
    </Button>
  )
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
      <Badge variant="outline">{eyebrow}</Badge>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {text && <p className="text-lg text-pretty text-muted-foreground">{text}</p>}
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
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
          <Button size="sm" asChild>
            <a href="#telecharger">
              <DownloadIcon data-icon="inline-start" />
              Télécharger
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-brand-soft to-transparent" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24 lg:pb-28">
        <div className="flex flex-col items-start gap-6">
          {latest && (
            <Badge variant="secondary" asChild>
              <a href="#telecharger">
                <span className="size-1.5 rounded-full bg-primary" />
                Version de test {latest.tag} disponible
                <ArrowRightIcon />
              </a>
            </Badge>
          )}
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Si tu es en danger, <span className="text-primary">tes proches le savent.</span>
          </h1>
          <p className="max-w-xl text-lg text-pretty text-muted-foreground">
            Cercle Rouge veille sur toi pendant un trajet, une sortie ou une urgence. L'application repère les signaux de
            détresse directement sur ton téléphone, te demande d'abord si tout va bien, puis prévient les personnes de
            confiance que tu as choisies.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <DownloadButton />
            <Button size="lg" variant="outline" asChild>
              <a href="#fonctionnement">Comment ça marche</a>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {["Android 10 et plus", "Écoute seulement si tu l'actives", "Français · Kreyòl · English"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckIcon className="size-4 text-primary" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <PhoneMockup />
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section id="fonctionnement" className="border-t bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Fonctionnement"
          title="Une alerte progressive, jamais précipitée"
          text="Chaque étape te laisse la main. Personne n'est dérangé pour rien, et une vraie alerte n'est jamais bloquée."
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="grid size-10 place-items-center rounded-lg bg-brand-soft text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground tabular-nums">Étape {i + 1}</span>
                  </div>
                  <CardTitle className="pt-3 text-lg">{title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{text}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>
        <p className="text-center text-sm text-muted-foreground">
          Le SOS manuel et la phrase secrète sautent la vérification : ils alertent tes proches immédiatement.
        </p>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="fonctions" className="py-20 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Fonctions"
          title="Tout ce qu'il faut, rien qui t'espionne"
          text="Conçu pour les trajets de nuit, les rendez-vous, les sorties et les moments où tu ne peux pas toucher ton téléphone."
        />
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col gap-3">
              <div className="grid size-10 place-items-center rounded-lg border bg-card shadow-xs">
                <Icon className="size-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Privacy() {
  return (
    <section id="vie-privee" className="border-t bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Vie privée"
          title="Ton téléphone n'est pas un mouchard"
          text="La sécurité ne doit pas coûter ta vie privée. Ces règles sont écrites dans la conception de l'application."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ce que Cercle Rouge garantit</CardTitle>
              <CardDescription>Données minimales, chiffrement, et toujours ton consentement.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-4">
                {promises.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ce qu'il ne fera jamais</CardTitle>
              <CardDescription>Des interdits, pas des options.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-4">
                {never.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed">
                    <XIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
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
        </div>
      </div>
    </section>
  )
}

function Download() {
  const older = releases.slice(1)
  return (
    <section id="telecharger" className="py-20 sm:py-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Télécharger"
          title="Installe Cercle Rouge"
          text="Téléchargement direct de l'APK depuis les versions publiées sur GitHub."
        />

        {latest && latestApk ? (
          <Card className="overflow-hidden pb-0">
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
            <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <DownloadButton />
              <Button size="lg" variant="ghost" asChild>
                <a href={latest.url}>
                  Notes de version
                  <ExternalLinkIcon data-icon="inline-end" />
                </a>
              </Button>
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
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-foreground text-[11px] font-semibold text-background tabular-nums">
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
    <section id="faq" className="border-t bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions fréquentes" />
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
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-neutral-950 px-6 py-14 text-center text-white sm:px-12">
          <img src={logo} alt="" className="size-14 object-contain" />
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Garde ton cercle près de toi.
          </h2>
          <p className="max-w-lg text-pretty text-neutral-300">
            Installe Cercle Rouge, choisis tes proches, et active la protection quand tu en as besoin.
          </p>
          <DownloadButton />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t">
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
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shadow"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <HowItWorks />
        <Features />
        <Privacy />
        <Download />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
