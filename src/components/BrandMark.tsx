interface LogoProps {
  className?: string;
}

/** Iconic two slanted green parallelograms forming the Metaloop mark */
export function MetaloopMark({ className = 'h-5 w-auto' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 38 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon points="0,20 11,2 20,2 9,20" fill="#52F597" />
      <polygon points="18,20 29,2 38,2 27,20" fill="#52F597" />
    </svg>
  );
}

export function MetaloopLogo({ className = 'h-6 w-auto' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <MetaloopMark className="h-[16px] w-auto shrink-0" />
      <span className="font-['Unbounded',sans-serif] text-[16px] font-extrabold uppercase tracking-[0.06em] text-white leading-none">
        METALOOP
      </span>
    </span>
  );
}

/** Giant flat geometric edge-to-edge hero overlay display matching metaloop.com */
export function UnlimitedPotentialGraphic({ className = 'w-full h-auto' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 1440 304"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      aria-label="UNLIMITED POTENTIAL"
    >
      <text
        x="10"
        y="138"
        fill="#52F597"
        fontFamily="'Unbounded', 'Inter', sans-serif"
        fontSize="168"
        fontWeight="900"
        letterSpacing="-0.03em"
        textLength="1420"
        lengthAdjust="spacingAndGlyphs"
      >
        UNLIMITED
      </text>
      <text
        x="10"
        y="296"
        fill="#52F597"
        fontFamily="'Unbounded', 'Inter', sans-serif"
        fontSize="168"
        fontWeight="900"
        letterSpacing="-0.03em"
        textLength="1420"
        lengthAdjust="spacingAndGlyphs"
      >
        POTENTIAL
      </text>
    </svg>
  );
}

/** Giant edge-to-edge METALOOP footer wordmark */
export function FooterWordmark({ className = 'w-full h-auto' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 1440 205"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="METALOOP"
    >
      <text
        x="14"
        y="176"
        fill="#52F597"
        fontFamily="'Unbounded', 'Inter', sans-serif"
        fontSize="190"
        fontWeight="900"
        letterSpacing="-0.035em"
        textLength="1412"
        lengthAdjust="spacingAndGlyphs"
      >
        METALOOP
      </text>
    </svg>
  );
}

export function EuFlagEmblem({ className = 'h-7 w-10' }: LogoProps) {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 - 90) * (Math.PI / 180);
    const cx = 24 + Math.cos(angle) * 9.5;
    const cy = 16 + Math.sin(angle) * 9.5;
    return { cx, cy };
  });

  return (
    <svg
      viewBox="0 0 48 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="European Union Flag"
    >
      <rect width="48" height="32" fill="#003399" />
      {stars.map((s, idx) => (
        <polygon
          key={idx}
          points="0,-2.1 0.6,-0.6 2.2,-0.6 0.9,0.4 1.4,2 0,1 -1.4,2 -0.9,0.4 -2.2,-0.6 -0.6,-0.6"
          fill="#FFCC00"
          transform={`translate(${s.cx.toFixed(2)}, ${s.cy.toFixed(2)})`}
        />
      ))}
    </svg>
  );
}
