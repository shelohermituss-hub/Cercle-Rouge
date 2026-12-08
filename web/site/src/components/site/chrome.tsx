import { useEffect, useRef, useState } from "react"
import { ArrowUpRightIcon, PlusIcon } from "lucide-react"

import logo from "@/assets/logo.png"
import { cn } from "@/lib/utils"
import { latest, repoUrl, releasesUrl } from "@/lib/releases"

export const sections = [
  { id: "accueil", tab: "index.page", nav: "" },
  { id: "probleme", tab: "danger.section", nav: "" },
  { id: "veilleur", tab: "veilleur.section", nav: "Veilleur" },
  { id: "fonctionnement", tab: "ecouter-verifier-alerter.section", nav: "Fonctionnement" },
  { id: "vie-privee", tab: "vie-privee.section", nav: "Vie privée" },
  { id: "telecharger", tab: "telecharger.section", nav: "Installer" },
  { id: "faq", tab: "faq.section", nav: "FAQ" },
] as const

export const apkUrl = latest?.apks[0]?.url ?? releasesUrl

/** Section courante : la dernière dont le haut a franchi le tiers supérieur de l'écran. */
function useActiveSection() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = innerHeight / 3
      let idx = 0
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= line) idx = i
      })
      setActive(idx)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return active
}

/** Barre d'onglets façon éditeur, en haut : un onglet par section, l'actif s'allume au défilement. */
export function TabStrip() {
  const active = useActiveSection()
  return (
    <div className="fixed inset-x-0 top-0 z-40 flex h-7 border-b bg-background/90 backdrop-blur-sm">
      <nav aria-label="Sections" className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
        {sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={i === active ? "location" : undefined}
            className={cn(
              "relative flex shrink-0 items-center px-3 font-mono text-[10px] whitespace-nowrap transition-colors duration-200",
              i === active ? "text-primary" : i < active ? "text-mint/70" : "text-dim hover:text-mint",
            )}
          >
            {s.tab}
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-2 bottom-0 h-px origin-left bg-primary transition-transform duration-300 ease-out-strong",
                i === active ? "scale-x-100" : "scale-x-0",
              )}
            />
          </a>
        ))}
      </nav>
      <div className="hidden w-(--console-w) shrink-0 items-center justify-between border-l px-3 font-mono text-[10px] text-primary lg:flex">
        <span className="relative">
          Console.log
          <span aria-hidden="true" className="absolute inset-x-0 -bottom-[7px] h-px bg-primary" />
        </span>
        <span aria-hidden="true" className="text-dim">
          ×
        </span>
      </div>
    </div>
  )
}

/* ---------- Console.log : pseudo-code qui défile avec la page ---------- */

const code = `hello(toi) {
  this.is
    cercle.rouge();
  print('Bienvenue');
}

on.est {
  ton_cercle
};

// LE_PROBLEME
while (tu.sors()) {
  danger
    .va_vite();
  proches
    .ne_savent_pas();
}

if (appeler == impossible) {
  silence.dure();
}

// LA_SOLUTION
veilleur.ecoute({
  opt_in: true,
  local: true,
  audio_sortant: 0,
});

// ECOUTER
yamnet.classer(son)
  .sur_le_telephone();

// VERIFIER
if (signal.detecte()) {
  attendre(20.s)
    .ou('je vais bien');
}

// ALERTER
cercle.alerter({
  proches: 3,
  lien: 6.h,
  sms: secours,
});

urgence
  .composeur(114);

// VIE_PRIVEE
preuves
  .chiffrer(keystore, tink);
retention = 24.h;
surveillance = false;
prediction = false;

// INSTALLER
if (android >= 10) {
  install(apk);
}

// FAQ
questions
  .repondre();

// ACTIVER
cercle.proteger(toi);`

const KEYWORDS = new Set(["if", "while", "true", "false", "this", "return"])

const TOKEN = /('[^']*')|([\w.]+)(?=\()|(\b\d[\w.]*)|(\b\w+\b)/g

function Line({ text }: { text: string }) {
  if (text.trimStart().startsWith("//")) return <span className="text-primary/80">{text}</span>
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(TOKEN)) {
    out.push(text.slice(last, m.index))
    const [tok, str, call, num, word] = m
    const cls = str ? "text-[#ffb35c]" : call ? "text-code" : num ? "text-mint" : word && KEYWORDS.has(word) ? "text-signal" : ""
    out.push(cls ? <span key={m.index} className={cls}>{tok}</span> : tok)
    last = m.index + tok.length
  }
  out.push(text.slice(last))
  return <>{out}</>
}

