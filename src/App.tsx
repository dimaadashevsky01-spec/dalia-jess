import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, MapPin, Phone } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileCallBar } from './components/MobileCallBar';
import { PriceList } from './components/PriceList';
import { CollapsibleTarifs } from './components/CollapsibleTarifs';
import { ResponsiveImage } from './components/ResponsiveImage';
import { Reveal } from './components/Reveal';
import { Lightbox, type LightboxSlide } from './components/Lightbox';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ComparisonPair } from './components/ComparisonPair';
import {
  ArchWreath,
  BotanicalCorner,
  CornerSprig,
  FloralDivider,
  FlowerBullet,
  PeonySprig,
  TitleBotanical,
  WatermarkPeony,
} from './components/BotanicalMotifs';
import { QUICK_OVERVIEW, SITE_INFO } from './data/site';
import {
  CIRE_FEMME_GROUPS,
  CIRE_HOMME_GROUPS,
  EPILATION_FIL_ITEMS,
  MANUCURE_GROUPS,
  MASSAGES_LIST,
  PEDICURE_ITEMS,
} from './data/tarifs';
import {
  AVANT_APRES_ITEMS,
  GALERIE_CARDS,
  PHOTOS,
} from './data/galerie';

type CireTab = 'femme' | 'homme';

export default function App() {
  const [cireTab, setCireTab] = useState<CireTab>('femme');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const desktopBookingRef = useRef<HTMLDivElement | null>(null);
  const mobileBookingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!bookingOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktop = desktopBookingRef.current?.contains(target) ?? false;
      const inMobile = mobileBookingRef.current?.contains(target) ?? false;
      if (!inDesktop && !inMobile) {
        setBookingOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBookingOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [bookingOpen]);

  const femmeBase = CIRE_FEMME_GROUPS.filter((g) => g.id !== 'femme-formules');
  const femmeFormules = CIRE_FEMME_GROUPS.find((g) => g.id === 'femme-formules');
  const hommeBase = CIRE_HOMME_GROUPS.filter((g) => g.id !== 'homme-formules');
  const hommeFormules = CIRE_HOMME_GROUPS.find((g) => g.id === 'homme-formules');

  // Photos cliquables dans la visionneuse (toutes en pleine résolution, sans doublon)
  const lightboxSlides = useMemo<LightboxSlide[]>(() => {
    const slides: LightboxSlide[] = [
      { id: 'galerie-salon-attente', title: 'Espace accueil & attente', asset: PHOTOS.salonAttente },
      ...GALERIE_CARDS.map((card) => ({ id: card.id, title: card.title, asset: card.asset })),
    ];
    for (const entry of AVANT_APRES_ITEMS) {
      if (entry.kind === 'montage') {
        slides.push({
          id: entry.id,
          title: `${entry.title} — Avant / Après`,
          asset: entry.asset,
        });
      } else {
        slides.push({
          id: `${entry.id}-avant`,
          title: `${entry.title} — Avant`,
          asset: entry.before,
        });
        slides.push({
          id: `${entry.id}-apres`,
          title: `${entry.title} — Après`,
          asset: entry.after,
        });
      }
    }
    return slides;
  }, []);

  const openLightbox = (id: string) => {
    const index = lightboxSlides.findIndex((slide) => slide.id === id);
    if (index !== -1) setLightboxIndex(index);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ivoire)] text-[var(--brun)] overflow-x-clip">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--rose-fonce)] focus:text-white"
      >
        Aller au contenu principal
      </a>

      <Header />

      <main id="contenu-principal" className="flex-1 min-w-0">
        {/* ══════════════════════════════════════════════
            1. INTRODUCTION & L'INSTITUT (Photo unique : institut-salon.jpg)
           ══════════════════════════════════════════════ */}
        <section id="accueil" className="section-ivoire relative overflow-x-clip">
          <BotanicalCorner
            className="hidden sm:block absolute left-0 top-0 w-36 lg:w-44 h-auto opacity-70 pointer-events-none"
          />
          <BotanicalCorner
            className="hidden lg:block absolute right-0 bottom-0 w-36 h-auto opacity-45 rotate-180 pointer-events-none"
          />

          <div className="site-container py-5 sm:py-7 lg:py-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-7 order-1 min-w-0 space-y-3">
                <p className="surtitre">
                  Institut de Beauté &amp; Massage · Puidoux
                </p>
                <h1 className="text-[var(--brun)]">
                  La beauté, avec délicatesse
                </h1>
                <p className="text-[1rem] text-[var(--brun-doux)] max-w-[46ch] hidden lg:block">
                  Manucure, pédicure, massages et épilation à la cire ou au fil,
                  Route de Sous-la-Ville 10 à Puidoux (Lavaux).
                </p>

                {/* Bouton principal + lien discret visibles dès le premier écran */}
                <div ref={desktopBookingRef} className="hidden lg:flex flex-wrap items-center gap-6 pt-2 relative z-30">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setBookingOpen((o) => !o)}
                      aria-expanded={bookingOpen}
                      aria-haspopup="menu"
                      className="btn-quiet-primary cursor-pointer"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Appeler pour réserver</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${bookingOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {bookingOpen && (
                      <div
                        role="menu"
                        aria-label="Choisir le numéro selon la prestation"
                        className="absolute left-0 mt-2.5 w-[310px] rounded-[12px] border border-[var(--beige)] bg-[var(--ivoire)] shadow-[0_16px_36px_-14px_rgba(62,44,38,0.22)] p-2 z-50 fade-transition"
                      >
                        <a
                          role="menuitem"
                          href={SITE_INFO.phones.nailsAndThread.href}
                          onClick={() => setBookingOpen(false)}
                          className="block rounded-[8px] px-3.5 py-2.5 hover:bg-[var(--creme)] transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[0.92rem] font-medium text-[var(--brun)]">
                              Onglerie, pédicure et épilation au fil
                            </span>
                          </div>
                          <span className="block mt-0.5 text-[0.9rem] font-medium text-[var(--rose-fonce)] tabular-nums">
                            {SITE_INFO.phones.nailsAndThread.display}
                          </span>
                        </a>

                        <div className="my-1 border-t border-[var(--beige)]" aria-hidden="true" />

                        <a
                          role="menuitem"
                          href={SITE_INFO.phones.massageAndWax.href}
                          onClick={() => setBookingOpen(false)}
                          className="block rounded-[8px] px-3.5 py-2.5 hover:bg-[var(--creme)] transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[0.92rem] font-medium text-[var(--brun)]">
                              Massages et épilation à la cire
                            </span>
                          </div>
                          <span className="block mt-0.5 text-[0.9rem] font-medium text-[var(--rose-fonce)] tabular-nums">
                            {SITE_INFO.phones.massageAndWax.display}
                          </span>
                        </a>
                      </div>
                    )}
                  </div>

                  <a href="#prestations" className="link-editorial">
                    <span>Prestations</span>
                  </a>

                  <a href="#contact" className="link-editorial">
                    <span>Contact &amp; accès</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 order-2 flex justify-center lg:justify-end min-w-0">
                <div className="relative w-full max-w-[265px] sm:max-w-[295px] lg:max-w-[310px]">
                  <ArchWreath className="hidden sm:block absolute -top-3 -right-4 w-[104px] h-auto pointer-events-none z-10" />
                  <figure className="m-0">
                    <div className="arch-frame arch-double-border aspect-[4/5] max-h-[42vh] lg:max-h-[375px] bg-[var(--creme)]">
                      <ResponsiveImage
                        asset={PHOTOS.salon}
                        sizes="(max-width: 1023px) 74vw, 310px"
                        priority
                        className="block w-full h-full"
                        imgClassName="w-full h-full"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => openLightbox('galerie-salon-attente')}
                      className="hidden sm:block absolute -left-8 bottom-3 w-[94px] lg:w-[104px] aspect-[3/4] rounded-[10px] overflow-hidden border-2 border-[var(--ivoire)] shadow-[0_12px_26px_-12px_rgba(62,44,38,0.28)] bg-[var(--creme)] photo-zoom-trigger cursor-zoom-in z-20"
                      aria-label="Agrandir : Espace accueil et attente"
                    >
                      <ResponsiveImage
                        asset={PHOTOS.salonAttente}
                        sizes="110px"
                        className="block w-full h-full"
                        imgClassName="w-full h-full photo-zoom"
                      />
                    </button>
                  </figure>
                </div>
              </div>

              {/* Mobile : texte + réservation téléphonique immédiate + Contact & accès */}
              <div ref={mobileBookingRef} className="lg:hidden order-3 space-y-3 min-w-0">
                <p className="text-[0.96rem] text-[var(--brun-doux)]">
                  Manucure, pédicure, massages et épilation à la cire ou au fil,
                  Route de Sous-la-Ville 10 à Puidoux (Lavaux).
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setBookingOpen((o) => !o)}
                    aria-expanded={bookingOpen}
                    aria-haspopup="menu"
                    className="btn-quiet-primary cursor-pointer"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Appeler pour réserver</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${bookingOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <a href="#prestations" className="link-editorial">
                    <span>Prestations</span>
                  </a>
                  <a href="#contact" className="link-editorial">
                    <span>Contact &amp; accès</span>
                  </a>
                </div>

                {bookingOpen && (
                  <div
                    role="menu"
                    aria-label="Choisir le numéro selon la prestation"
                    className="rounded-[12px] border border-[var(--beige)] bg-[var(--creme)]/65 p-2 space-y-1 fade-transition"
                  >
                    <a
                      role="menuitem"
                      href={SITE_INFO.phones.nailsAndThread.href}
                      onClick={() => setBookingOpen(false)}
                      className="flex flex-col rounded-[8px] px-3 py-2.5 bg-[var(--ivoire)] border border-[var(--beige)]/70"
                    >
                      <span className="text-[0.88rem] font-medium text-[var(--brun)]">
                        Onglerie, pédicure et épilation au fil
                      </span>
                      <span className="text-[0.9rem] font-medium text-[var(--rose-fonce)] tabular-nums">
                        {SITE_INFO.phones.nailsAndThread.display}
                      </span>
                    </a>
                    <a
                      role="menuitem"
                      href={SITE_INFO.phones.massageAndWax.href}
                      onClick={() => setBookingOpen(false)}
                      className="flex flex-col rounded-[8px] px-3 py-2.5 bg-[var(--ivoire)] border border-[var(--beige)]/70"
                    >
                      <span className="text-[0.88rem] font-medium text-[var(--brun)]">
                        Massages et épilation à la cire
                      </span>
                      <span className="text-[0.9rem] font-medium text-[var(--rose-fonce)] tabular-nums">
                        {SITE_INFO.phones.massageAndWax.display}
                      </span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            2. SOMMAIRE DES PRESTATIONS (sans prix dupliqués)
           ══════════════════════════════════════════════ */}
        <section
          id="prestations"
          aria-label="Accès aux prestations"
          className="section-creme border-y border-[var(--beige)] py-4 sm:py-5"
        >
          <div className="site-container">
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2.5">
              {QUICK_OVERVIEW.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group inline-flex items-center gap-2 py-1 text-[var(--brun)] hover:text-[var(--rose-fonce)] transition-colors whitespace-nowrap"
                >
                  <FlowerBullet className="w-3.5 h-3.5 shrink-0" />
                  <span
                    className="text-[1.12rem] font-medium leading-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            3. BEAUTÉ DES MAINS / MANUCURE (Photo unique : ongles-french-flocons.jpg)
           ══════════════════════════════════════════════ */}
        <section id="manucure" className="section-ivoire section-band relative overflow-x-clip">
          <BotanicalCorner
            className="hidden lg:block absolute right-0 top-0 w-32 h-auto opacity-48 -scale-x-100 pointer-events-none"
          />
          <div className="site-container relative">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-4 min-w-0 flex justify-center lg:justify-start">
                <figure className="relative m-0 w-full max-w-[240px] sm:max-w-[260px]">
                  <ArchWreath className="hidden sm:block absolute -top-2 -right-4 w-[82px] h-auto opacity-85 pointer-events-none z-10" />
                  <div className="arch-frame arch-double-border aspect-[4/5] max-h-[320px]">
                    <ResponsiveImage
                      asset={PHOTOS.frenchFlocons}
                      sizes="(max-width: 1023px) 70vw, 260px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full"
                    />
                  </div>
                  <figcaption className="mt-2 text-[0.8rem] text-[var(--brun-doux)] text-center lg:text-left">
                    French blanche pailletée
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-8 min-w-0 space-y-3.5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <p className="surtitre">Onglerie · Puidoux</p>
                    <TitleBotanical className="w-[48px] h-auto opacity-80 shrink-0" />
                  </div>
                  <h2 className="mt-1">Beauté des mains</h2>
                  <FloralDivider className="mt-1.5 w-[155px] h-auto" />
                </div>

                <p className="text-[0.96rem] text-[var(--brun-doux)]">
                  Pose complète, remplissage, french, babyboomer, nail art, semi-permanent,
                  dépose et manucure russe.
                </p>

                <CollapsibleTarifs openLabel="Voir les tarifs manucure">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                    <PriceList
                      title={MANUCURE_GROUPS[0].title}
                      items={MANUCURE_GROUPS[0].items}
                    />
                    <PriceList
                      title={MANUCURE_GROUPS[1].title}
                      items={MANUCURE_GROUPS[1].items}
                    />
                    <div className="md:col-span-2 pt-1">
                      <PriceList
                        title={MANUCURE_GROUPS[2].title}
                        items={MANUCURE_GROUPS[2].items}
                        columns={2}
                      />
                    </div>
                  </div>
                </CollapsibleTarifs>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            4. BEAUTÉ DES PIEDS / PÉDICURE (Composition botanique line-art dédiée)
           ══════════════════════════════════════════════ */}
        <section id="pedicure" className="section-creme border-y border-[var(--beige)] section-band relative overflow-x-clip">
          <CornerSprig
            className="hidden lg:block absolute left-3 bottom-2 w-24 h-auto opacity-45 pointer-events-none"
          />
          <div className="site-container max-w-[960px] relative">
            <Reveal className="editorial-frame overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-5 min-w-0 p-4 sm:p-5 flex items-center justify-center bg-[var(--ivoire)]/75">
                  <div className="w-full aspect-[4/3] rounded-[10px] overflow-hidden border border-[var(--beige)] shadow-[var(--ombre-douce)] bg-[var(--creme)]">
                    <ResponsiveImage
                      asset={PHOTOS.pedicureSoin}
                      sizes="(max-width: 767px) 88vw, 380px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full"
                    />
                  </div>
                </div>

                <div className="relative z-[1] md:col-span-7 min-w-0 p-5 sm:p-7 flex flex-col justify-center gap-3.5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <p className="surtitre">Soin des pieds</p>
                      <TitleBotanical className="w-[46px] h-auto opacity-80 shrink-0" />
                    </div>
                    <h2 className="mt-1">Beauté des pieds</h2>
                    <FloralDivider className="mt-1.5 w-[140px] h-auto" />
                  </div>

                  <p className="text-[0.95rem] text-[var(--brun-doux)]">
                    Pieds simple, pose semi-permanent ou gel, et pédicure complète.
                  </p>

                  <CollapsibleTarifs openLabel="Voir les tarifs pédicure">
                    <PriceList items={PEDICURE_ITEMS} />
                  </CollapsibleTarifs>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            5. MASSAGES (Composition éditoriale florale — sans apparence de bouton)
           ══════════════════════════════════════════════ */}
        <section id="massages" className="section-ivoire section-band relative overflow-x-clip">
          <BotanicalCorner
            className="hidden lg:block absolute right-0 bottom-0 w-36 h-auto opacity-45 rotate-180 pointer-events-none"
          />
          <div className="site-container relative">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-5 min-w-0">
                <div className="w-full max-w-[420px] aspect-[3/2] mx-auto lg:mx-0 rounded-[12px] overflow-hidden border border-[var(--beige)] shadow-[var(--ombre-douce)] bg-[var(--creme)]">
                  <ResponsiveImage
                    asset={PHOTOS.massageSpa}
                    sizes="(max-width: 1023px) 90vw, 420px"
                    className="block w-full h-full"
                    imgClassName="w-full h-full"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0 space-y-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <p className="surtitre">Détente · Puidoux</p>
                    <TitleBotanical className="w-[46px] h-auto opacity-80 shrink-0" />
                  </div>
                  <h2 className="mt-1">Massages</h2>
                  <FloralDivider className="mt-1.5 w-[150px] h-auto" />
                </div>

                <div className="massage-editorial-grid">
                  {MASSAGES_LIST.map((massage) => (
                    <article
                      key={massage.id}
                      className="massage-editorial-item min-w-0"
                    >
                      <WatermarkPeony
                        variant={massage.motif}
                        opacity={0.14}
                        color="var(--rose)"
                        className="absolute inset-0 m-auto w-[108px] h-auto pointer-events-none"
                      />
                      <TitleBotanical className="relative z-[1] w-[42px] h-auto opacity-75 mb-1.5" />
                      <h3
                        className="relative z-[1] text-[1.5rem] sm:text-[1.6rem] font-medium tracking-[0.01em] text-[var(--brun)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {massage.title}
                      </h3>
                      <span
                        className="relative z-[1] block w-8 h-px bg-[var(--cuivre)]/55 mt-2"
                        aria-hidden="true"
                      />
                    </article>
                  ))}
                </div>

                <CollapsibleTarifs openLabel="Voir les tarifs massages">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {MASSAGES_LIST.map((massage) => (
                      <div key={massage.id} className="min-w-0">
                        <h3 className="text-[1.15rem] font-medium mb-1.5">{massage.title}</h3>
                        <ul className="list-none p-0 m-0 space-y-0.5">
                          {massage.durations.map((option) => (
                            <li key={option.duration} className="tarif-row">
                              <span className="tarif-label">{option.duration}</span>
                              <span className="tarif-leader" aria-hidden="true" />
                              <span className="tarif-price">{option.price}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CollapsibleTarifs>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            6. ÉPILATION À LA CIRE (Composition botanique line-art dédiée)
           ══════════════════════════════════════════════ */}
        <section id="cire" className="section-creme border-y border-[var(--beige)] section-band relative overflow-x-clip">
          <CornerSprig
            className="hidden lg:block absolute left-3 top-3 w-24 h-auto opacity-45 -scale-y-100 pointer-events-none"
          />
          <div className="site-container relative">
            <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 min-w-0 space-y-3.5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <p className="surtitre">Épilation · Puidoux</p>
                    <TitleBotanical className="w-[46px] h-auto opacity-80 shrink-0" />
                  </div>
                  <h2 className="mt-1">Épilation à la cire</h2>
                  <FloralDivider className="mt-1.5 w-[155px] h-auto" />
                </div>

                <p className="text-[0.95rem] text-[var(--brun-doux)]">
                  Prestations visage, corps, bikini, jambes et formules pour femme et homme.
                </p>

                <CollapsibleTarifs openLabel="Voir les tarifs cire">
                  <div className="space-y-4">
                    <div
                      role="tablist"
                      aria-label="Choisir la liste femme ou homme"
                      className="inline-flex items-center gap-6 border-b border-[var(--beige)]"
                    >
                      <button
                        type="button"
                        role="tab"
                        id="tab-femme"
                        aria-selected={cireTab === 'femme'}
                        aria-controls="panel-femme"
                        onClick={() => setCireTab('femme')}
                        className="tab-underline"
                      >
                        Femme
                      </button>
                      <button
                        type="button"
                        role="tab"
                        id="tab-homme"
                        aria-selected={cireTab === 'homme'}
                        aria-controls="panel-homme"
                        onClick={() => setCireTab('homme')}
                        className="tab-underline"
                      >
                        Homme
                      </button>
                    </div>

                    <div
                      id="panel-femme"
                      role="tabpanel"
                      aria-labelledby="tab-femme"
                      aria-hidden={cireTab !== 'femme'}
                      className={cireTab === 'femme' ? 'space-y-5 fade-transition min-w-0' : 'sr-panel-hidden'}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 items-start">
                        {femmeBase.map((group) => (
                          <PriceList key={group.id} title={group.title} items={group.items} className="min-w-0" />
                        ))}
                      </div>
                      {femmeFormules && (
                        <div className="pt-3 border-t border-[var(--beige)]">
                          <PriceList title={femmeFormules.title} items={femmeFormules.items} columns={2} className="min-w-0" />
                        </div>
                      )}
                    </div>

                    <div
                      id="panel-homme"
                      role="tabpanel"
                      aria-labelledby="tab-homme"
                      aria-hidden={cireTab !== 'homme'}
                      className={cireTab === 'homme' ? 'fade-transition min-w-0' : 'sr-panel-hidden'}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 items-start">
                        {hommeBase.map((group) => (
                          <PriceList key={group.id} title={group.title} items={group.items} className="min-w-0" />
                        ))}
                        {hommeFormules && (
                          <PriceList title={hommeFormules.title} items={hommeFormules.items} className="min-w-0" />
                        )}
                      </div>
                    </div>
                  </div>
                </CollapsibleTarifs>
              </div>

              <div className="md:col-span-5 flex md:justify-end min-w-0">
                <div className="w-full max-w-[340px] aspect-[4/3] rounded-[12px] overflow-hidden border border-[var(--beige)] shadow-[var(--ombre-douce)] bg-[var(--ivoire)]">
                  <ResponsiveImage
                    asset={PHOTOS.epilationCire}
                    sizes="(max-width: 767px) 88vw, 340px"
                    className="block w-full h-full"
                    imgClassName="w-full h-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            7. ÉPILATION AU FIL / THREADING (Composition botanique line-art dédiée)
           ══════════════════════════════════════════════ */}
        <section id="fil" className="section-ivoire section-band relative overflow-x-clip">
          <CornerSprig
            className="hidden lg:block absolute right-4 bottom-2 w-24 h-auto opacity-45 -scale-x-100 pointer-events-none"
          />
          <div className="site-container relative">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-4 min-w-0 flex justify-center lg:justify-start">
                <div className="w-full max-w-[290px] aspect-square rounded-[12px] overflow-hidden border border-[var(--beige)] shadow-[var(--ombre-douce)] bg-[var(--creme)]">
                  <ResponsiveImage
                    asset={PHOTOS.epilationFil}
                    sizes="(max-width: 1023px) 76vw, 290px"
                    className="block w-full h-full"
                    imgClassName="w-full h-full"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 min-w-0 space-y-3.5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <p className="surtitre">Threading</p>
                    <TitleBotanical className="w-[46px] h-auto opacity-80 shrink-0" />
                  </div>
                  <h2 className="mt-1">Épilation au fil</h2>
                  <FloralDivider className="mt-1.5 w-[140px] h-auto" />
                </div>

                <p className="text-[0.95rem] text-[var(--brun-doux)]">
                  Dessin et entretien des sourcils, lèvre supérieure, menton, contour
                  ou visage complet.
                </p>

                <CollapsibleTarifs openLabel="Voir les tarifs au fil">
                  <PriceList items={EPILATION_FIL_ITEMS} columns={2} />
                </CollapsibleTarifs>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            8. GALERIE PHOTOGRAPHIQUE — Exactement 4 cartes harmonieuses
           ══════════════════════════════════════════════ */}
        <section id="galerie" className="section-creme border-y border-[var(--beige)] section-band relative overflow-x-clip">
          <BotanicalCorner
            className="hidden lg:block absolute left-0 bottom-0 w-32 h-auto opacity-45 -scale-y-100 pointer-events-none"
          />
          <div className="site-container relative space-y-6">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="min-w-0 space-y-2">
                <div className="flex items-center gap-2.5">
                  <p className="surtitre">Réalisations</p>
                  <TitleBotanical className="w-[46px] h-auto opacity-80 shrink-0" />
                </div>
                <h2>Galerie</h2>
                <FloralDivider className="w-[135px] h-auto" />
                <p className="text-[0.94rem] text-[var(--brun-doux)]">
                  Aperçu de nos réalisations. Cliquez sur une photo pour l’ouvrir en grand format.
                </p>
              </div>
              <PeonySprig className="hidden md:block w-[165px] h-auto opacity-65 pointer-events-none shrink-0" />
            </Reveal>

            <Reveal delay={40} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
              {GALERIE_CARDS.map((card) => (
                <figure key={card.id} className="m-0 min-w-0 flex flex-col">
                  <button
                    type="button"
                    onClick={() => openLightbox(card.id)}
                    className="block w-full aspect-[4/5] rounded-[12px] overflow-hidden border border-[var(--beige)] shadow-[var(--ombre-douce)] photo-zoom-trigger cursor-zoom-in bg-[var(--ivoire)]"
                    aria-label={`Agrandir : ${card.title}`}
                  >
                    <ResponsiveImage
                      asset={card.asset}
                      sizes="(max-width: 1023px) 46vw, 260px"
                      className="block w-full h-full"
                      imgClassName="w-full h-full photo-zoom"
                    />
                  </button>
                  <figcaption className="mt-2 text-[0.82rem] text-[var(--brun-doux)] text-center leading-snug">
                    {card.title}
                  </figcaption>
                </figure>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            9. AVANT / APRÈS — Chaque transformation forme UNE composition unifiée
           ══════════════════════════════════════════════ */}
        <section id="avant-apres" className="section-ivoire section-band relative overflow-x-clip">
          <BotanicalCorner
            className="hidden lg:block absolute right-0 top-0 w-32 h-auto opacity-42 -scale-x-100 pointer-events-none"
          />
          <div className="site-container space-y-6 relative">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="surtitre">Transformations</p>
                  <TitleBotanical className="w-[46px] h-auto opacity-80 shrink-0" />
                </div>
                <h2 className="mt-1">Avant / Après</h2>
                <FloralDivider className="mt-1.5 w-[150px] h-auto" />
              </div>
              <p className="text-[0.84rem] text-[var(--brun-doux)]">
                Chaque transformation est présentée d’un seul tenant. Cliquez pour agrandir.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-stretch">
              {/* Composition unifiée 1 : Ongles (montage Avant & Après intact) */}
              <Reveal className="min-w-0">
                <article className="editorial-frame bg-[var(--creme)]/40 p-5 sm:p-6 h-full flex flex-col gap-4">
                  <div className="flex items-baseline justify-between gap-3 border-b border-[var(--beige)] pb-2.5">
                    <h3 className="text-[1.35rem] font-medium">Ongles</h3>
                    <span className="text-[0.76rem] tracking-[0.14em] uppercase text-[var(--cuivre)]">
                      Avant · Après
                    </span>
                  </div>

                  <div className="relative z-[1] flex-1 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => openLightbox('ongles-transformation')}
                      className="block w-full max-w-[390px] rounded-[10px] overflow-hidden border border-[var(--beige)] bg-[var(--ivoire)] shadow-[var(--ombre-douce)] photo-zoom-trigger cursor-zoom-in"
                      aria-label="Agrandir : Transformation Ongles (Avant et Après)"
                    >
                      <ResponsiveImage
                        asset={PHOTOS.onglesAvantApres}
                        sizes="(max-width: 1023px) 86vw, 390px"
                        fit="contain"
                        className="block w-full h-auto"
                        imgClassName="w-full h-auto photo-zoom"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>

              {/* Composition unifiée 2 : Sourcils (paire AVANT / APRÈS strictement regroupée) */}
              <Reveal delay={60} className="min-w-0">
                <article className="editorial-frame bg-[var(--creme)]/40 p-5 sm:p-6 h-full flex flex-col gap-4">
                  <div className="flex items-baseline justify-between gap-3 border-b border-[var(--beige)] pb-2.5">
                    <h3 className="text-[1.35rem] font-medium">Sourcils</h3>
                    <span className="text-[0.76rem] tracking-[0.14em] uppercase text-[var(--cuivre)]">
                      Avant · Après
                    </span>
                  </div>

                  <div className="relative z-[1] flex-1 flex items-center justify-center">
                    {AVANT_APRES_ITEMS[1].kind === 'pair' && AVANT_APRES_ITEMS[1].aligned ? (
                      <BeforeAfterSlider
                        before={AVANT_APRES_ITEMS[1].before}
                        after={AVANT_APRES_ITEMS[1].after}
                        title="Sourcils"
                        sizes="(max-width: 639px) 86vw, 340px"
                      />
                    ) : (
                      <ComparisonPair
                        title="Sourcils"
                        before={PHOTOS.sourcilsAvant}
                        after={PHOTOS.sourcilsApres}
                        onOpenBefore={() => openLightbox('sourcils-transformation-avant')}
                        onOpenAfter={() => openLightbox('sourcils-transformation-apres')}
                      />
                    )}
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            10. CONTACT & LOCALISATION (compact, clair, officiel)
           ══════════════════════════════════════════════ */}
        <section id="contact" className="section-creme border-t border-[var(--beige)] section-band relative overflow-x-clip">
          <BotanicalCorner
            className="hidden lg:block absolute left-0 top-0 w-28 h-auto opacity-42 pointer-events-none"
          />
          <div className="site-container relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
              <Reveal className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <p className="surtitre">Localisation · Lavaux</p>
                    <TitleBotanical className="w-[46px] h-auto opacity-80 shrink-0" />
                  </div>
                  <h2 className="mt-1">Contact</h2>
                  <FloralDivider className="mt-1.5 w-[130px] h-auto" />
                  <p className="mt-2.5 text-[0.95rem] font-medium text-[var(--brun)]">
                    {SITE_INFO.brand}
                  </p>
                  <p className="flex items-start gap-2 text-[0.92rem] text-[var(--brun-doux)] mt-1">
                    <MapPin className="w-4 h-4 text-[var(--cuivre)] shrink-0 mt-1" aria-hidden="true" />
                    <span>{SITE_INFO.address.short}</span>
                  </p>
                </div>

                <div className="space-y-3 border-t border-[var(--beige)] pt-3.5">
                  <div className="space-y-0.5">
                    <a href={SITE_INFO.phones.nailsAndThread.href} className="link-phone text-[1.06rem]">
                      <Phone className="w-4 h-4 text-[var(--rose-fonce)] shrink-0" aria-hidden="true" />
                      <span>{SITE_INFO.phones.nailsAndThread.display}</span>
                    </a>
                    <p className="text-[0.83rem] text-[var(--brun-doux)]">
                      {SITE_INFO.phones.nailsAndThread.specialties}
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <a href={SITE_INFO.phones.massageAndWax.href} className="link-phone text-[1.06rem]">
                      <Phone className="w-4 h-4 text-[var(--rose-fonce)] shrink-0" aria-hidden="true" />
                      <span>{SITE_INFO.phones.massageAndWax.display}</span>
                    </a>
                    <p className="text-[0.83rem] text-[var(--brun-doux)]">
                      {SITE_INFO.phones.massageAndWax.specialties}
                    </p>
                  </div>

                  <div className="pt-1">
                    <a
                      href={SITE_INFO.maps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial"
                    >
                      <span>Ouvrir dans Google Maps</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={60} className="lg:col-span-7 min-w-0">
                <div className="rounded-[12px] overflow-hidden border border-[var(--beige)] shadow-[var(--ombre-douce)] h-full min-h-[240px] sm:min-h-[270px] bg-[var(--ivoire)]">
                  <iframe
                    title={`Plan de l’institut ${SITE_INFO.fullName}, ${SITE_INFO.address.short}`}
                    src={SITE_INFO.maps.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block w-full h-full min-h-[240px] sm:min-h-[270px] border-0"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <div className="mobile-bar-spacer">
        <Footer />
      </div>

      <MobileCallBar />

      <Lightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
}
