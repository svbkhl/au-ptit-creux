import Link from "next/link"
import { ADDRESS } from "@/lib/constants"

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-brun py-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 md:gap-8 md:px-6">
        <div>
          <p className="font-display text-2xl italic text-creme">Au P&apos;tit Creux</p>
          <p className="mt-2 font-body text-sm font-light text-terre-light">
            Sandwicherie · Fait maison · Bourg-en-Bresse
          </p>
        </div>
        <nav aria-label="Informations légales" className="flex items-start md:items-center">
          <Link
            href="/politique-de-confidentialite"
            className="font-body text-sm text-creme/70 underline-offset-4 transition-colors hover:text-chaud hover:underline"
          >
            Politique de confidentialité
          </Link>
        </nav>
        <div className="font-body text-sm text-creme/60">
          <p>{ADDRESS}</p>
          <p className="mt-6 text-creme/50">
            © {new Date().getFullYear()} Au P&apos;tit Creux · 5/5 sur Google ⭐
          </p>
        </div>
      </div>
    </footer>
  )
}
