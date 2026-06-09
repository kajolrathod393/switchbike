interface BikeIconProps {
  className?: string;
  color?: string;
}

export default function BikeIcon({ className = 'w-7 h-7', color = 'currentColor' }: BikeIconProps) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rear wheel */}
      <circle cx="11" cy="29" r="9" stroke={color} strokeWidth="2.2" fill="none" />
      {/* Rear wheel hub */}
      <circle cx="11" cy="29" r="2" fill={color} />
      {/* Rear wheel spokes */}
      <line x1="11" y1="20" x2="11" y2="24" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="11" y1="34" x2="11" y2="38" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="2" y1="29" x2="6" y2="29" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="16" y1="29" x2="20" y2="29" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="4.64" y1="22.64" x2="7.46" y2="25.46" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="14.54" y1="32.54" x2="17.36" y2="35.36" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="4.64" y1="35.36" x2="7.46" y2="32.54" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="14.54" y1="25.46" x2="17.36" y2="22.64" stroke={color} strokeWidth="1.2" strokeLinecap="round" />

      {/* Front wheel */}
      <circle cx="53" cy="29" r="9" stroke={color} strokeWidth="2.2" fill="none" />
      {/* Front wheel hub */}
      <circle cx="53" cy="29" r="2" fill={color} />
      {/* Front wheel spokes */}
      <line x1="53" y1="20" x2="53" y2="24" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="53" y1="34" x2="53" y2="38" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="44" y1="29" x2="48" y2="29" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="58" y1="29" x2="62" y2="29" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="46.64" y1="22.64" x2="49.46" y2="25.46" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="56.54" y1="32.54" x2="59.36" y2="35.36" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="46.64" y1="35.36" x2="49.46" y2="32.54" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="56.54" y1="25.46" x2="59.36" y2="22.64" stroke={color} strokeWidth="1.2" strokeLinecap="round" />

      {/* Main frame — seat stay to bottom bracket */}
      <line x1="11" y1="29" x2="32" y2="17" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Chain stay — rear axle to bottom bracket */}
      <line x1="11" y1="29" x2="32" y2="29" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Seat tube — bottom bracket to top */}
      <line x1="32" y1="29" x2="32" y2="17" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Down tube — head tube to bottom bracket */}
      <line x1="46" y1="12" x2="32" y2="29" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Top tube — seat to head tube */}
      <line x1="32" y1="17" x2="46" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Fork — head tube to front axle */}
      <line x1="46" y1="12" x2="53" y2="29" stroke={color} strokeWidth="2" strokeLinecap="round" />

      {/* Head tube (small vertical) */}
      <line x1="46" y1="9" x2="46" y2="15" stroke={color} strokeWidth="2.5" strokeLinecap="round" />

      {/* Handlebar stem */}
      <line x1="46" y1="9" x2="48" y2="7" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Handlebar drop */}
      <line x1="45" y1="7" x2="51" y2="7" stroke={color} strokeWidth="1.8" strokeLinecap="round" />

      {/* Seat post */}
      <line x1="32" y1="14" x2="30" y2="10" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Saddle */}
      <line x1="27" y1="9" x2="34" y2="9" stroke={color} strokeWidth="2.2" strokeLinecap="round" />

      {/* Battery pack on down tube */}
      <rect x="35" y="18.5" width="7" height="4.5" rx="1.2" fill={color} opacity="0.9" />
      {/* Battery terminal nub */}
      <rect x="42" y="20" width="1.2" height="1.5" rx="0.4" fill={color} opacity="0.9" />

      {/* Lightning bolt (electric indicator) — small, on battery */}
      <path
        d="M38 17.5 L36.5 21 L38 21 L37 24 L39.5 20 L38 20 Z"
        fill="none"
        stroke={color}
        strokeWidth="0.6"
        strokeLinejoin="round"
        opacity="0.5"
      />
    </svg>
  );
}
