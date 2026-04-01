"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const links = [
  { href: "#concept", label: "Le concept" },
  { href: "#menu", label: "Notre menu" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Nous trouver" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const navClass = scrolled
    ? "bg-brun shadow-md"
    : "bg-transparent"

  const logoText = "text-chaud"
  const linkClass = scrolled
    ? "text-creme/90 hover:text-chaud"
    : "text-chaud/95 hover:text-terre-light"

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[110] transition-colors duration-300 ${navClass}`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link
          href="#"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="text-2xl" aria-hidden>
            🥣
          </span>
          <span
            className={`font-display text-xl font-semibold italic tracking-tight md:text-2xl ${logoText}`}
          >
            Au P&apos;tit Creux
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`font-body text-sm font-medium transition-colors ${linkClass}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="tel:0458283328"
            className="inline-flex items-center rounded-lg bg-terre px-4 py-2.5 font-body text-sm font-medium text-white transition-colors hover:bg-terre-light"
          >
            📞 Nous appeler
          </a>
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 text-chaud md:hidden"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="h-0.5 w-6 bg-current" />
          <span className="h-0.5 w-6 bg-current" />
          <span className="h-0.5 w-6 bg-current" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col bg-brun pt-24 md:hidden"
          >
            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-6 overflow-y-auto px-8 pb-12"
            >
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-display text-3xl italic text-creme"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="tel:0458283328"
                  className="mt-4 inline-flex rounded-lg bg-terre px-6 py-4 font-body text-lg font-medium text-white"
                  onClick={() => setOpen(false)}
                >
                  📞 Nous appeler
                </a>
              </li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
