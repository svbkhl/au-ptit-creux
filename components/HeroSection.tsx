"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import Link from "next/link"
import { HOURS_SHORT, GOOGLE_SCORE } from "@/lib/constants"

const ease = [0.22, 1, 0.36, 1] as const

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] min-h-screen overflow-hidden pt-20 md:pt-24">
      {/* Mobile : léger zoom arrière + point de fuite haut-centre pour montrer comptoir & équipe */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/hero-boutique.png"
          alt=""
          fill
          className="object-cover object-[center_28%] scale-[1.08] sm:scale-[1.04] sm:object-[center_32%] md:scale-100 md:object-center"
          priority
          sizes="(max-width: 768px) 100vw, 100vw"
          quality={92}
        />
      </div>
      {/* Voile plus léger sur mobile pour que la photo se lise mieux ; desktop inchangé */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-brun/52 via-brun/38 to-brun/55 md:from-brun/70 md:via-brun/52 md:to-brun/68"
        aria-hidden
      />

      <span
        className="pointer-events-none absolute right-[8%] top-[18%] z-[3] rotate-12 text-[6rem] opacity-[0.05] md:text-[10rem]"
        aria-hidden
      >
        🥣
      </span>
      <span
        className="pointer-events-none absolute bottom-[28%] left-[5%] z-[3] -rotate-6 text-[7rem] opacity-[0.05] md:text-[9rem]"
        aria-hidden
      >
        🍜
      </span>
      <span
        className="pointer-events-none absolute bottom-[20%] right-[12%] z-[3] -rotate-12 text-[6rem] opacity-[0.05] md:text-[8rem]"
        aria-hidden
      >
        🥧
      </span>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pb-36 pt-12 text-center md:px-6 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <span className="inline-flex items-center rounded-full border border-white/15 bg-black/20 px-4 py-2 font-body text-sm text-chaud/95 backdrop-blur-sm">
            🥪 Sandwicherie · 12 cours de Verdun · Bourg
          </span>
        </motion.div>

        <motion.h1
          className="mt-8 font-display text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-[1.1] text-chaud drop-shadow-[0_2px_24px_rgba(0,0,0,0.35)]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease }}
        >
          Le bon goût du{" "}
          <em className="italic text-terre-light">fait maison</em>
          <br />
          à emporter
        </motion.h1>

        <motion.div
          className="mt-6 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.22, ease }}
          aria-hidden
        >
          <svg
            width="120"
            height="32"
            viewBox="0 0 120 32"
            fill="none"
            className="text-terre-light/70 drop-shadow-sm"
          >
            <path
              d="M60 8 L52 16 L60 24 L68 16 Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M20 16 Q40 8 60 16 Q80 24 100 16"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              opacity="0.5"
            />
          </svg>
        </motion.div>

        <motion.p
          className="mt-6 max-w-2xl font-body text-lg font-light leading-relaxed text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.4)] md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease }}
        >
          Sandwichs, paninis, salades, soupes mijotées, viennoiseries et desserts
          — le tout préparé avec soin au cœur de Bourg-en-Bresse. Rapide, généreux
          et authentique.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease }}
        >
          <Link
            href="#menu"
            className="rounded-lg bg-terre px-8 py-3.5 text-center font-body font-medium text-white shadow-lg transition-colors hover:bg-terre-light"
          >
            Voir notre menu
          </Link>
          <Link
            href="#contact"
            className="rounded-lg border-2 border-chaud/50 bg-black/15 px-8 py-3.5 text-center font-body font-medium text-chaud backdrop-blur-sm transition-colors hover:border-chaud hover:bg-black/25"
          >
            Nous trouver
          </Link>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-white/[0.08] bg-white/[0.04] py-5">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-4 px-4 text-center sm:flex-row sm:gap-10 md:gap-16">
          <div>
            <p className="font-display text-lg text-chaud">⭐ {GOOGLE_SCORE}</p>
            <p className="font-body text-xs text-white/35">Google</p>
          </div>
          <div className="hidden h-8 w-px bg-white/15 sm:block" />
          <div>
            <p className="font-display text-lg text-chaud">🥪 Sandwicherie</p>
            <p className="font-body text-xs text-white/35">Fait maison</p>
          </div>
          <div className="hidden h-8 w-px bg-white/15 sm:block" />
          <div>
            <p className="font-display text-lg text-chaud">🕐 {HOURS_SHORT}</p>
            <p className="font-body text-xs text-white/35">Lun – Sam</p>
          </div>
        </div>
      </div>
    </section>
  )
}
