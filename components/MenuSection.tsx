"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  SANDWICHES,
  SOUPES,
  SUCRE,
  PLATS,
  PHONE,
  PHONE_DISPLAY,
  PRICE_CROISSANT,
  PRICE_FORMULE_PLAT_BOISSON,
  type CarteItem,
} from "@/lib/constants"

type Tab = "sandwiches" | "soupes" | "sucre" | "plats"

const cardHover = {
  y: -3,
  boxShadow: "0 12px 32px rgba(61, 35, 20, 0.12)",
}

const tabs: { id: Tab; label: string }[] = [
  { id: "plats", label: "🍽️ Plats & formules" },
  { id: "sandwiches", label: "🥪 Sandwichs & salades" },
  { id: "soupes", label: "🥣 Soupes maison" },
  { id: "sucre", label: "🥐 Sucré & viennoiseries" },
]

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<Tab>("plats")

  return (
    <section id="menu" className="scroll-mt-24 bg-creme-dark py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-terre">
            Notre carte
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold text-brun">
            De la viennoiserie au plat du jour
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-muted">
            Sandwichs, paninis, croque-monsieur, salades, soupes maison,
            viennoiseries et desserts — une gamme complète pour votre pause
            gourmande à Bourg.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap justify-center gap-2 md:gap-3"
          role="tablist"
          aria-label="Catégories du menu"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTab === t.id}
              className={`rounded-full px-4 py-2.5 font-body text-sm font-medium transition-colors md:px-6 md:py-3 md:text-base ${
                activeTab === t.id
                  ? "bg-brun text-creme"
                  : "bg-creme-deep text-muted hover:bg-brun/10"
              }`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-12">
          {activeTab === "sandwiches" && (
            <MenuGrid
              featured={SANDWICHES.find((s) => s.featured)!}
              items={SANDWICHES.filter((s) => !s.featured)}
            />
          )}
          {activeTab === "soupes" && (
            <MenuGrid
              featured={SOUPES.find((s) => s.featured)!}
              items={SOUPES.filter((s) => !s.featured)}
            />
          )}
          {activeTab === "sucre" && (
            <MenuGrid
              featured={SUCRE.find((s) => s.featured)!}
              items={SUCRE.filter((s) => !s.featured)}
            />
          )}
          {activeTab === "plats" && <PlatsFormules />}
        </div>

        <div className="mt-16 rounded-2xl bg-brun px-6 py-10 text-center md:px-12">
          <p className="font-display text-xl italic text-creme md:text-2xl">
            La carte évolue selon les saisons. Revenez souvent !
          </p>
          <a
            href={`tel:${PHONE}`}
            className="mt-6 inline-flex rounded-lg bg-terre px-8 py-3 font-body font-medium text-white transition-colors hover:bg-terre-light"
          >
            Nous appeler pour le menu du jour
          </a>
        </div>
      </div>
    </section>
  )
}

function MenuGrid({
  featured,
  items,
}: {
  featured: CarteItem
  items: CarteItem[]
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <motion.article
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={cardHover}
        className="md:col-span-2 rounded-2xl bg-brun p-8 shadow-lg md:p-10"
      >
        <span className="inline-block rounded-full bg-terre-light/20 px-3 py-1 font-body text-xs font-medium text-terre-light">
          ⭐ Incontournable
        </span>
        <p className="mt-4 text-6xl md:text-7xl" aria-hidden>
          {featured.emoji}
        </p>
        <h3 className="mt-4 font-display text-3xl font-semibold text-creme md:text-4xl">
          {featured.nom}
        </h3>
        <p className="mt-3 max-w-2xl font-body text-creme/65">{featured.description}</p>
        <span className="mt-5 inline-block rounded-full bg-terre-light/25 px-4 py-1.5 font-body text-sm text-terre-light">
          {featured.tag}
        </span>
      </motion.article>

      {items.map((item) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={cardHover}
          className="rounded-2xl border border-creme-deep bg-chaud p-6 shadow-sm md:p-8"
        >
          <p className="text-5xl" aria-hidden>
            {item.emoji}
          </p>
          <h3 className="mt-4 font-display text-xl font-semibold text-brun">
            {item.nom}
          </h3>
          <p className="mt-2 font-body text-sm text-muted">{item.description}</p>
          <span className="mt-4 inline-block rounded-full bg-terre-pale px-3 py-1 font-body text-xs text-terre">
            {item.tag}
          </span>
        </motion.article>
      ))}
    </div>
  )
}

function PlatsFormules() {
  const plat = PLATS[0]
  return (
    <div className="mx-auto max-w-2xl space-y-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={cardHover}
        className="rounded-2xl border border-creme-deep bg-chaud p-8 shadow-sm"
      >
        <p className="text-5xl" aria-hidden>
          {plat.emoji}
        </p>
        <h3 className="mt-4 font-display text-2xl font-semibold text-brun">
          {plat.nom}
        </h3>
        <p className="mt-3 font-body text-muted">{plat.description}</p>
        <span className="mt-4 inline-block rounded-full bg-terre-pale px-3 py-1 font-body text-xs text-terre">
          {plat.tag}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="rounded-2xl bg-brun p-8 text-creme shadow-lg"
      >
        <p className="font-display text-2xl italic text-terre-light">
          Formule du moment
        </p>
        <p className="mt-3 font-body text-lg text-creme/85">
          Plat du jour <span className="text-terre-light">+ boisson</span>
        </p>
        <p className="mt-4 font-display text-4xl font-semibold text-chaud">
          {PRICE_FORMULE_PLAT_BOISSON}
        </p>
        <p className="mt-2 font-body text-sm text-creme/50">
          Tarif indicatif — demandez à l&apos;accueil
        </p>
      </motion.div>

      <p className="font-body text-muted">
        Les tarifs sur la carte vont du croissant à{" "}
        <strong className="font-medium text-brun">{PRICE_CROISSANT}</strong> à
        la formule plat et boisson ({PRICE_FORMULE_PLAT_BOISSON}). Le plat du
        jour change chaque matin — appelez-nous ou passez à l&apos;accueil !
      </p>
      <a
        href={`tel:${PHONE}`}
        className="inline-flex rounded-lg bg-terre px-8 py-3 font-body font-medium text-white transition-colors hover:bg-terre-light"
      >
        📞 {PHONE_DISPLAY}
      </a>
    </div>
  )
}
