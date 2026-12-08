import type { ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"

// Cadre de téléphone ; l'écran change en fondu flouté (le flou masque le chevauchement des deux états).
export function Phone({ src, alt, className, children }: { src: string; alt: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cn("relative aspect-[390/874] w-[280px] rounded-[2.6rem] bg-neutral-950 p-[9px] shadow-2xl ring-1 ring-white/10", className)}>
      <div className="relative size-full overflow-hidden rounded-[2.1rem] bg-[#EDEDF0]">
        {/* Barre d'état : la capture commence sous l'encoche */}
        <div aria-hidden="true" className="flex h-[3.4%] items-end justify-between px-[9%] text-[9px] font-semibold text-neutral-900">
          <span>21:04</span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-3 rounded-[2px] bg-neutral-900" />
          </span>
        </div>
        <AnimatePresence initial={false}>
          <motion.img
            key={src}
            src={src}
            alt={alt}
            className="absolute inset-x-0 bottom-0 h-[96.6%] w-full object-cover object-top"
            initial={{ opacity: 0, filter: "blur(6px)", scale: 1.02 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            draggable={false}
          />
        </AnimatePresence>
        <div className="absolute top-1.5 left-1/2 h-[18px] w-20 -translate-x-1/2 rounded-full bg-neutral-950" />
        {children}
      </div>
    </div>
  )
}
