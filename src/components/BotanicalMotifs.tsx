import { useEffect, useRef, useState } from 'react';

interface MotifProps {
  className?: string;
  color?: string;
  animate?: boolean;
}

/**
 * Hook léger qui déclenche une seule fois le tracé SVG lors de la première apparition.
 * Respecte prefers-reduced-motion et reste visible si l'API n'est pas disponible.
 */
function useDrawOnce(enabled: boolean) {
  const ref = useRef<SVGSVGElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const el = ref.current;
    if (!el) return;

    setArmed(true);
    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled]);

  const svgClass = enabled
    ? `botanical-svg${armed ? ' draw-armed' : ''}${visible ? ' draw-visible' : ''}`
    : '';

  return { ref, svgClass };
}

/**
 * (a) Rameau d'angle — inspiré de la feuille d'olivier et d'un bouton de pivoine.
 */
export function CornerSprig({
  className = '',
  color = 'var(--cuivre)',
  animate = true,
}: MotifProps) {
  const { ref, svgClass } = useDrawOnce(animate);
  return (
    <svg
      ref={ref}
      viewBox="0 0 120 88"
      fill="none"
      aria-hidden="true"
      className={`${svgClass} ${className}`}
      style={{ '--path-length': 220 } as React.CSSProperties}
    >
      <path
        d="M8 78C32 62 60 44 106 18"
        stroke={color}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M28 65C26 50 32 39 44 37C41 49 36 59 28 65Z"
        stroke={color}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M42 56C55 57 65 62 71 71C58 70 49 65 42 56Z"
        stroke={color}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M61 43C59 31 64 21 75 18C73 29 69 38 61 43Z"
        stroke={color}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M78 34C90 36 99 42 104 51C92 49 84 43 78 34Z"
        stroke={color}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M106 18C109 12 113 10 116 12C115 17 111 20 106 18Z"
        stroke="var(--rose)"
        strokeWidth="1.1"
      />
    </svg>
  );
}

/**
 * (b) Séparateur à fleur centrale — deux filets fins et une fleur de lotus/pivoine stylisée.
 */
