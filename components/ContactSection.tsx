"use client"

import { motion } from "framer-motion"
import {
  ADDRESS,
  PHONE,
  PHONE_DISPLAY,
  HOURS_FULL,
} from "@/lib/constants"

const mapsUrl =
  "https://maps.google.com/?q=12+Cours+de+Verdun+Bourg-en-Bresse"

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-chaud py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-terre">
            Accès
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold text-brun">
            Nous trouver
          </h2>
          <p className="mt-4 font-body text-muted">
            Au cœur de Bourg, cours de Verdun — sandwichs, soupes et douceurs du
            jour dans une ambiance conviviale.
          </p>

          <ul className="mt-10 space-y-6">
            <li className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-terre-pale text-xl">
                📍
              </span>
              <div>
                <p className="font-body text-xs font-medium uppercase tracking-wider text-muted">
                  Adresse
                </p>
                <p className="font-body text-brun">{ADDRESS}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-terre-pale text-xl">
                📞
              </span>
              <div>
                <p className="font-body text-xs font-medium uppercase tracking-wider text-muted">
                  Téléphone
                </p>
                <a
                  href={`tel:${PHONE}`}
                  className="font-body font-medium text-brun hover:text-terre"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-terre-pale text-xl">
                🕐
              </span>
              <div>
                <p className="font-body text-xs font-medium uppercase tracking-wider text-muted">
                  Horaires
                </p>
                <p className="font-body text-brun">
                  Ouvert jusqu&apos;à 18h · Lun–Sam
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-10 overflow-hidden rounded-xl border border-creme-deep bg-creme-dark">
            <div className="flex h-[220px] flex-col items-center justify-center px-6 text-center">
              <span className="text-5xl" aria-hidden>
                📍
              </span>
              <p className="mt-4 font-display text-lg text-brun">
                12, cours de Verdun
                <br />
                01000 Bourg-en-Bresse
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-lg bg-brun px-6 py-2.5 font-body text-sm font-medium text-creme transition-colors hover:bg-brun-mid"
              >
                Ouvrir dans Maps
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="rounded-xl bg-brun p-8 md:p-10"
        >
          <h3 className="font-display text-2xl text-creme">
            Venez nous rendre visite
          </h3>
          <p className="mt-4 font-body text-creme/60">{ADDRESS}</p>
          <p className="mt-2 font-body text-creme/60">{HOURS_FULL}</p>
          <div className="my-8 h-px bg-white/10" />
          <h3 className="font-display text-xl text-terre-light">
            Une question ? Appelez-nous
          </h3>
          <a
            href={`tel:${PHONE}`}
            className="mt-4 block font-display text-3xl text-creme hover:text-terre-light"
          >
            {PHONE_DISPLAY}
          </a>
          <a
            href={`tel:${PHONE}`}
            className="mt-8 inline-flex w-full justify-center rounded-lg bg-terre py-3.5 font-body font-medium text-white transition-colors hover:bg-terre-light md:w-auto md:px-10"
          >
            Appeler maintenant
          </a>
        </motion.div>
      </div>
    </section>
  )
}
