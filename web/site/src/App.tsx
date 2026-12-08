import { ArrowUpRightIcon, CheckIcon, MinusIcon, PlusIcon, XIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import logo from "@/assets/logo.png"
import { Boot } from "@/components/site/boot"
import { ConsoleLog, PillNav, PlusButton, TabStrip, apkUrl } from "@/components/site/chrome"
import { Dither } from "@/components/site/dither"
import { Impact } from "@/components/site/impact"
import { Solution } from "@/components/site/solution"
import { Statement } from "@/components/site/statements"
import { Steps } from "@/components/site/steps"
import { formatDate, formatSize, latest, releases, releasesUrl, repoUrl } from "@/lib/releases"

const ease = [0.23, 1, 0.32, 1] as const
const latestApk = latest?.apks[0]

function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.8, delay, ease },
        }
  return (
    <section id="accueil" className="relative flex min-h-svh flex-col overflow-hidden pt-7">
      <Dither className="absolute inset-0 size-full" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
      <div className="relative grid gap-8 px-5 pt-8 sm:px-8 md:grid-cols-[1.4fr_1fr] md:pt-10">
        <motion.h1
          {...fade(0.1)}
          className="text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[0.98] font-light tracking-[-0.045em] text-primary"
        >
          Si tu es en danger,
          <br />
          tes proches le savent.
        </motion.h1>
        <motion.div {...fade(0.3)} className="flex max-w-sm flex-col items-start gap-5 md:justify-self-end">
          <p className="text-sm leading-snug text-foreground/90">
            Cercle Rouge est une application Android de sécurité personnelle. Pendant un trajet, une sortie ou une
            urgence, elle écoute localement les signaux de détresse, te demande si tout va bien, puis alerte ton
            cercle de proches avec ta position.
          </p>
          <PlusButton href={apkUrl}>{latestApk ? "Télécharger l'APK" : "Voir les versions"}</PlusButton>
        </motion.div>
      </div>
      <motion.ul
        {...fade(0.5)}
        className="relative mt-auto flex flex-wrap gap-x-6 gap-y-1 px-5 pb-24 font-mono text-[10px] text-mint/80 sm:px-8"
      >
        <li>// android 10+</li>
        <li>// écoute 100 % locale</li>
        <li>// fr · kreyòl · en</li>
        <li>// gratuit, sans pub</li>
      </motion.ul>
    </section>
  )
}

function Intro() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-25%" }}
        transition={{ duration: 0.8, ease }}
        className="max-w-3xl text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.02] font-light tracking-[-0.045em] text-primary"
      >
        Cercle Rouge veille sur toi quand tu rentres seul·e, la nuit comme le jour.
      </motion.p>
      <p className="max-w-sm text-sm leading-snug text-muted-foreground">
        Le téléphone fait le guet. Tes proches sont prévenus au bon moment. Et toi, tu gardes la main sur tout ce qui
        est partagé.
      </p>
    </section>
  )
}

const features = [
  ["Trajet protégé", "Indique ta destination : si tu n'arrives pas à l'heure, tes proches sont prévenus."],
  ["Phrase secrète", "Un mot choisi par toi déclenche l'alerte sans toucher l'écran."],
  ["Preuves chiffrées", "Son et position chiffrés sur l'appareil (Keystore + Tink), effacés après 24 h par défaut."],
  ["Même sans internet", "Les alertes attendent dans une file persistante et partent aussi par SMS."],
  ["Ton cercle", "Jusqu'à 5 proches. Ils suivent l'alerte depuis un lien, sans installer l'application."],
  ["Trois langues", "Français, kreyòl ayisyen et anglais. Pensée d'abord pour Haïti."],
] as const

