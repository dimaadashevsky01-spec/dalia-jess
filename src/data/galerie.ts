/**
 * Inventaire unique des photographies de l'institut (public/images/).
 * Règle absolue : chaque fichier est utilisé dans UNE SEULE section du site.
 */

export interface ImageAsset {
  src: string;
  webpSrcSet?: string;
  width: number;
  height: number;
  maxDisplayWidth: number;
  objectPosition: string;
  alt: string;
  section: string;
}

export const PHOTOS = {
  /** 1/6 — Utilisée uniquement dans #accueil (fichier original pleine résolution) */
  salon: {
    src: '/images/institut-salon.jpg',
    width: 1182,
    height: 2094,
    maxDisplayWidth: 340,
    objectPosition: '50% 42%',
    alt: "Intérieur de l'institut Dalia & Jess à Puidoux avec le poste de manucure, le mobilier blanc et le podium en bois clair",
    section: 'accueil',
  },
  /** 2/6 — Utilisée uniquement dans #manucure (fichier original pleine résolution) */
  frenchFlocons: {
    src: '/images/ongles-french-flocons.jpg',
    width: 1002,
    height: 1773,
    maxDisplayWidth: 280,
    objectPosition: '50% 58%',
    alt: 'Pose complète french blanche pailletée avec fins motifs de flocons réalisée chez Dalia & Jess',
    section: 'manucure',
  },
  /** 3/6 — Utilisée uniquement dans #galerie (fichier original pleine résolution) */
  frenchRose: {
    src: '/images/ongles-french-rose.jpg',
    width: 870,
    height: 624,
    maxDisplayWidth: 340,
    objectPosition: '50% 50%',
    alt: 'French rose nacrée sur ongles longs en amande, main ornée de bracelets argenté et doré',
    section: 'galerie',
  },
  /** 4/6 — Utilisée uniquement dans #avant-apres (Ongles, fichier original pleine résolution) */
  onglesAvantApres: {
    src: '/images/ongles-avant-apres.jpg',
    width: 1128,
    height: 1122,
    maxDisplayWidth: 400,
    objectPosition: '50% 50%',
    alt: "Montage avant et après manucure Dalia & Jess Onglerie : des ongles naturels à une pose rose avec french bordeaux et motif floral",
    section: 'avant-apres',
  },
  /** 5/6 — Utilisée uniquement dans #avant-apres (Sourcils Avant, fichier original pleine résolution) */
  sourcilsAvant: {
    src: '/images/sourcils-avant.jpg',
    width: 768,
    height: 1080,
    maxDisplayWidth: 270,
    objectPosition: '50% 10%',
    alt: "Photo avant soin des sourcils, avec la mention Avant incrustée en haut de l'image",
    section: 'avant-apres',
  },
  /** 6/8 — Utilisée dans #avant-apres (Sourcils Après) et #galerie (version propre de IMG_3890) */
  sourcilsApres: {
    src: '/images/sourcils-apres.jpg',
    width: 768,
    height: 1080,
    maxDisplayWidth: 270,
    objectPosition: '50% 10%',
    alt: "Photo après soin des sourcils, avec la mention Après incrustée en haut de l'image",
    section: 'avant-apres',
  },
  /** 7/8 — Nouvelle photo réelle : espace accueil & attente (IMG_3893) */
  salonAttente: {
    src: '/assets/aistudio/IMG_3893_f7adda2b.jpg',
    width: 898,
    height: 1861,
    maxDisplayWidth: 340,
    objectPosition: '50% 62%',
    alt: "Espace accueil et attente de l'institut Dalia & Jess à Puidoux avec fauteuils beiges, éclairage chaleureux et décoration de saison",
    section: 'galerie',
  },
  /** 8/8 — Nouvelle photo réelle : babyboomer & nail art (IMG_3898) */
  onglesNailArt: {
    src: '/assets/aistudio/IMG_3898_8ba305bd.jpg',
    width: 1169,
    height: 1939,
    maxDisplayWidth: 360,
    objectPosition: '50% 50%',
    alt: 'Réalisations manucure Dalia & Jess : pose babyboomer blanche, motifs floraux strassés et nail art bleu et rose',
    section: 'galerie',
  },
  /** Galerie — Stilettos bleu nuit & chrome (IMG_3902 recadrée sans bandes noires) */
  stilettoChrome: {
    src: '/images/ongles-stiletto-chrome.jpg',
    width: 1170,
    height: 1862,
    maxDisplayWidth: 340,
    objectPosition: '50% 48%',
    alt: 'Pose stiletto avec french bleu nuit métallisé et effet chrome texturé réalisée chez Dalia & Jess',
    section: 'galerie',
  },
  /** Galerie — French violette pailletée & coquillage (IMG_3904) */
  nailArtCoquillage: {
    src: '/assets/aistudio/IMG_3904_df0ebd52.jpg',
    width: 1169,
    height: 1152,
    maxDisplayWidth: 340,
    objectPosition: '50% 62%',
    alt: 'Manucure en amande avec french violette pailletée, relief coquillage nacré et strass',
    section: 'galerie',
  },
  /** Galerie — French mains & pieds assortie (IMG_3906) */
  frenchMainsPieds: {
    src: '/assets/aistudio/IMG_3906_6e92af69.jpg',
    width: 1168,
    height: 1529,
    maxDisplayWidth: 340,
    objectPosition: '50% 52%',
    alt: 'French blanche classique assortie sur les mains et les pieds réalisée chez Dalia & Jess',
    section: 'galerie',
  },
  /** Section #pedicure — Beauté des pieds (IMG_3903 recadrée sans bandes noires) */
  pedicureSoin: {
    src: '/images/pedicure-soin.jpg',
    width: 1170,
    height: 879,
    maxDisplayWidth: 420,
    objectPosition: '50% 44%',
    alt: 'Beauté des pieds avec pose de vernis rouge réalisée chez Dalia & Jess',
    section: 'pedicure',
  },
  /** Section #massages — Soin détente */
  massageSpa: {
    src: '/assets/aistudio/beauty-spa-1024x683_28d8697e.jpg',
    width: 1024,
    height: 683,
    maxDisplayWidth: 440,
    objectPosition: '50% 45%',
    alt: 'Massage relaxant du dos en institut dans une ambiance douce et fleurie',
    section: 'massages',
  },
  /** Section #cire — Épilation à la cire */
  epilationCire: {
    src: '/assets/aistudio/St-Laurent-Medico-Esthetique_Epilation-Cire_Traitement_71dd2156.jpg',
    width: 2288,
    height: 2364,
    maxDisplayWidth: 360,
    objectPosition: '50% 66%',
    alt: 'Soin d’épilation des jambes à la cire avec bande pratiqué en institut',
    section: 'cire',
  },
  /** Section #fil — Épilation au fil (threading) */
  epilationFil: {
    src: '/assets/aistudio/IMG_2758_9dd93de9.jpeg',
    width: 1080,
    height: 1080,
    maxDisplayWidth: 320,
    objectPosition: '50% 50%',
    alt: 'Épilation des sourcils au fil en gros plan avec tracé précis',
    section: 'fil',
  },
} satisfies Record<string, ImageAsset>;

