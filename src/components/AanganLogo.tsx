interface AanganLogoProps {
  className?: string;
}

export function AanganLogo({ className = 'w-10 h-10' }: AanganLogoProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Warm Terracotta Medallion */}
      <rect width="44" height="44" rx="14" fill="#973319" />
      <rect
        x="2.5"
        y="2.5"
        width="39"
        height="39"
        rx="11.5"
        stroke="#FFECE8"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {/* Pitched Home Roofline */}
      <path
        d="M10.5 21L22 11.5L33.5 21"
        stroke="#FCF9F4"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Courtyard (Aangan) Archway */}
      <path
        d="M14.5 32.5V22.5C14.5 18.3579 17.8579 15 22 15C26.1421 15 29.5 18.3579 29.5 22.5V32.5"
        stroke="#FCF9F4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Ground Courtyard Threshold */}
      <path
        d="M11.5 32.5H32.5"
        stroke="#FCF9F4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Forest Green Safety Shield Lens Emblem */}
      <circle cx="22" cy="24.5" r="4.2" fill="#2D694D" stroke="#AEEDCA" strokeWidth="1.4" />
      <circle cx="22" cy="24.5" r="1.5" fill="#FCF9F4" />
    </svg>
  );
}
