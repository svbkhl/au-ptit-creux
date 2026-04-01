"use client"

import { motion } from "framer-motion"
import { REVIEWS } from "@/lib/constants"

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const ease = [0.22, 1, 0.36, 1] as const

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
}

export default function ReviewsSection() {
  return (
    <section
      id="avis"
      className="relative scroll-mt-24 overflow-hidden bg-brun-mid py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]" aria-hidden>
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="bowl-pattern"
              x="0"
              y="0"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <text
                x="28"
                y="36"
                textAnchor="middle"
                fontSize="28"
                fill="currentColor"
                className="text-chaud"
              >
                🥣
              </text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bowl-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-creme-dark">
            Témoignages
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold text-creme">
            Ils ont adoré
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-creme/50">
            La parole à ceux qui ont testé la sandwicherie et les soupes maison.
          </p>
        </div>

        <div className="mx-auto mt-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-5 py-2.5">
            <span className="text-or">★★★★★</span>
            <span className="font-body text-sm text-creme/90">
              5/5 · Avis Google vérifiés
            </span>
          </div>
        </div>

        <motion.ul
          className="mt-14 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={container}
        >
          {REVIEWS.map((r) => (
            <motion.li key={r.name} variants={item}>
              <article className="group h-full rounded-xl border border-white/10 bg-white/[0.06] p-6 transition-colors hover:border-terre/30 hover:bg-white/10 md:p-8">
                <p
                  className="font-display text-[3.5rem] leading-none text-terre-light/50"
                  aria-hidden
                >
                  &ldquo;
                </p>
                <p className="-mt-2 font-display text-lg italic leading-relaxed text-white/70">
                  {r.text}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-terre font-body text-sm font-semibold text-white">
                    {r.initials}
                  </span>
                  <div>
                    <p className="font-body font-medium text-white">{r.name}</p>
                    <p className="font-body text-sm text-white/35">{r.date}</p>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
