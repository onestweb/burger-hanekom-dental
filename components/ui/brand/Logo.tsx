/* ==================================================================
   LOGO (Burger & Hanekom Dentists)
   ------------------------------------------------------------------
   <Mark className="size-10" />      the four-cusp molar with its smile
   <Logo tone="dark" />              "Burger [molar] Hanekom"

   From the brand kit: a lower molar drawn with four cusps (one for
   each dentist) and a sage smile inside it.
   ================================================================== */

export const MOLAR =
  "M24 44 C22 26 36 18 42 30 C46 16 56 16 60 30 C64 16 74 16 78 30 C84 18 98 26 96 44 C95 60 89 68 87 82 C85 96 83 106 75 106 C67 106 67 90 60 90 C53 90 53 106 45 106 C37 106 35 96 33 82 C31 68 25 60 24 44 Z";
export const SMILE = "M44 56 Q60 66 76 56";

export function Mark({ className = "", line = "var(--brand)", diag = "var(--accent)", heavy = false }: { className?: string; line?: string; diag?: string; heavy?: boolean }) {
  const w = heavy ? 8.5 : 6.5;
  return (
    <svg viewBox="14 12 92 100" className={className} aria-hidden="true">
      <path d={MOLAR} fill="none" stroke={line} strokeWidth={w} strokeLinejoin="round" />
      <path d={SMILE} fill="none" stroke={diag} strokeWidth={w} strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "var(--foreground)" : "#ffffff";
  const line = tone === "dark" ? "var(--brand)" : "#ffffff";
  const smile = tone === "dark" ? "var(--accent)" : "#9fd0b8";
  return (
    <span className={`f-head inline-flex items-center gap-[0.18em] font-semibold tracking-[-0.02em] ${className}`} style={{ color: ink }}>
      <span className="sr-only">Burger &amp; Hanekom Dentists</span>
      <span aria-hidden="true">Burger</span>
      <Mark heavy className="h-[0.9em] w-auto" line={line} diag={smile} />
      <span aria-hidden="true">Hanekom</span>
    </span>
  );
}
