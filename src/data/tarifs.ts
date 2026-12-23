/**
 * Source unique des tarifs officiels de DALIA & JESS (CHF).
 * Reproduits à l'identique des tarifs de référence.
 */

export interface TarifItem {
  name: string;
  price: string;
}

export interface TarifGroup {
  id: string;
  title: string;
  items: TarifItem[];
}

export interface MassageItem {
  id: string;
  title: string;
  motif: 'peony' | 'lotus';
  durations: { duration: string; price: string }[];
}

/* ── BEAUTÉ DES MAINS ── */
export const MANUCURE_GROUPS: TarifGroup[] = [
  {
    id: 'pose-remplissage',
    title: 'Pose et remplissage',
    items: [
      { name: 'Pose complète simple', price: '90.–' },
      { name: 'Pose complète extraverti', price: '100.–' },
      { name: 'Remplissage simple couleur', price: '60.–' },
      { name: 'Remplissage extraverti', price: '70.–' },
    ],
  },
  {
    id: 'options-reparations',
    title: 'Options et réparations',
    items: [
      { name: 'French / Babyboomer', price: '+20.–' },
      { name: 'Nail Art', price: '3.– / ongle' },
      { name: 'Ongle cassé', price: '5.– / ongle' },
    ],
  },
  {
    id: 'manucure-semi-permanent',
    title: 'Manucure et semi-permanent',
    items: [
      { name: 'Semi-permanent mains', price: '50.–' },
      { name: 'Dépose de gel / Semi-permanent', price: '20.–' },
      { name: 'Manicure simple', price: '30.–' },
      { name: 'Manicure + vernis', price: '40.–' },
      { name: 'Manicure russe', price: '60.–' },
    ],
  },
];

/* ── BEAUTÉ DES PIEDS ── */
export const PEDICURE_ITEMS: TarifItem[] = [
  { name: 'Pieds simple', price: '30.–' },
  { name: 'Pieds semi-permanent', price: '50.–' },
  { name: 'Pieds gel', price: '65.–' },
  { name: 'Pédicure + semi-permanent', price: '80.–' },
  { name: 'Pédicure + gel', price: '95.–' },
];

/* ── MASSAGES ── */
export const MASSAGES_LIST: MassageItem[] = [
  {
    id: 'massage-relaxant',
    title: 'Massage relaxant',
    motif: 'peony',
    durations: [
      { duration: '60 min', price: '100.–' },
      { duration: '90 min', price: '150.–' },
    ],
  },
  {
    id: 'massage-reboutage',
    title: 'Massage reboutage',
    motif: 'lotus',
    durations: [
      { duration: '30 min', price: '100.–' },
      { duration: '60 min', price: '150.–' },
    ],
  },
];

/* ── ÉPILATION À LA CIRE — FEMME ── */
export const CIRE_FEMME_GROUPS: TarifGroup[] = [
  {
    id: 'femme-visage',
    title: 'Visage',
    items: [
      { name: 'Sourcils', price: '15.–' },
      { name: 'Lèvre', price: '15.–' },
      { name: 'Menton', price: '15.–' },
      { name: 'Sourcils + lèvre', price: '25.–' },
      { name: 'Sourcils + menton', price: '25.–' },
      { name: 'Sourcils + lèvre + menton', price: '40.–' },
      { name: 'Visage complet', price: '55.–' },
    ],
  },
  {
    id: 'femme-corps',
    title: 'Corps',
    items: [
      { name: 'Aisselles', price: '20.–' },
      { name: 'Bras', price: '35.–' },
    ],
  },
  {
    id: 'femme-bikini',
    title: 'Bikini',
    items: [
      { name: 'Bikini simple', price: '20.–' },
      { name: 'Bikini brésilien', price: '30.–' },
      { name: 'Bikini intégral', price: '40.–' },
    ],
  },
  {
    id: 'femme-jambes',
    title: 'Jambes',
    items: [
      { name: 'Demi-jambes', price: '40.–' },
      { name: 'Jambes complètes', price: '80.–' },
    ],
  },
  {
    id: 'femme-formules',
    title: 'Formules',
    items: [
      { name: 'Bikini simple + aisselles', price: '35.–' },
      { name: 'Bikini brésilien + aisselles', price: '45.–' },
      { name: 'Bikini intégral + aisselles', price: '55.–' },
      { name: 'Demi-jambes + aisselles', price: '55.–' },
      { name: 'Demi-jambes + bikini simple', price: '55.–' },
      { name: 'Demi-jambes + bikini brésilien', price: '65.–' },
      { name: 'Demi-jambes + bikini intégral', price: '75.–' },
      { name: 'Demi-jambes + bikini simple + aisselles', price: '70.–' },
      { name: 'Demi-jambes + bikini brésilien + aisselles', price: '80.–' },
      { name: 'Demi-jambes + bikini intégral + aisselles', price: '90.–' },
      { name: 'Jambes complètes + aisselles', price: '70.–' },
      { name: 'Jambes complètes + bikini simple', price: '70.–' },
      { name: 'Jambes complètes + bikini brésilien', price: '95.–' },
      { name: 'Jambes complètes + bikini intégral', price: '105.–' },
    ],
  },
];

/* ── ÉPILATION À LA CIRE — HOMME ── */
export const CIRE_HOMME_GROUPS: TarifGroup[] = [
  {
    id: 'homme-visage',
    title: 'Visage',
    items: [{ name: 'Sourcils', price: '25.–' }],
  },
  {
    id: 'homme-corps',
    title: 'Corps',
    items: [
      { name: 'Aisselles', price: '30.–' },
      { name: 'Torse', price: '35.–' },
      { name: 'Ventre', price: '35.–' },
      { name: 'Dos', price: '40.–' },
      { name: 'Bras', price: '45.–' },
    ],
  },
  {
    id: 'homme-jambes',
    title: 'Jambes',
    items: [
      { name: 'Demi-jambes', price: '70.–' },
      { name: 'Jambes complètes', price: '100.–' },
    ],
  },
  {
    id: 'homme-formules',
    title: 'Formules',
    items: [
      { name: 'Ventre + torse', price: '60.–' },
      { name: 'Dos + épaules', price: '60.–' },
      { name: 'Dos + épaules + torse + ventre', price: '125.–' },
    ],
  },
];

/* ── ÉPILATION AU FIL (THREADING) ── */
export const EPILATION_FIL_ITEMS: TarifItem[] = [
  { name: 'Dessin des sourcils (première fois)', price: '15.–' },
  { name: 'Sourcils', price: '25.–' },
  { name: 'Lèvre supérieure', price: '24.–' },
  { name: 'Menton', price: '24.–' },
  { name: 'Visage complet (sourcils inclus)', price: '85.–' },
  { name: 'Contour du visage (joues, lèvres, menton, front)', price: '50.–' },
];
