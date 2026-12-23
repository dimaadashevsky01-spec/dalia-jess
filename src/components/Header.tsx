import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HEADER_LINKS, SECTION_LINKS, SITE_INFO } from '../data/site';
import { OPTIONAL_PHOTO_PATHS } from '../data/galerie';
import { CornerSprig } from './BotanicalMotifs';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  // Scroll-spy discret pour souligner la section visible
  useEffect(() => {
    const ids = ['accueil', 'prestations', 'manucure', 'pedicure', 'massages', 'cire', 'fil', 'galerie', 'avant-apres', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (id === 'pedicure' || id === 'manucure' || id === 'prestations') setActiveId('prestations');
          else if (id === 'cire' || id === 'fil') setActiveId('cire');
          else setActiveId(id);
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-[56px] lg:h-[64px] bg-[var(--ivoire)]/96 border-b border-[var(--beige)]">
        <div className="site-container h-full flex items-center justify-between gap-4 lg:gap-8">
          {/* Marque : logo rond original à gauche du nom DALIA & JESS */}
          <a
            href="#accueil"
            className="flex items-center gap-3 lg:gap-3.5 shrink-0 whitespace-nowrap"
            aria-label={`${SITE_INFO.brand} — Retour en haut`}
          >
            <span
              className="w-11 h-11 lg:w-[50px] lg:h-[50px] rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-[#F7E6DE] border border-[var(--cuivre)]/50 ring-1 ring-[var(--beige)]/90 ring-offset-2 ring-offset-[var(--ivoire)] shadow-[0_4px_14px_-6px_rgba(168,116,79,0.42)]"
              aria-hidden="true"
            >
              <img
                src={OPTIONAL_PHOTO_PATHS.logo}
                alt=""
                width={50}
                height={50}
                className="w-full h-full object-contain scale-[0.94]"
              />
            </span>
            <span
              className="text-[1.18rem] lg:text-[1.35rem] font-semibold tracking-[0.08em] text-[var(--brun)] whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {SITE_INFO.brand}
            </span>
          </a>

          {/* Navigation d'ancrage épurée (sans répétition de téléphone) */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            {HEADER_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-anchor ${activeId === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Menu mobile (< 1024px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] text-[var(--brun)] hover:text-[var(--rose-fonce)] transition-colors shrink-0"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Menu mobile crème épuré (sans numéros dupliqués : accessibles via la barre fixe & Contact) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 bg-[var(--creme)] flex flex-col justify-between p-6 overflow-y-auto fade-transition lg:hidden"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[var(--beige)]">
              <span
                className="text-[1.3rem] font-semibold tracking-[0.08em] text-[var(--brun)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {SITE_INFO.brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fermer le menu"
                className="inline-flex items-center justify-center w-[44px] h-[44px] text-[var(--brun)]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Sections du site" className="mt-3 flex flex-col">
              {SECTION_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-h-[48px] px-1 text-[1.32rem] text-[var(--brun)] hover:text-[var(--rose-fonce)] border-b border-[var(--beige)]/65 transition-colors"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="relative pt-6 mt-6">
            <CornerSprig
              className="absolute right-0 bottom-0 w-24 h-auto opacity-65 pointer-events-none"
              animate={false}
            />
            <p className="text-[0.86rem] text-[var(--brun-doux)]">
              {SITE_INFO.address.short}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
