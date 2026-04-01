"use client"

import { motion } from "framer-motion"
import { VALEURS, OWNERS } from "@/lib/constants"

const ease = [0.22, 1, 0.36, 1] as const

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
}

export default function ConceptSection() {
  return (
    <section
      id="concept"
      className="scroll-mt-24 bg-chaud py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="space-y-6"
        >
          <motion.p
            variants={item}
            className="font-body text-xs font-medium uppercase tracking-[0.2em] text-terre"
          >
            Notre histoire
          </motion.p>
          <motion.h2
            variants={item}
            className="font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-tight text-brun"
          >
            Une sandwicherie de passionnés
          </motion.h2>
          <motion.p
            variants={item}
            className="font-body text-lg font-light text-text/90"
          >
            <strong className="font-medium text-brun">{OWNERS}</strong>, originaires
            de Montagnat, sont à la tête d&apos;Au P&apos;tit Creux. La sandwicherie
            a ouvert fin février cours de Verdun, à la place de l&apos;ancienne
            enseigne Paul — un lieu convivial pour déjeuner sur le pouce ou à
            emporter.
          </motion.p>
          <motion.p
            variants={item}
            className="font-body text-lg font-light text-text/90"
          >
            Créateurs et anciens propriétaires de{" "}
            <em className="font-display not-italic text-brun">Pizza des Lys</em>{" "}
            (enseigne créée il y a 33 ans à Bourg, revendue en 2008), ils ont
            également ouvert une seconde pizzeria à Saint-Étienne-du-Bois avant
            de la céder. Aujourd&apos;hui, toute leur énergie va à cette nouvelle
            adresse, entre four à pain et mijoté du jour.
          </motion.p>
          <motion.p
            variants={item}
            className="font-body text-lg font-light text-text/90"
          >
            Ici, on compose sandwichs, paninis, croque-monsieur et salades avec
            le même souci du détail que pour les soupes mijotées le matin et les
            viennoiseries.{" "}
            <strong className="font-medium text-brun">
              La carte évolue — revenez souvent !
            </strong>
          </motion.p>

          <motion.div
            variants={item}
            className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-3"
          >
            {VALEURS.map((v) => (
              <div
                key={v.label}
                className="flex items-center gap-2 rounded-lg bg-terre-pale px-3 py-3"
              >
                <span className="text-xl" aria-hidden>
                  {v.icon}
                </span>
                <span className="font-body text-sm font-medium text-brun-mid">
                  {v.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="relative min-h-[420px]"
        >
          <div className="absolute left-0 top-8 z-10 w-[88%] rounded-2xl bg-brun p-10 shadow-xl md:w-[85%]">
            <p className="text-center text-7xl" aria-hidden>
              🥪
            </p>
            <p className="mt-4 text-center font-display text-2xl italic text-creme">
              Sandwichs & paninis
            </p>
            <p className="mt-2 text-center font-body text-sm text-terre-light/90">
              Sur place · À emporter
            </p>
          </div>
          <div className="absolute bottom-0 right-0 z-[1] w-[88%] rounded-2xl bg-terre-pale p-10 shadow-lg md:w-[85%]">
            <p className="text-center text-7xl" aria-hidden>
              🥐
            </p>
            <p className="mt-4 text-center font-display text-2xl italic text-brun">
              Viennoiseries & desserts
            </p>
            <p className="mt-2 text-center font-body text-sm text-brun-light">
              Du croissant au moelleux au chocolat
            </p>
          </div>
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-or px-5 py-3 shadow-lg">
            <p className="whitespace-nowrap font-body text-sm font-medium text-white">
              ⭐ 5/5 sur Google
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
