import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01ABCDEF▓▒░"

// Texte qui « se décode » depuis des glyphes aléatoires, gauche → droite. Lecteurs d'écran : texte final via aria-label.
export function Scramble({
  text,
  className,
  delay = 0,
  duration = 900,
  trigger = "view",
}: {
  text: string
  className?: string
  delay?: number
  duration?: number
  trigger?: "view" | "mount"
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduce = useReducedMotion()
  const [out, setOut] = useState(text)
  const go = trigger === "mount" || inView

  useEffect(() => {
    if (!go || reduce) {
      setOut(text)
      return
    }
    let raf = 0
    let start = 0
    const tick = (t: number) => {
      if (!start) start = t + delay
      const p = Math.max(0, Math.min(1, (t - start) / duration))
      const fixed = Math.floor(p * text.length)
      let s = text.slice(0, fixed)
      for (let i = fixed; i < text.length; i++) {
        s += text[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0]
      }
      setOut(s)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [go, reduce, text, delay, duration])

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}
