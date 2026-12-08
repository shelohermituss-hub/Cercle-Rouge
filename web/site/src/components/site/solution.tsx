import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

const ease = [0.23, 1, 0.32, 1] as const

/** « LA SOLUTION » puis la grille de tuiles qui épelle CERCLE / ROUGE. */
export function Solution() {
  const reduce = useReducedMotion()

  return (
    <section id="veilleur" className="relative">
      <div className="relative flex flex-col items-center justify-center gap-8 px-6 pt-24 pb-10 text-center">
        <motion.h2
          initial={reduce ? false : { opacity: 0, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9, ease }}
          className="glow font-pixel text-[clamp(3rem,10vw,7.5rem)] leading-none text-primary"
        >
          LA SOLUTION
        </motion.h2>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.7, delay: 0.25, ease }}
          className="max-w-2xl text-[clamp(1.25rem,2.6vw,2rem)] leading-[1.05] font-normal tracking-[-0.03em] text-foreground uppercase"
        >
          Un veilleur sur ton téléphone qui écoute, vérifie, puis alerte ton cercle
        </motion.p>
        <div aria-hidden="true" className="mt-4 flex flex-col items-center">
          <span className="font-mono text-primary">+</span>
          <motion.span
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease }}
            className="h-16 w-px origin-top bg-gradient-to-b from-foreground/50 to-transparent"
          />
        </div>
      </div>

      <Grid />
    </section>
  )
}

const ROWS = ["CERCLE", "      ", "      ", "      ", "      ", "ROUGE ", "      "]
const GREEN = new Set(["3-0", "3-1", "4-0", "4-1"])
const NOTES: Record<string, string> = { "3-0": "SALUT, JE SUIS TON VEILLEUR.", "4-0": "L'IA LOCALE DE CERCLE ROUGE." }

/** Silhouette encapuchonnée, lumineuse, qui respire et « glitche » de temps en temps. */
function Figure() {
  const shape = (
    <svg viewBox="0 0 400 520" className="size-full" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6e9" />
          <stop offset="1" stopColor="#ff8a95" />
        </linearGradient>
      </defs>
      {/* épaules + capuche */}
      <path
        d="M-20 520 C 10 430 90 400 130 380 C 110 340 92 290 96 230 C 100 120 150 52 205 50 C 268 48 316 118 314 220 C 312 290 292 340 270 378 C 320 400 400 430 430 520 Z"
        fill="#100c0d"
        stroke="#ff8a95"
        strokeWidth="3"
        style={{ filter: "drop-shadow(0 0 10px #ff5a6a)" }}
      />
      {/* visage vide, bord inférieur en escalier de pixels */}
      <path
        d="M150 110 C 170 92 250 92 268 112 L 272 300 L 262 300 L 262 312 L 248 312 L 248 322 L 226 322 L 226 330 L 186 330 L 186 322 L 168 322 L 168 310 L 156 310 L 156 296 L 146 296 Z"
        fill="url(#face)"
      />
    </svg>
  )
  return (
    <div aria-hidden="true" className="figure absolute inset-x-0 bottom-0 mx-auto h-[72%] w-full max-w-[44rem]">
      <div className="figure-body absolute inset-0">{shape}</div>
      <div className="figure-glitch absolute inset-0 mix-blend-multiply hue-rotate-180">{shape}</div>
      <div className="figure-scan absolute inset-x-[30%] top-[18%] h-[3%] bg-white/60 blur-sm" />
    </div>
  )
}

/** Grille de tuiles CERCLE / ROUGE sur fond menthe, silhouette derrière (inspirée de la section « Meet the … »). */
function Grid() {
  const reduce = useReducedMotion()
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#fff2f3,#ffd9dd_55%,#ffbcc4)] text-background">
      <h3 className="sr-only">Cercle Rouge, ton veilleur</h3>
      <Figure />
      <div className="relative grid grid-cols-6">
        {ROWS.flatMap((row, r) =>
          row.split("").map((ch, c) => {
            const id = `${r}-${c}`
            const green = GREEN.has(id)
            return (
              <div
                key={id}
                className={cn(
                  "relative aspect-square border-r border-b border-white/70",
                  green && "bg-primary",
                )}
              >
                <span aria-hidden="true" className="absolute -right-[3px] -bottom-[3px] z-10 size-1.5 rounded-full bg-white" />
                {NOTES[id] && (
                  <span className="absolute top-2 left-2 right-1 font-mono text-[clamp(8px,1.4vw,12px)] leading-tight">{NOTES[id]}</span>
                )}
                {ch.trim() && (
                  <motion.span
                    aria-hidden="true"
                    initial={reduce ? false : { opacity: 0, y: "30%" }}
                    whileInView={{ opacity: 1, y: "0%" }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.6, delay: c * 0.07, ease }}
                    className={cn(
                      "absolute inset-0 grid place-items-center font-pixel text-[clamp(2rem,9vw,6.5rem)] text-white mix-blend-difference",
                      r === 0 && c === 3 && "letter-glitch",
                    )}
                  >
                    {ch}
                  </motion.span>
                )}
              </div>
            )
          }),
        )}
        <p className="pointer-events-none absolute inset-x-[12%] top-[17%] text-center text-[clamp(1.1rem,2.6vw,2rem)] leading-[1.1] tracking-[-0.03em]">
          La rapidité d'une détection locale, la confiance de tes proches.
        </p>
        <div className="pointer-events-none absolute right-[3%] bottom-[3%] flex w-[34%] flex-col gap-2 text-white mix-blend-difference">
          <span className="flex items-center gap-2 text-[clamp(0.9rem,2vw,1.5rem)]">
            <span className="size-2.5 bg-[#a1ff77]" /> Veilleur
          </span>
          <span className="text-[clamp(0.8rem,1.7vw,1.25rem)] leading-tight">
            Local.
            <br />
            Discret.
            <br />
            Toujours visible.
          </span>
        </div>
      </div>
    </div>
  )
}
