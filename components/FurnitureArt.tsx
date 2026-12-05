type FurnitureArtProps = {
  category: string;
  className?: string;
};

export function FurnitureArt({ category, className }: FurnitureArtProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {category === "roperos" && (
        <>
          <rect x="52" y="22" width="136" height="136" rx="4" />
          <line x1="97" y1="22" x2="97" y2="158" />
          <line x1="143" y1="22" x2="143" y2="158" />
          <line x1="86" y1="86" x2="86" y2="98" />
          <line x1="108" y1="86" x2="108" y2="98" />
          <line x1="132" y1="86" x2="132" y2="98" />
          <line x1="154" y1="86" x2="154" y2="98" />
          <line x1="62" y1="158" x2="62" y2="174" />
          <line x1="178" y1="158" x2="178" y2="174" />
          <line x1="42" y1="174" x2="198" y2="174" />
        </>
      )}

      {category === "comodas" && (
        <>
          <rect x="62" y="48" width="116" height="112" rx="4" />
          <line x1="62" y1="84" x2="178" y2="84" />
          <line x1="62" y1="120" x2="178" y2="120" />
          <line x1="110" y1="66" x2="130" y2="66" />
          <line x1="110" y1="102" x2="130" y2="102" />
          <line x1="110" y1="138" x2="130" y2="138" />
          <line x1="72" y1="160" x2="72" y2="174" />
          <line x1="168" y1="160" x2="168" y2="174" />
          <line x1="52" y1="174" x2="188" y2="174" />
        </>
      )}

      {category === "peinadores" && (
        <>
          <rect x="56" y="96" width="128" height="64" rx="4" />
          <line x1="56" y1="128" x2="184" y2="128" />
          <line x1="112" y1="112" x2="128" y2="112" />
          <line x1="112" y1="144" x2="128" y2="144" />
          <rect x="82" y="20" width="76" height="60" rx="6" />
          <line x1="82" y1="94" x2="92" y2="84" />
          <line x1="158" y1="94" x2="148" y2="84" />
          <line x1="66" y1="160" x2="66" y2="174" />
          <line x1="174" y1="160" x2="174" y2="174" />
          <line x1="46" y1="174" x2="194" y2="174" />
        </>
      )}

      {category === "camas" && (
        <>
          <rect x="42" y="52" width="18" height="104" rx="4" />
          <rect x="60" y="144" width="138" height="12" rx="3" />
          <rect x="60" y="114" width="138" height="32" rx="6" />
          <rect x="72" y="100" width="38" height="16" rx="7" />
          <line x1="66" y1="156" x2="66" y2="172" />
          <line x1="192" y1="156" x2="192" y2="172" />
          <line x1="34" y1="174" x2="206" y2="174" />
        </>
      )}

      {category === "veladores" && (
        <>
          <rect x="76" y="70" width="88" height="90" rx="4" />
          <line x1="76" y1="112" x2="164" y2="112" />
          <line x1="108" y1="91" x2="132" y2="91" />
          <line x1="108" y1="133" x2="132" y2="133" />
          <line x1="86" y1="160" x2="86" y2="174" />
          <line x1="154" y1="160" x2="154" y2="174" />
          <line x1="66" y1="174" x2="174" y2="174" />
        </>
      )}

      {category === "vitrinas" && (
        <>
          <rect x="66" y="20" width="108" height="140" rx="4" />
          <line x1="66" y1="128" x2="174" y2="128" />
          <line x1="120" y1="20" x2="120" y2="128" />
          <line x1="76" y1="34" x2="110" y2="34" />
          <line x1="130" y1="34" x2="164" y2="34" />
          <line x1="76" y1="76" x2="110" y2="76" />
          <line x1="130" y1="76" x2="164" y2="76" />
          <line x1="106" y1="136" x2="106" y2="146" />
          <line x1="134" y1="136" x2="134" y2="146" />
          <line x1="76" y1="160" x2="76" y2="174" />
          <line x1="164" y1="160" x2="164" y2="174" />
          <line x1="56" y1="174" x2="184" y2="174" />
        </>
      )}

      {!["roperos", "comodas", "peinadores", "camas", "veladores", "vitrinas"].includes(
        category,
      ) && (
        <>
          <rect x="64" y="60" width="112" height="100" rx="6" />
          <line x1="64" y1="100" x2="176" y2="100" />
          <line x1="108" y1="80" x2="132" y2="80" />
          <line x1="108" y1="120" x2="132" y2="120" />
          <line x1="74" y1="160" x2="74" y2="174" />
          <line x1="166" y1="160" x2="166" y2="174" />
          <line x1="54" y1="174" x2="186" y2="174" />
        </>
      )}
    </svg>
  );
}