export const OPTIONAL_PHOTO_PATHS = {
  logo: '/assets/aistudio/683003127_18100312819864286_4514624562325820886_n_632e28f4.jpg',
  pedicure: '/images/pedicure.jpg',
  massage: '/images/massage.jpg',
} as const;

export const AVAILABLE_OPTIONAL_IMAGES = {
  logo: false,
  pedicure: false,
  massage: false,
} as const;

export type GalleryCategory = 'ongles' | 'sourcils';

export interface GallerySingleItem {
  id: string;
  kind: 'montage';
  category: GalleryCategory;
  title: string;
  asset: ImageAsset;
}

export interface GalleryPairItem {
  id: string;
  kind: 'pair';
  category: GalleryCategory;
  title: string;
  aligned: boolean;
  before: ImageAsset;
  after: ImageAsset;
}

export type GalleryEntry = GallerySingleItem | GalleryPairItem;

/**
 * Exactement 4 cartes photographiques dans la section Galerie.
 */
export interface GalerieCard {
  id: string;
  title: string;
  asset: ImageAsset;
}

export const GALERIE_CARDS: GalerieCard[] = [
  { id: 'galerie-french-rose', title: 'French rose nacrée', asset: PHOTOS.frenchRose },
  { id: 'galerie-stiletto-chrome', title: 'Stilettos bleu nuit & chrome', asset: PHOTOS.stilettoChrome },
  { id: 'galerie-nail-art-coquillage', title: 'French violette & coquillage', asset: PHOTOS.nailArtCoquillage },
  { id: 'galerie-french-mains-pieds', title: 'French mains & pieds', asset: PHOTOS.frenchMainsPieds },
];

export const AVANT_APRES_ITEMS: GalleryEntry[] = [
  {
    id: 'ongles-transformation',
    kind: 'montage',
    category: 'ongles',
    title: 'Ongles',
    asset: PHOTOS.onglesAvantApres,
  },
  {
    id: 'sourcils-transformation',
    kind: 'pair',
    category: 'sourcils',
    title: 'Sourcils',
    aligned: false, // Cadrages légèrement différents : affichage côte à côte sans curseur
    before: PHOTOS.sourcilsAvant,
    after: PHOTOS.sourcilsApres,
  },
];
