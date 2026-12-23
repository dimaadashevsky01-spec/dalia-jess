import { SECTION_LINKS, SITE_INFO } from '../data/site';
import { AVAILABLE_OPTIONAL_IMAGES, OPTIONAL_PHOTO_PATHS } from '../data/galerie';
import { OptionalImage } from './ResponsiveImage';
import { CornerSprig } from './BotanicalMotifs';

export function Footer() {
  return (
    <footer className="bg-[var(--ivoire)] border-t border-[var(--beige)] relative overflow-hidden">
      <div className="site-container py-7 md:py-8 relative">
        <CornerSprig
          className="hidden sm:block absolute right-4 bottom-1 w-20 h-auto opacity-55 pointer-events-none"
          animate={false}
        />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:pr-20">
          {/* Marque & adresse concise */}
          <div className="space-y-1 min-w-0">
            <a href="#accueil" className="inline-flex items-center" aria-label={`${SITE_INFO.brand} — Haut de page`}>
              <OptionalImage
                src={OPTIONAL_PHOTO_PATHS.logo}
                alt={SITE_INFO.fullName}
                enabled={AVAILABLE_OPTIONAL_IMAGES.logo}
                className="h-9 w-auto max-w-[140px] object-contain"
                fallback={
                  <span
                    className="text-[1.28rem] font-semibold tracking-[0.08em] text-[var(--brun)]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {SITE_INFO.brand}
                  </span>
                }
              />
            </a>
            <p className="text-[0.84rem] text-[var(--brun-doux)]">
              {SITE_INFO.tagline} · {SITE_INFO.address.short}
            </p>
          </div>

          {/* Navigation compacte sans répétition de numéros */}
          <nav
            aria-label="Navigation pied de page"
            className="flex flex-wrap items-center gap-x-5 gap-y-1"
          >
            {SECTION_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="inline-flex items-center min-h-[34px] text-[0.88rem] text-[var(--brun)] hover:text-[var(--rose-fonce)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