function Features() {
  return (
    <section className="flex flex-col items-center gap-14 px-4 py-28 sm:px-8">
      <div className="flex flex-col items-center gap-5 text-center">
        <span className="font-mono text-[10px] tracking-widest text-foreground/70 uppercase">L'application</span>
        <h2 className="max-w-2xl text-[clamp(1.8rem,4.4vw,3.2rem)] leading-[0.98] tracking-[-0.04em] text-primary uppercase">
          Tout ce qu'il faut pour sortir l'esprit tranquille
        </h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Des fonctions pensées pour les vraies situations : la rue, le tap-tap, la sortie qui se termine tard.
        </p>
      </div>
      <ul className="grid w-full max-w-5xl gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {features.map(([t, d], i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease }}
            className="group relative flex min-h-56 flex-col justify-end gap-2 rounded-xl bg-panel p-5 transition-colors duration-300 hover:bg-accent"
          >
            <span
              aria-hidden="true"
              className="absolute top-4 right-4 grid size-8 place-items-center rounded-md border border-foreground/25 text-foreground/70 transition-transform duration-300 ease-out-strong group-hover:-rotate-45 group-hover:border-primary group-hover:text-primary"
            >
              <ArrowUpRightIcon className="size-4 rotate-45" />
            </span>
            <span className="absolute top-4 left-5 font-mono text-[10px] text-dim">0{i + 1}</span>
            <h3 className="text-xl tracking-[-0.03em] text-foreground">{t}</h3>
            <p className="text-sm leading-snug text-muted-foreground">{d}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

const promises = [
  "Le micro ne s'ouvre que si tu as activé la protection, avec un indicateur toujours visible.",
  "Aucun audio brut ne quitte ton téléphone en fonctionnement normal.",
  "Ta position n'est partagée que pendant un trajet protégé ou une alerte, via des liens qui expirent en 2 à 6 h.",
  "Les preuves sont chiffrées sur l'appareil et conservées 24 h par défaut, ou la durée que tu choisis (30 jours au plus).",
]

const never = [
  "Appeler les secours à ta place : les numéros d'urgence passent toujours par ton composeur.",
  "Servir à surveiller quelqu'un à son insu. Seul·e le ou la détenteur·rice du téléphone active la protection.",
  "Prétendre prédire ou garantir la détection d'une agression.",
  "Entraîner un modèle sur tes données sans ton accord explicite et séparé.",
]

function Privacy() {
  return (
    <section id="vie-privee" className="flex flex-col items-center gap-14 px-4 py-28 sm:px-8">
      <h2 className="max-w-3xl text-center text-[clamp(2rem,4.6vw,3.4rem)] leading-[1] font-light tracking-[-0.045em] text-primary">
        Ton téléphone n'est pas un mouchard.
        <br />
        <span className="text-foreground">Des règles, pas des options.</span>
      </h2>
      <div className="grid w-full max-w-5xl gap-3 md:grid-cols-2">
        {(
          [
            ["assert(garanties)", "Ce que Cercle Rouge garantit", promises, CheckIcon, "text-primary"],
            ["deny(interdits)", "Ce qu'il ne fera jamais", never, XIcon, "text-danger"],
          ] as const
        ).map(([tag, title, list, Icon, color]) => (
          <div key={tag} className="flex flex-col gap-6 rounded-xl bg-panel p-6">
            <div className="flex flex-col gap-1">
              <span className={`font-mono text-[10px] ${color}`}>{tag}</span>
              <h3 className="text-xl tracking-[-0.03em]">{title}</h3>
            </div>
            <ul className="flex flex-col gap-4">
              {list.map((p) => (
                <li key={p} className="flex gap-3 text-sm leading-snug text-foreground/85">
                  <Icon className={`mt-0.5 size-4 shrink-0 ${color}`} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <PlusButton href="./confidentialite.html" icon="arrow">
        Lire la politique de confidentialité
      </PlusButton>
    </section>
  )
}

function Download() {
  const older = releases.slice(1)
  return (
    <section id="telecharger" className="flex flex-col items-center gap-12 px-4 py-28 sm:px-8">
      <div className="flex flex-col items-center gap-5 text-center">
        <span className="font-mono text-[10px] tracking-widest text-foreground/70 uppercase">Installation</span>
        <h2 className="text-[clamp(1.8rem,4.4vw,3.2rem)] leading-[0.98] tracking-[-0.04em] text-primary uppercase">
          Installe Cercle Rouge
        </h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Téléchargement direct de l'APK depuis les versions publiées sur GitHub.
        </p>
      </div>

      <div className="w-full max-w-3xl overflow-hidden rounded-xl border bg-panel-2">
        {latest && latestApk ? (
          <>
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] text-dim">
                  {latest.prerelease ? "build de test" : "stable"} · {formatDate(latest.publishedAt)}
                </span>
                <span className="glow font-pixel text-6xl leading-none text-primary">{latest.tag}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {latestApk.name} · {formatSize(latestApk.size)} · Android 10+
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <PlusButton href={latestApk.url}>Télécharger l'APK</PlusButton>
                <PlusButton href={latest.url} icon="arrow">
                  Notes de version
                </PlusButton>
              </div>
            </div>
            <ol className="grid border-t sm:grid-cols-3">
              {[
                "Télécharge l'APK depuis ton téléphone Android.",
                "Ouvre le fichier et autorise l'installation depuis cette source.",
                "Lance Cercle Rouge : proches, phrase secrète, durée de conservation.",
              ].map((s, i) => (
                <li key={s} className="flex flex-col gap-2 border-b p-5 text-sm leading-snug text-foreground/85 sm:border-r sm:border-b-0 sm:last:border-r-0">
                  <span className="font-pixel text-3xl text-primary">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <div className="flex flex-col items-start gap-4 p-6">
            <p>Aucune version publiée pour l'instant. Les prochaines apparaîtront sur GitHub.</p>
            <PlusButton href={releasesUrl} icon="arrow">
              Voir les versions
            </PlusButton>
          </div>
        )}
      </div>

      <p role="note" className="max-w-3xl border-l-2 border-danger pl-4 text-sm leading-snug text-foreground/85">
        <span className="font-mono text-[10px] text-danger">warning: version de test</span>
        <br />
        Cercle Rouge est en cours de développement et ne remplace pas les secours. En cas de danger immédiat, appelle
        le 114 (police) ou le numéro d'urgence de ton pays.
      </p>

      {older.length > 0 && (
        <div className="flex w-full max-w-3xl flex-col gap-3">
          <h3 className="font-mono text-[10px] tracking-widest text-foreground/70 uppercase">Versions précédentes</h3>
          <ul className="overflow-hidden rounded-xl border">
            {older.map((r) => (
              <li key={r.tag} className="flex items-center gap-4 border-b px-5 py-3 last:border-b-0">
                <span className="font-mono text-sm">{r.tag}</span>
                <span className="flex-1 font-mono text-[11px] text-muted-foreground">
                  {formatDate(r.publishedAt)} · {formatSize(r.apks[0].size)}
                </span>
                <a
                  href={r.apks[0].url}
                  download
                  aria-label={`Télécharger Cercle Rouge ${r.tag}`}
                  className="rounded-md border border-primary/60 px-2.5 py-1 font-mono text-[11px] text-primary transition-colors duration-200 hover:bg-primary/10"
                >
                  .apk
                </a>
              </li>
            ))}
          </ul>
          <a href={releasesUrl} className="self-start font-mono text-xs text-primary hover:underline">
            Toutes les versions sur GitHub ↗
          </a>
        </div>
      )}
    </section>
  )
}

const faq = [
  ["Sur quels téléphones fonctionne Cercle Rouge ?", "Sur Android 10 ou plus récent. Une version iPhone est prévue dans une deuxième phase."],
  [
    "Comment installer l'APK ?",
    "Télécharge le fichier sur ton téléphone, ouvre-le, puis autorise l'installation depuis cette source quand Android le demande. Play Protect peut afficher un avertissement : c'est normal pour une version de test qui ne vient pas du Play Store.",
  ],
  [
    "Mes proches doivent-ils installer l'application ?",
    "Non. Ils reçoivent un SMS avec un lien personnel qui ouvre une page de suivi dans leur navigateur. Le lien expire tout seul.",
  ],
  [
    "L'application appelle-t-elle la police automatiquement ?",
    "Non. L'IA ne décide jamais seule d'appeler les secours. Cercle Rouge prévient tes proches et t'ouvre le composeur avec le numéro d'urgence.",
  ],
  [
    "À partir de quel âge peut-on l'utiliser ?",
    "Dès 12 ans. Entre 12 et 15 ans, un adulte référent (parent ou adulte de confiance) confirme l'inscription dans l'application et devient un de tes proches.",
  ],
  [
    "Est-ce que Cercle Rouge remplace les secours ?",
    "Non. C'est une aide pour que tes proches sachent vite quand quelque chose ne va pas. En cas de danger immédiat, appelle les secours.",
  ],
] as const

function Faq() {
  return (
    <section id="faq" className="flex flex-col items-center gap-12 px-4 py-28 sm:px-8">
      <h2 className="text-[clamp(1.8rem,4.4vw,3.2rem)] leading-[0.98] tracking-[-0.04em] text-primary uppercase">
        Questions fréquentes
      </h2>
      <AccordionPrimitive.Root type="single" collapsible className="flex w-full max-w-3xl flex-col gap-2">
        {faq.map(([q, a], i) => (
          <AccordionPrimitive.Item key={q} value={q} className="overflow-hidden rounded-xl bg-panel">
            <AccordionPrimitive.Header>
              <AccordionPrimitive.Trigger className="group flex w-full items-center gap-4 px-5 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="font-mono text-[10px] text-dim">0{i + 1}</span>
                <span className="flex-1 tracking-[-0.02em]">{q}</span>
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                  <PlusIcon className="size-3.5 group-data-[state=open]:hidden" aria-hidden="true" />
                  <MinusIcon className="hidden size-3.5 group-data-[state=open]:block" aria-hidden="true" />
                </span>
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <p className="px-5 pb-5 pl-14 leading-relaxed text-muted-foreground">{a}</p>
            </AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        ))}
      </AccordionPrimitive.Root>
    </section>
  )
}

/** Barres verticales qui font glisser la page vers le vert final. */
function Bars() {
  return (
    <div aria-hidden="true" className="relative flex h-[70svh] items-start justify-center overflow-hidden pt-24">
      <div
        className="absolute inset-0 [animation:bars_12s_linear_infinite] [mask-image:linear-gradient(to_bottom,transparent,black_70%)]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg,#5eff88 0 38px,#2a9b5c 38px 64px,#98feb8 64px 120px,#1d6b43 120px 150px,#5eff88 150px 240px)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-primary" />
      <p className="relative text-center font-pixel text-[clamp(2rem,7vw,5rem)] leading-none text-foreground/20">
        CHAQUE SECONDE
        <br />
        COMPTE.
      </p>
    </div>
  )
}

/** Appel final : fond vert, grille en perspective, pied de page. */
function Cta() {
  return (
    <footer className="relative isolate flex min-h-svh flex-col overflow-hidden bg-primary px-5 pt-8 pb-24 text-primary-foreground sm:px-8">
      <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full opacity-35" preserveAspectRatio="none" viewBox="0 0 100 100">
        {[0, 1, 2, 3].map((i) => {
          const m = 8 + i * 10
          return <rect key={i} x={m} y={m * 0.9} width={100 - 2 * m} height={100 - 1.8 * m} fill="none" stroke="#0b191b" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        })}
        {[
          [0, 0], [100, 0], [0, 100], [100, 100], [50, 0], [50, 100], [0, 50], [100, 50], [25, 0], [75, 0], [25, 100], [75, 100],
        ].map(([x, y], i) => (
          <line key={i} x1={x} y1={y} x2={38 + x * 0.24} y2={41 + y * 0.18} stroke="#0b191b" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="flex items-start justify-between gap-6">
        <img src={logo} alt="" className="size-12 rounded-full bg-background object-contain p-1" />
        <pre aria-hidden="true" className="hidden font-mono text-[9px] leading-relaxed opacity-60 sm:block">
          {"def hello(toi):\n    print('Ton cercle veille')"}
        </pre>
        <pre aria-hidden="true" className="hidden text-right font-mono text-[9px] leading-relaxed opacity-60 md:block">
          {"while protection.active():\n    cercle.veiller()\n    preuves.chiffrer()"}
        </pre>
      </div>
      <div className="my-auto flex flex-col items-center gap-10 py-16 text-center">
        <h2 className="font-pixel text-[clamp(3rem,11vw,8.5rem)] leading-[0.9]">
          ACTIVE
          <br />
          TON CERCLE
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <PlusButton href={apkUrl} tone="dark">
            Télécharger l'APK
          </PlusButton>
          <PlusButton href={repoUrl} tone="dark" icon="arrow">
            Voir le code
          </PlusButton>
        </div>
      </div>
      <div className="flex flex-col gap-4 font-mono text-[11px] sm:flex-row sm:items-end sm:justify-between">
        <nav aria-label="Liens du pied de page" className="flex flex-col gap-1">
          <a className="hover:underline" href="./confidentialite.html">Confidentialité</a>
          <a className="hover:underline" href={releasesUrl}>Versions</a>
          <a className="hover:underline" href={repoUrl}>Code source</a>
        </nav>
        <span>Cercle Rouge · sécurité personnelle, pensée pour Haïti</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Boot />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-9 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Aller au contenu
      </a>
      <TabStrip />
      <ConsoleLog />
      <div className="lg:mr-(--console-w)">
        <main id="contenu">
          <Hero />
          <Intro />
          <div id="probleme">
            <Statement
              lines={["Le danger", "va vite"]}
              notes={["// 21:04 · rue déserte\n// réseau : 1 barre", "sortie.fin()\n  .trop_tard();"]}
            />
            <Statement
              lines={["Personne", "ne sait", "où tu es"]}
              outlineFrom={1}
              tone="red"
              notes={["// position : inconnue\n// proches : 0 prévenu", "while (silence) {\n  attendre();\n}"]}
            />
            <Statement
              lines={["Appeler", "n'est pas", "toujours", "possible"]}
              notes={["// mains occupées\n// écran verrouillé", "appel.impossible\n  = true;"]}
            />
          </div>
          <Solution />
          <Impact />
          <Steps />
          <Features />
          <Privacy />
          <Download />
          <Faq />
          <Bars />
        </main>
        <Cta />
      </div>
      <PillNav />
    </>
  )
}
