export const PHONE = "0458283328"
export const PHONE_DISPLAY = "04 58 28 33 28"
/** Adresse — article presse & enseigne */
export const ADDRESS = "12, cours de Verdun, 01000 Bourg-en-Bresse"
export const HOURS_FULL = "Lun – Sam · Ouvert jusqu'à 18h"
export const HOURS_SHORT = "Jusqu'à 18h"
export const GOOGLE_SCORE = "5/5"

export const OWNERS = "Séverine & Emmanuel Balmas"

/** Tarifs indicatifs (article mars 2026) */
export const PRICE_CROISSANT = "1,20 €"
export const PRICE_FORMULE_PLAT_BOISSON = "10 €"
export const PRICE_EXAMPLE_SANDWICH = "6 €"

export type CarteItem = {
  id: string
  nom: string
  description: string
  emoji: string
  tag: string
  featured: boolean
}

/** Sandwichs, paninis, croques, salades — gamme article */
export const SANDWICHES: CarteItem[] = [
  {
    id: "poulet-mayo",
    nom: "Sandwich poulet mayonnaise",
    description:
      "Exemple parmi notre carte : garnitures fraîches, pain du jour, le tout préparé sous vos yeux.",
    emoji: "🥪",
    tag: `Exemple · ${PRICE_EXAMPLE_SANDWICH}`,
    featured: true,
  },
  {
    id: "paninis-croques",
    nom: "Paninis & croque-monsieur",
    description:
      "Grillés à la demande, recettes généreuses — parfaits pour un déjeuner rapide et savoureux.",
    emoji: "🥖",
    tag: "Sur place · À emporter",
    featured: false,
  },
  {
    id: "salades",
    nom: "Salades composées",
    description:
      "Fraîcheur du jour, produits de saison pour une pause légère et équilibrée.",
    emoji: "🥗",
    tag: "Saison",
    featured: false,
  },
  {
    id: "sandwichs-varies",
    nom: "Sandwichs & formules",
    description:
      "Toute une gamme de sandwichs composés : il y en a pour tous les goûts, du petit creux au grand appétit.",
    emoji: "🍞",
    tag: "Carte variée",
    featured: false,
  },
]

export const SOUPES: CarteItem[] = [
  {
    id: "soupe-du-jour",
    nom: "Soupe du jour",
    description:
      "Recette du moment préparée le matin avec des légumes frais de saison. Change chaque jour.",
    emoji: "🥣",
    tag: "Fait maison · Change chaque jour",
    featured: true,
  },
  {
    id: "veloute-courge",
    nom: "Velouté de courge & noix de muscade",
    description:
      "Doux, crémeux et légèrement épicé. Un classique réconfortant de la maison.",
    emoji: "🎃",
    tag: "Recette maison",
    featured: false,
  },
  {
    id: "soupe-tomate",
    nom: "Soupe tomate & basilic",
    description:
      "Tomates mûries, basilic frais, une touche de crème. Simple et parfaite.",
    emoji: "🍅",
    tag: "Recette maison",
    featured: false,
  },
  {
    id: "minestrone",
    nom: "Minestrone de légumes",
    description:
      "Généreuse, parfumée, pleine de légumes. La soupe qui nourrit vraiment.",
    emoji: "🥕",
    tag: "Recette maison",
    featured: false,
  },
]

/** Viennoiseries + desserts — article */
export const SUCRE: CarteItem[] = [
  {
    id: "viennoiseries",
    nom: "Viennoiseries du matin",
    description:
      "Croissants, pains au chocolat et autres douceurs — idéal avec un café pour bien commencer la journée.",
    emoji: "🥐",
    tag: `Dès ${PRICE_CROISSANT}`,
    featured: true,
  },
  {
    id: "moelleux",
    nom: "Moelleux au chocolat",
    description:
      "Cœur coulant, cacao intense. Servi tiède avec une touche de crème.",
    emoji: "🍫",
    tag: "Fait maison",
    featured: false,
  },
  {
    id: "tarte-saison",
    nom: "Tarte du moment",
    description:
      "Recette qui change selon les fruits de saison. Pâte maison, toujours.",
    emoji: "🥧",
    tag: "Recette du moment",
    featured: false,
  },
  {
    id: "creme-caramel",
    nom: "Crème caramel maison",
    description:
      "La vraie, l'authentique. Fondante, dorée, réconfortante.",
    emoji: "🍮",
    tag: "Fait maison",
    featured: false,
  },
]

export const PLATS: CarteItem[] = [
  {
    id: "plat-jour",
    nom: "Plat du jour",
    description:
      "Préparé chaque matin selon les arrivages et l'inspiration du chef. Demandez à l'accueil.",
    emoji: "🍽️",
    tag: "Change chaque jour",
    featured: false,
  },
]

export const REVIEWS = [
  {
    initials: "LC",
    name: "Lucie C.",
    date: "Il y a 1 semaine",
    text: "Sandwicherie au top : la soupe maison est exceptionnelle et les sandwichs sont frais et copieux. Une adresse à retenir à Bourg-en-Bresse !",
  },
  {
    initials: "MG",
    name: "Marc G.",
    date: "Il y a 2 semaines",
    text: "Le moelleux au chocolat est divin. La soupe du jour change à chaque visite — on ne se lasse pas. Accueil chaleureux comme à la maison.",
  },
  {
    initials: "SF",
    name: "Sandrine F.",
    date: "Il y a 1 mois",
    text: "Enfin une sandwicherie où tout est fait avec soin ! Paninis croustillants, salades fraîches, prix honnêtes. Je recommande à tous mes collègues.",
  },
]

export const VALEURS = [
  { icon: "🥪", label: "Sandwicherie artisanale" },
  { icon: "🏡", label: "Fait maison & frais" },
  { icon: "🔄", label: "Carte qui évolue" },
  { icon: "🌿", label: "Produits de qualité" },
  { icon: "⚡", label: "Service rapide" },
  { icon: "⭐", label: "5/5 sur Google" },
]
