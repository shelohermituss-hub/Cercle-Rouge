import { HeadphonesIcon, MapPinIcon, ShieldCheckIcon, UsersIcon } from "lucide-react"

import logo from "@/assets/logo.png"

// Illustration de l'écran d'accueil (design « Verre » de l'app). Décorative : le texte voisin porte le sens.
export function PhoneMockup() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-[290px] select-none">
      <div className="absolute -inset-10 -z-10 rounded-full bg-primary/15 blur-3xl" />
      <div className="rounded-[2.75rem] border-[10px] border-neutral-900 bg-neutral-900 shadow-2xl">
        <div className="relative flex h-[580px] flex-col gap-3 overflow-hidden rounded-[2.1rem] bg-[#EDEDF0] px-4 pt-10 pb-4 text-neutral-900">
          <div className="absolute top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-neutral-900" />
          <div className="flex items-center gap-2">
            <img src={logo} alt="" className="size-6 object-contain" />
            <span className="text-[15px] font-semibold tracking-tight">Cercle Rouge</span>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-white to-[#F4F6F8] shadow-[0_18px_40px_-20px_rgba(15,23,42,0.35)]">
            <div className="flex items-start justify-between gap-2 p-4">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-medium tracking-wide text-[#66788A] uppercase">Protection</span>
                <span className="text-xl leading-tight font-semibold">Active</span>
                <span className="text-xs text-[#66788A]">Écoute locale · trajet en cours</span>
              </div>
              <div className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-violet-700 text-white shadow-lg">
                <ShieldCheckIcon className="size-7" />
              </div>
            </div>
            <div className="bg-[#E01E1E] py-2.5 text-center text-xs font-semibold text-white">SOS · maintenir 1,5 s</div>
          </div>

          {[
            { icon: HeadphonesIcon, label: "Écoute IA", value: "Calme", dot: "bg-lime-500" },
            { icon: MapPinIcon, label: "Trajet vers Maison", value: "12 min", dot: "bg-[#2F86F6]" },
            { icon: UsersIcon, label: "Proches prêts", value: "3 / 5", dot: "bg-[#2F86F6]" },
          ].map(({ icon: Icon, label, value, dot }) => (
            <div key={label} className="flex items-center gap-3 rounded-[1.1rem] bg-white px-3.5 py-3">
              <div className="grid size-8 place-items-center rounded-xl bg-[#EDEDF0]">
                <Icon className="size-4 text-[#2F86F6]" />
              </div>
              <span className="flex-1 text-[13px] font-medium">{label}</span>
              <span className="flex items-center gap-1.5 text-[13px] font-semibold">
                <span className={`size-1.5 rounded-full ${dot}`} />
                {value}
              </span>
            </div>
          ))}

          <div className="mt-auto grid grid-cols-5 items-center rounded-[1.4rem] bg-white px-1 py-2.5 text-center text-[9.5px] text-[#66788A]">
            <span>Accueil</span>
            <span>Trajet</span>
            <span className="-my-6 mx-auto grid size-14 place-items-center rounded-full border-4 border-[#EDEDF0] bg-white shadow-[0_0_0_6px_rgba(224,30,30,0.12)]">
              <img src={logo} alt="" className="size-7 object-contain motion-safe:animate-pulse" />
            </span>
            <span>Proches</span>
            <span>Réglages</span>
          </div>
        </div>
      </div>
    </div>
  )
}
