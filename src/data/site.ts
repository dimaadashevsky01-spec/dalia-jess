/**
 * Coordonnées officielles et navigation d'ancrage du site scrollable DALIA & JESS.
 * Domaine à mettre à jour lors de la mise en ligne (identique dans public/robots.txt et public/sitemap.xml).
 */
export const SITE_DOMAIN = 'https://dalia-et-jess.ch';

export const SITE_INFO = {
  brand: 'DALIA & JESS',
  tagline: 'Institut de Beauté & Massage',
  fullName: 'DALIA & JESS — Institut de Beauté & Massage',
  address: {
    street: 'Route de Sous-la-Ville 10',
    postalCode: '1070',
    city: 'Puidoux',
    region: 'Lavaux',
    country: 'Suisse',
    full: 'Route de Sous-la-Ville 10, 1070 Puidoux, Suisse',
    short: 'Route de Sous-la-Ville 10, 1070 Puidoux',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Route+de+Sous-la-Ville+10,1070+Puidoux',
    embedUrl:
      'https://www.google.com/maps?q=Route+de+Sous-la-Ville+10,1070+Puidoux&output=embed',
  },
  phones: {
    nailsAndThread: {
      display: '079 752 20 27',
      href: 'tel:+41797522027',
      specialties: 'Onglerie, pédicure, épilation au fil (threading)',
      shortLabel: 'Ongles & fil',
    },
    massageAndWax: {
      display: '079 816 08 34',
      href: 'tel:+41798160834',
      specialties: 'Massages, épilation à la cire',
      shortLabel: 'Massages & cire',
    },
  },
} as const;

export const SECTION_LINKS = [
  { href: '#accueil', id: 'accueil', label: 'Accueil' },
  { href: '#manucure', id: 'manucure', label: 'Manucure' },
  { href: '#pedicure', id: 'pedicure', label: 'Pédicure' },
  { href: '#massages', id: 'massages', label: 'Massages' },
  { href: '#cire', id: 'cire', label: 'Cire' },
  { href: '#fil', id: 'fil', label: 'Fil' },
  { href: '#galerie', id: 'galerie', label: 'Galerie' },
  { href: '#avant-apres', id: 'avant-apres', label: 'Avant / Après' },
  { href: '#contact', id: 'contact', label: 'Contact' },
] as const;

export const HEADER_LINKS = [
  { href: '#accueil', id: 'accueil', label: 'Accueil' },
  { href: '#prestations', id: 'prestations', label: 'Prestations' },
  { href: '#massages', id: 'massages', label: 'Massages' },
  { href: '#cire', id: 'cire', label: 'Épilation' },
  { href: '#galerie', id: 'galerie', label: 'Galerie' },
  { href: '#avant-apres', id: 'avant-apres', label: 'Avant / Après' },
  { href: '#contact', id: 'contact', label: 'Contact' },
] as const;

export const QUICK_OVERVIEW = [
  { label: 'Beauté des mains', href: '#manucure' },
  { label: 'Beauté des pieds', href: '#pedicure' },
  { label: 'Massages', href: '#massages' },
  { label: 'Épilation à la cire', href: '#cire' },
  { label: 'Épilation au fil', href: '#fil' },
] as const;
