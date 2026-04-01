import type { Metadata } from "next"
import { Fraunces, DM_Sans } from "next/font/google"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500"],
})

export const metadata: Metadata = {
  title:
    "Au P'tit Creux – Sandwicherie & fait maison à Bourg-en-Bresse",
  description:
    "Sandwicherie Au P'tit Creux : sandwichs, paninis, salades, soupes maison, viennoiseries et desserts au 12 cours de Verdun à Bourg. Séverine & Emmanuel Balmas · 04 58 28 33 28.",
  keywords: [
    "sandwicherie",
    "sandwich Bourg-en-Bresse",
    "panini",
    "soupe maison",
    "restauration rapide",
    "Bourg-en-Bresse",
    "fait maison",
    "déjeuner",
    "viennoiseries",
  ],
  openGraph: {
    title: "Au P'tit Creux – Sandwicherie à Bourg-en-Bresse",
    description:
      "Sandwichs, soupes maison, viennoiseries & desserts · 12 cours de Verdun",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${dmSans.variable}`}
    >
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
