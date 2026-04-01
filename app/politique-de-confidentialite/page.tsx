import type { Metadata } from "next"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { ADDRESS, PHONE_DISPLAY } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Politique de confidentialité – Au P'tit Creux",
  description:
    "Politique de confidentialité et protection des données personnelles du site Au P'tit Creux.",
}

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-chaud pt-24">
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-24">
        <p className="font-body text-sm text-terre">
          <Link href="/" className="hover:underline">
            ← Retour à l&apos;accueil
          </Link>
        </p>
        <h1 className="mt-8 font-display text-3xl font-semibold text-brun md:text-4xl">
          Politique de confidentialité
        </h1>
        <p className="mt-4 font-body text-muted">
          Dernière mise à jour : avril 2026
        </p>

        <div className="mt-12 space-y-8 font-body text-text/90">
          <section>
            <h2 className="font-display text-xl font-semibold text-brun">
              Responsable du traitement
            </h2>
            <p className="mt-3 leading-relaxed">
              Le site « Au P&apos;tit Creux » est édité dans un objectif
              d&apos;information sur l&apos;établissement. Pour toute question
              relative à vos données : {ADDRESS}, tél. {PHONE_DISPLAY}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brun">
              Données collectées
            </h2>
            <p className="mt-3 leading-relaxed">
              Ce site vitrine statique ne propose pas de formulaire
              d&apos;inscription ni de compte utilisateur. Aucune donnée
              personnelle n&apos;est collectée directement via des champs de
              saisie sur ce site, sauf si vous nous contactez par téléphone ou
              en personne (dans ce cas, les traitements relèvent de la gestion
              courante de l&apos;établissement).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brun">
              Cookies et mesure d&apos;audience
            </h2>
            <p className="mt-3 leading-relaxed">
              Le site peut utiliser des cookies techniques nécessaires au bon
              fonctionnement (par exemple la préférences de langue). Si des
              outils de mesure d&apos;audience sont ajoutés ultérieurement, cette
              page sera mise à jour et, le cas échéant, votre consentement sera
              demandé conformément à la réglementation.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brun">
              Liens externes
            </h2>
            <p className="mt-3 leading-relaxed">
              Des liens (par exemple vers une carte ou un service tiers) peuvent
              vous rediriger vers des sites dont la politique de confidentialité
              est indépendante de la nôtre.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-brun">
              Vos droits
            </h2>
            <p className="mt-3 leading-relaxed">
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès,
              de rectification et de suppression des données vous concernant
              lorsque des traitements ont lieu. Vous pouvez exercer ces droits
              en nous contactant aux coordonnées ci-dessus.
            </p>
          </section>
        </div>
      </div>
      </main>
      <Footer />
    </>
  )
}