export function FloralDivider({
  className = '',
  color = 'var(--cuivre)',
  animate = false,
}: MotifProps) {
  const { ref, svgClass } = useDrawOnce(animate);
  return (
    <svg
      ref={ref}
      viewBox="0 0 260 28"
      fill="none"
      aria-hidden="true"
      className={`${svgClass} ${className}`}
      style={{ '--path-length': 140 } as React.CSSProperties}
    >
      <path d="M2 14H106" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      <path d="M154 14H258" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      <path
        d="M130 22C126 16 126 9 130 5C134 9 134 16 130 22Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M130 22C122 19 116 13 116 9C122 10 127 15 130 22Z"
        stroke={color}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M130 22C138 19 144 13 144 9C138 10 133 15 130 22Z"
        stroke={color}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M111 14C113 12 116 12 118 14C116 16 113 16 111 14Z"
        stroke="var(--rose)"
        strokeWidth="1"
      />
      <path
        d="M142 14C144 12 147 12 149 14C147 16 144 16 142 14Z"
        stroke="var(--rose)"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * (c) Petite fleur puce pour les listes et les accès rapides.
 */
export function FlowerBullet({
  className = '',
  color = 'var(--cuivre)',
}: Omit<MotifProps, 'animate'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 3.5C13.8 6.2 13.8 9.2 12 12C10.2 9.2 10.2 6.2 12 3.5Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M20.2 9.8C17.4 11.7 14.7 12 12 12C14.1 9.5 16.9 8.2 20.2 9.8Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M3.8 9.8C7.1 8.2 9.9 9.5 12 12C9.3 12 6.6 11.7 3.8 9.8Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M16.8 19.6C14 18.2 12.6 15.6 12 12C14.9 13.6 16.8 16.2 16.8 19.6Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 19.6C7.2 16.2 9.1 13.6 12 12C11.4 15.6 10 18.2 7.2 19.6Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.4" stroke="var(--rose)" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * (d) Grande fleur en filigrane à 7 % d'opacité (pivoine ou lotus).
 */
export function WatermarkPeony({
  className = '',
  variant = 'peony',
  color = 'var(--cuivre)',
  opacity = 0.07,
  animate = true,
}: MotifProps & { variant?: 'peony' | 'lotus'; opacity?: number }) {
  const { ref, svgClass } = useDrawOnce(animate);

  if (variant === 'lotus') {
    return (
      <svg
        ref={ref}
        viewBox="0 0 260 220"
        fill="none"
        aria-hidden="true"
        className={`${svgClass} ${className}`}
        style={{ opacity, '--path-length': 480 } as React.CSSProperties}
      >
        <path
          d="M130 188C110 144 110 74 130 34C150 74 150 144 130 188Z"
          stroke={color}
          strokeWidth="1.25"
        />
        <path
          d="M130 188C92 158 72 104 82 60C106 86 122 136 130 188Z"
          stroke={color}
          strokeWidth="1.2"
        />
        <path
          d="M130 188C168 158 188 104 178 60C154 86 138 136 130 188Z"
          stroke={color}
          strokeWidth="1.2"
        />
        <path
          d="M130 188C74 172 34 138 24 98C62 110 100 142 130 188Z"
          stroke={color}
          strokeWidth="1.15"
        />
        <path
          d="M130 188C186 172 226 138 236 98C198 110 160 142 130 188Z"
          stroke={color}
          strokeWidth="1.15"
        />
        <path d="M58 196C100 190 160 190 202 196" stroke={color} strokeWidth="1.15" />
      </svg>
    );
  }

  return (
    <svg
      ref={ref}
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      className={`${svgClass} ${className}`}
      style={{ opacity, '--path-length': 520 } as React.CSSProperties}
    >
      <circle cx="130" cy="130" r="18" stroke={color} strokeWidth="1.2" />
      <path
        d="M130 112C116 88 118 54 130 34C142 54 144 88 130 112Z"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M130 148C144 172 142 206 130 226C118 206 116 172 130 148Z"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M112 130C88 116 54 118 34 130C54 142 88 144 112 130Z"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M148 130C172 144 206 142 226 130C206 118 172 116 148 130Z"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M117 117C96 90 70 68 58 58C70 70 90 96 117 117Z"
        stroke={color}
        strokeWidth="1.15"
      />
      <path
        d="M143 117C164 90 190 68 202 58C190 70 170 96 143 117Z"
        stroke={color}
        strokeWidth="1.15"
      />
      <path
        d="M117 143C96 170 70 192 58 202C70 190 90 164 117 143Z"
        stroke={color}
        strokeWidth="1.15"
      />
      <path
        d="M143 143C164 170 190 192 202 202C190 190 170 164 143 143Z"
        stroke={color}
        strokeWidth="1.15"
      />
      <path
        d="M130 92C152 68 176 58 190 66C192 84 174 106 148 118"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M130 92C108 68 84 58 70 66C68 84 86 106 112 118"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M130 168C152 192 176 202 190 194C192 176 174 154 148 142"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M130 168C108 192 84 202 70 194C68 176 86 154 112 142"
        stroke={color}
        strokeWidth="1.05"
      />
    </svg>
  );
}

/**
 * (e) Couronne partielle autour d'une arche — épouse le haut droit d'une photo en arche.
 */
export function ArchWreath({
  className = '',
  color = 'var(--cuivre)',
  animate = true,
}: MotifProps) {
  const { ref, svgClass } = useDrawOnce(animate);
  return (
    <svg
      ref={ref}
      viewBox="0 0 180 220"
      fill="none"
      aria-hidden="true"
      className={`${svgClass} ${className}`}
      style={{ '--path-length': 340 } as React.CSSProperties}
    >
      <path
        d="M22 18C92 20 144 68 152 142C156 172 152 196 144 212"
        stroke={color}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Feuilles d'olivier */}
      <path
        d="M54 24C44 13 42 7 49 5C56 8 59 16 54 24Z"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M78 34C91 29 99 30 100 37C95 42 86 41 78 34Z"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M112 58C115 44 121 38 128 41C128 49 122 57 112 58Z"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M132 88C145 86 153 90 153 97C146 101 138 97 132 88Z"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M148 126C160 119 168 121 169 129C163 135 154 134 148 126Z"
        stroke={color}
        strokeWidth="1.05"
      />
      <path
        d="M152 162C164 164 170 171 167 178C159 178 153 171 152 162Z"
        stroke={color}
        strokeWidth="1.05"
      />
      {/* Fleur de pivoine stylisée sur le haut droit */}
      <g stroke="var(--rose)" strokeWidth="1.1">
        <circle cx="116" cy="54" r="5" />
        <path d="M116 49C110 41 114 34 121 36C124 41 122 46 116 49Z" />
        <path d="M121 54C129 49 135 54 132 61C127 63 123 60 121 54Z" />
        <path d="M114 59C111 67 104 67 103 60C106 56 110 56 114 59Z" />
      </g>
    </svg>
  );
}

/**
 * (f) Ornement botanique d'angle étendu — tracé fin en beige, cuivre et rose poudré.
 */
export function BotanicalCorner({
  className = '',
  color = 'var(--cuivre)',
  animate = true,
}: MotifProps) {
  const { ref, svgClass } = useDrawOnce(animate);
  return (
    <svg
      ref={ref}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`${svgClass} ${className}`}
      style={{ '--path-length': 380 } as React.CSSProperties}
    >
      {/* Lavis rose poudré très léger derrière la fleur */}
      <circle cx="48" cy="48" r="24" fill="var(--poudre)" opacity="0.28" stroke="none" />
      <circle cx="96" cy="24" r="11" fill="var(--beige)" opacity="0.34" stroke="none" />
      {/* Tiges courbes fines */}
      <path
        d="M8 164C18 118 46 72 96 42C122 26 146 18 172 14"
        stroke={color}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M14 108C26 84 40 66 50 52"
        stroke={color}
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M66 64C92 60 116 48 134 30"
        stroke={color}
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Feuilles allongées */}
      <path
        d="M28 112C14 104 12 88 22 79C30 88 33 101 28 112Z"
        stroke={color}
        strokeWidth="0.9"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path
        d="M36 98C52 94 64 100 68 112C54 114 43 108 36 98Z"
        stroke={color}
        strokeWidth="0.9"
        strokeLinejoin="round"
        opacity="0.68"
      />
      <path
        d="M78 52C76 36 84 25 96 22C94 35 88 46 78 52Z"
        stroke={color}
        strokeWidth="0.9"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path
        d="M108 36C122 39 131 47 134 58C121 55 112 46 108 36Z"
        stroke={color}
        strokeWidth="0.88"
        strokeLinejoin="round"
        opacity="0.65"
      />
      <path
        d="M138 22C146 12 158 10 167 16C158 24 147 26 138 22Z"
        stroke="var(--rose)"
        strokeWidth="0.88"
        strokeLinejoin="round"
        opacity="0.72"
      />
      {/* Fleur de pivoine fine au cœur de l'angle */}
      <g stroke="var(--rose)" strokeWidth="0.95" opacity="0.78">
        <circle cx="48" cy="48" r="5" />
        <path d="M48 43C41 33 44 23 52 25C56 32 54 39 48 43Z" />
        <path d="M53 48C63 42 71 48 67 56C61 59 55 54 53 48Z" />
        <path d="M48 53C54 63 48 72 40 68C37 62 42 56 48 53Z" />
        <path d="M43 48C33 54 25 48 29 40C35 37 41 42 43 48Z" />
      </g>
      <circle cx="48" cy="48" r="1.4" fill={color} opacity="0.65" stroke="none" />
      {/* Petits boutons et points décoratifs */}
      <circle cx="114" cy="18" r="2" fill="var(--poudre)" stroke="var(--rose)" strokeWidth="0.7" opacity="0.8" />
      <circle cx="148" cy="36" r="1.5" fill={color} opacity="0.45" stroke="none" />
      <circle cx="24" cy="134" r="1.6" fill="var(--rose)" opacity="0.4" stroke="none" />
    </svg>
  );
}

/**
 * (g) Petite fleur / brindille d'accompagnement des titres.
 */
export function TitleBotanical({
  className = '',
  color = 'var(--cuivre)',
}: Omit<MotifProps, 'animate'>) {
  return (
    <svg
      viewBox="0 0 72 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 11C12 11 20 11 26 11" stroke={color} strokeWidth="0.85" strokeLinecap="round" opacity="0.55" />
      <path d="M46 11C52 11 60 11 70 11" stroke={color} strokeWidth="0.85" strokeLinecap="round" opacity="0.55" />
      <path
        d="M36 17C32 12 32 7 36 4C40 7 40 12 36 17Z"
        stroke="var(--rose)"
        strokeWidth="0.95"
        strokeLinejoin="round"
        opacity="0.82"
      />
      <path
        d="M36 17C29 15 24 11 24 7C29 8 33 12 36 17Z"
        stroke={color}
        strokeWidth="0.85"
        strokeLinejoin="round"
        opacity="0.68"
      />
      <path
        d="M36 17C43 15 48 11 48 7C43 8 39 12 36 17Z"
        stroke={color}
        strokeWidth="0.85"
        strokeLinejoin="round"
        opacity="0.68"
      />
      <circle cx="36" cy="11" r="1.2" fill={color} opacity="0.7" stroke="none" />
    </svg>
  );
}

/**
 * (h) Fine branche fleurie horizontale pour habiller délicatement un espace libre.
 */
export function PeonySprig({
  className = '',
  color = 'var(--cuivre)',
  animate = true,
}: MotifProps) {
  const { ref, svgClass } = useDrawOnce(animate);
  return (
    <svg
      ref={ref}
      viewBox="0 0 220 96"
      fill="none"
      aria-hidden="true"
      className={`${svgClass} ${className}`}
      style={{ '--path-length': 320 } as React.CSSProperties}
    >
      <circle cx="118" cy="46" r="21" fill="var(--poudre)" opacity="0.24" stroke="none" />
      <path
        d="M12 68C58 56 112 46 174 34C188 31 200 28 210 26"
        stroke={color}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M44 59C40 46 46 35 58 32C56 44 51 54 44 59Z"
        stroke={color}
        strokeWidth="0.88"
        strokeLinejoin="round"
        opacity="0.68"
      />
      <path
        d="M72 54C84 57 94 64 98 75C85 72 76 64 72 54Z"
        stroke={color}
        strokeWidth="0.88"
        strokeLinejoin="round"
        opacity="0.64"
      />
      <path
        d="M152 38C152 25 159 16 171 14C169 25 162 34 152 38Z"
        stroke={color}
        strokeWidth="0.88"
        strokeLinejoin="round"
        opacity="0.68"
      />
      <path
        d="M174 34C186 38 194 46 196 57C184 53 177 45 174 34Z"
        stroke={color}
        strokeWidth="0.85"
        strokeLinejoin="round"
        opacity="0.6"
      />
      {/* Pivoine délicate */}
      <g stroke="var(--rose)" strokeWidth="0.95" opacity="0.82">
        <circle cx="118" cy="46" r="5" />
        <path d="M118 41C112 30 116 20 124 23C128 30 125 37 118 41Z" />
        <path d="M123 46C134 40 142 46 138 55C132 58 126 53 123 46Z" />
        <path d="M118 51C124 62 117 71 109 67C106 60 111 54 118 51Z" />
        <path d="M113 46C102 52 94 46 98 37C104 34 110 39 113 46Z" />
      </g>
      <circle cx="28" cy="64" r="2.2" fill="var(--poudre)" stroke="var(--rose)" strokeWidth="0.7" opacity="0.75" />
      <circle cx="196" cy="24" r="1.8" fill={color} opacity="0.45" stroke="none" />
    </svg>
  );
}

export type FloralPlateVariant = 'pedicure' | 'massage' | 'cire' | 'fil';

/**
 * (i) Composition botanique éditoriale (4:3) remplaçant proprement les visuels artificiels
 * dans les sections sans photographie originale dédiée.
 */
export function FloralPlate({
  variant,
  className = '',
  animate = true,
}: {
  variant: FloralPlateVariant;
  className?: string;
  animate?: boolean;
}) {
  const { ref, svgClass } = useDrawOnce(animate);

  const bgClass =
    variant === 'pedicure' || variant === 'cire'
      ? 'bg-[var(--ivoire)]'
      : 'bg-[var(--creme)]/65';

  return (
    <div
      className={`floral-plate ${bgClass} ${className}`}
      aria-hidden="true"
    >
      <span className="floral-plate-inner" />
      <svg
        ref={ref}
        viewBox="0 0 360 270"
        fill="none"
        className={`${svgClass} w-full h-full relative z-[1]`}
        style={{ '--path-length': 560 } as React.CSSProperties}
      >
        {/* Lavis aquarelle doux en beige & rose poudré */}
        <ellipse cx="180" cy="138" rx="92" ry="74" fill="var(--poudre)" opacity="0.22" stroke="none" />
        <ellipse cx="152" cy="120" rx="56" ry="44" fill="var(--beige)" opacity="0.28" stroke="none" />

        {/* Arcs fins géométriques éditoriaux */}
        <path
          d="M110 218C110 116 144 58 180 46C216 58 250 116 250 218"
          stroke="var(--cuivre)"
          strokeWidth="0.7"
          opacity="0.34"
          strokeDasharray="2 4"
        />

        {variant === 'pedicure' && (
          <g>
            {/* Fleur de lotus d'eau épurée & feuilles */}
            <path d="M98 198C136 190 224 190 262 198" stroke="var(--cuivre)" strokeWidth="0.9" strokeLinecap="round" opacity="0.58" />
            <path d="M122 208C152 203 208 203 238 208" stroke="var(--rose)" strokeWidth="0.7" strokeLinecap="round" opacity="0.45" />
            <path d="M180 182C158 140 158 84 180 56C202 84 202 140 180 182Z" stroke="var(--cuivre)" strokeWidth="1.05" opacity="0.82" />
            <path d="M180 182C140 156 122 110 132 76C154 96 170 140 180 182Z" stroke="var(--rose)" strokeWidth="0.95" opacity="0.78" />
            <path d="M180 182C220 156 238 110 228 76C206 96 190 140 180 182Z" stroke="var(--rose)" strokeWidth="0.95" opacity="0.78" />
            <path d="M180 182C122 170 86 142 78 108C112 118 148 146 180 182Z" stroke="var(--cuivre)" strokeWidth="0.9" opacity="0.68" />
            <path d="M180 182C238 170 274 142 282 108C248 118 212 146 180 182Z" stroke="var(--cuivre)" strokeWidth="0.9" opacity="0.68" />
            <path d="M180 112C176 98 176 84 180 74" stroke="var(--rose)" strokeWidth="0.75" opacity="0.55" />
            <circle cx="180" cy="42" r="2.2" fill="var(--rose)" opacity="0.55" stroke="none" />
            <circle cx="96" cy="92" r="1.8" fill="var(--cuivre)" opacity="0.4" stroke="none" />
            <circle cx="264" cy="92" r="1.8" fill="var(--cuivre)" opacity="0.4" stroke="none" />
          </g>
        )}

        {variant === 'massage' && (
          <g>
            {/* Couronne d'olivier apaisante & pivoine centrale */}
            <path d="M180 218C124 210 92 168 96 118C100 76 132 52 162 46" stroke="var(--cuivre)" strokeWidth="0.95" strokeLinecap="round" opacity="0.72" />
            <path d="M180 218C236 210 268 168 264 118C260 76 228 52 198 46" stroke="var(--cuivre)" strokeWidth="0.95" strokeLinecap="round" opacity="0.72" />
            {/* Feuilles gauches */}
            <path d="M104 168C86 164 78 150 86 140C96 146 104 156 104 168Z" stroke="var(--cuivre)" strokeWidth="0.88" opacity="0.68" />
            <path d="M96 124C80 116 78 100 88 92C96 100 100 112 96 124Z" stroke="var(--cuivre)" strokeWidth="0.88" opacity="0.68" />
            <path d="M114 82C104 68 108 54 120 50C124 62 122 74 114 82Z" stroke="var(--cuivre)" strokeWidth="0.88" opacity="0.68" />
            {/* Feuilles droites */}
            <path d="M256 168C274 164 282 150 274 140C264 146 256 156 256 168Z" stroke="var(--cuivre)" strokeWidth="0.88" opacity="0.68" />
            <path d="M264 124C280 116 282 100 272 92C264 100 260 112 264 124Z" stroke="var(--cuivre)" strokeWidth="0.88" opacity="0.68" />
            <path d="M246 82C256 68 252 54 240 50C236 62 238 74 246 82Z" stroke="var(--cuivre)" strokeWidth="0.88" opacity="0.68" />
            {/* Fleur de pivoine au centre */}
            <g stroke="var(--rose)" strokeWidth="1" opacity="0.85">
              <circle cx="180" cy="134" r="10" />
              <path d="M180 124C168 104 172 86 180 76C188 86 192 104 180 124Z" />
              <path d="M180 144C192 164 188 182 180 192C172 182 168 164 180 144Z" />
              <path d="M170 134C150 122 132 126 122 134C132 142 150 146 170 134Z" />
              <path d="M190 134C210 122 228 126 238 134C228 142 210 146 190 134Z" />
              <path d="M172 126C154 108 144 96 138 92C144 98 156 108 172 126Z" strokeWidth="0.8" opacity="0.7" />
              <path d="M188 126C206 108 216 96 222 92C216 98 204 108 188 126Z" strokeWidth="0.8" opacity="0.7" />
              <path d="M172 142C154 160 144 172 138 176C144 170 156 160 172 142Z" strokeWidth="0.8" opacity="0.7" />
              <path d="M188 142C206 160 216 172 222 176C216 170 204 160 188 142Z" strokeWidth="0.8" opacity="0.7" />
            </g>
            <circle cx="180" cy="134" r="2.2" fill="var(--cuivre)" opacity="0.7" stroke="none" />
          </g>
        )}

        {variant === 'cire' && (
          <g>
            {/* Composition douce d'églantine et tiges élancées */}
            <path d="M116 218C138 164 166 116 208 66" stroke="var(--cuivre)" strokeWidth="0.95" strokeLinecap="round" opacity="0.72" />
            <path d="M150 176C184 168 216 146 242 114" stroke="var(--cuivre)" strokeWidth="0.88" strokeLinecap="round" opacity="0.62" />
            {/* Feuilles */}
            <path d="M138 182C116 176 104 160 112 146C126 154 136 166 138 182Z" stroke="var(--cuivre)" strokeWidth="0.9" opacity="0.7" />
            <path d="M170 132C156 112 158 92 172 84C178 100 176 118 170 132Z" stroke="var(--cuivre)" strokeWidth="0.9" opacity="0.7" />
            <path d="M204 148C222 150 236 160 240 176C222 174 210 162 204 148Z" stroke="var(--cuivre)" strokeWidth="0.9" opacity="0.66" />
            {/* Grande fleur églantine */}
            <g stroke="var(--rose)" strokeWidth="1" opacity="0.85">
              <circle cx="192" cy="118" r="6" />
              <path d="M192 112C176 96 184 74 198 78C206 88 200 104 192 112Z" />
              <path d="M198 118C214 102 236 110 232 124C222 132 206 126 198 118Z" />
              <path d="M192 124C208 140 200 162 186 158C178 148 184 132 192 124Z" />
              <path d="M186 118C170 134 148 126 152 112C162 104 178 110 186 118Z" />
            </g>
            {/* Petit bouton floral secondaire */}
            <path d="M226 100C234 86 246 84 252 94C244 104 234 104 226 100Z" stroke="var(--rose)" strokeWidth="0.9" opacity="0.78" />
            <circle cx="192" cy="118" r="2" fill="var(--cuivre)" opacity="0.68" stroke="none" />
            <circle cx="128" cy="112" r="2" fill="var(--poudre)" stroke="var(--rose)" strokeWidth="0.7" opacity="0.8" />
            <circle cx="248" cy="146" r="1.6" fill="var(--cuivre)" opacity="0.4" stroke="none" />
          </g>
        )}

        {variant === 'fil' && (
          <g>
            {/* Arabesque calligraphique évoquant un fil fin entrelacé de bourgeons */}
            <path
              d="M58 178C104 110 158 76 198 118C228 150 204 196 168 186C136 176 142 124 188 94C230 66 274 80 302 122"
              stroke="var(--rose)"
              strokeWidth="0.95"
              strokeLinecap="round"
              opacity="0.76"
            />
            <path
              d="M78 192C128 214 218 206 282 146"
              stroke="var(--cuivre)"
              strokeWidth="0.8"
              strokeLinecap="round"
              opacity="0.52"
            />
            {/* Petites fleurs sauvages le long du fil */}
            <g stroke="var(--cuivre)" strokeWidth="0.88" opacity="0.75">
              <circle cx="126" cy="114" r="3" fill="var(--poudre)" />
              <path d="M126 104C122 108 122 110 126 111" />
              <path d="M116 114C120 110 122 110 123 114" />
              <path d="M136 114C132 110 130 110 129 114" />
            </g>
            <g stroke="var(--rose)" strokeWidth="0.9" opacity="0.82">
              <circle cx="242" cy="82" r="4" fill="var(--ivoire)" />
              <path d="M242 78C236 68 242 60 248 64C250 70 246 75 242 78Z" />
              <path d="M246 82C256 76 262 82 258 88C252 90 248 86 246 82Z" />
              <path d="M238 82C228 76 224 84 228 90C234 90 236 86 238 82Z" />
            </g>
            <path d="M188 184C196 196 208 200 218 194C210 184 198 180 188 184Z" stroke="var(--cuivre)" strokeWidth="0.88" opacity="0.68" />
            <path d="M104 146C92 138 88 126 96 118C104 126 106 136 104 146Z" stroke="var(--cuivre)" strokeWidth="0.85" opacity="0.65" />
            <circle cx="274" cy="126" r="2" fill="var(--cuivre)" opacity="0.45" stroke="none" />
            <circle cx="152" cy="88" r="1.8" fill="var(--rose)" opacity="0.45" stroke="none" />
          </g>
        )}
      </svg>
    </div>
  );
}