/** Colonne fixe de droite (≥ lg). Décorative : masquée aux lecteurs d'écran. */
export function ConsoleLog() {
  const inner = useRef<HTMLDivElement>(null)
  const lines = code.split("\n")

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = inner.current
      if (!el) return
      const max = document.documentElement.scrollHeight - innerHeight
      const p = max > 0 ? scrollY / max : 0
      const travel = Math.max(0, el.scrollHeight - el.parentElement!.clientHeight + 48)
      el.style.transform = `translateY(${-p * travel}px)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <aside
      aria-hidden="true"
      className="fixed top-7 right-0 bottom-0 z-30 hidden w-(--console-w) overflow-hidden border-l bg-background lg:block"
    >
      <div className="absolute inset-2 overflow-hidden rounded-md border bg-panel-2">
        <div ref={inner} className="px-3 pt-4 font-mono text-[10.5px] leading-[1.55] will-change-transform">
          <pre className="mb-4 text-primary/80">{"  ▄▄▄\n ▀█▀▀▀▀█▀▀\n▀▀▀▀▀▀▀▀▀▀▀"}</pre>
          {lines.map((l, i) => (
            <div key={i} className="flex gap-3 whitespace-pre text-foreground/90">
              <span className="w-5 shrink-0 text-right text-dim/60 tabular-nums">{i + 1}</span>
              <span className={i === lines.length - 1 ? "caret" : undefined}>
                <Line text={l} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}

/* ---------- Bouton « + » façon terminal ---------- */

export function PlusButton({
  href,
  children,
  tone = "green",
  icon = "plus",
  className,
  download,
}: {
  href: string
  children: React.ReactNode
  tone?: "green" | "dark"
  icon?: "plus" | "arrow"
  className?: string
  download?: boolean
}) {
  const Icon = icon === "plus" ? PlusIcon : ArrowUpRightIcon
  return (
    <a
      href={href}
      download={download || undefined}
      className={cn(
        "group pressable inline-flex items-stretch gap-1 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-8 place-items-center rounded-md transition-transform duration-200 ease-out-strong group-hover:rotate-90",
          tone === "green" ? "bg-primary text-primary-foreground" : "bg-background text-primary",
        )}
      >
        <Icon className="size-4" strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span
        className={cn(
          "flex items-center rounded-md border px-3 transition-colors duration-200",
          tone === "green"
            ? "border-primary/70 text-primary group-hover:bg-primary/10"
            : "border-background/70 text-background group-hover:bg-background/10",
        )}
      >
        {children}
      </span>
    </a>
  )
}

/* ---------- Navigation flottante en bas ---------- */

export function PillNav() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 lg:right-(--console-w)">
      <nav
        aria-label="Navigation principale"
        className="pointer-events-auto flex items-center gap-1 rounded-xl border border-primary/30 bg-panel-2/90 p-1 shadow-[0_8px_40px_-12px_rgb(255_59_79/30%)] backdrop-blur-md"
      >
        <a
          href="#accueil"
          className="pressable flex h-8 items-center gap-2 rounded-lg bg-primary pr-3 pl-1.5 text-sm font-medium text-primary-foreground"
        >
          <img src={logo} alt="" className="size-5 rounded-full bg-background/90 object-contain p-px" />
          Cercle Rouge
        </a>
        <div className="hidden items-center md:flex">
          {sections
            .filter((s) => s.nav)
            .map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-md px-3 py-1.5 text-xs text-foreground/80 transition-colors duration-200 hover:text-primary"
              >
                {s.nav}
              </a>
            ))}
          <a
            href={repoUrl}
            className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs text-foreground/80 transition-colors duration-200 hover:text-primary"
          >
            GitHub
            <ArrowUpRightIcon className="size-3" aria-hidden="true" />
          </a>
        </div>
        <a
          href={apkUrl}
          className="group pressable flex h-8 items-center gap-1 rounded-lg pr-3 font-mono text-xs text-primary"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <PlusIcon className="size-4 transition-transform duration-200 ease-out-strong group-hover:rotate-90" strokeWidth={2.5} aria-hidden="true" />
          </span>
          Télécharger
        </a>
      </nav>
    </div>
  )
}
