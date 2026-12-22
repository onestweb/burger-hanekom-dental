"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   All four treatments at once in one big rounded square, a quarter
   each, like the four cusps of the molar in the logo. Every quarter
   has its own slider. Real cases from
   published dental articles, not patients of this practice
   (lib/samples.ts).
   ================================================================== */

import Compare from "@/components/ui/compare/Compare";
import Credit from "@/components/ui/compare/Credit";
import { CASES } from "@/lib/samples";

const CORNER = ["rounded-t-[28px] md:rounded-tr-none", "md:rounded-tr-[28px]", "md:rounded-bl-[28px]", "rounded-b-[28px] md:rounded-bl-none"];

export default function BeforeAfter() {
  return (
    <section id="before-after" aria-labelledby="ba-h" className="py-section">
      <div className="wrap grid gap-6 pb-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2 id="ba-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.03em]">
          Before and after
        </h2>
        <p className="max-w-md text-[18px] text-muted">Drag the divider on each photo to compare.</p>
      </div>
      <ul className="grid gap-2 px-2.5 sm:px-3.5 md:grid-cols-2">
        {CASES.map((c, i) => (
          <li key={c.id} className={`overflow-hidden bg-surface ${CORNER[i]}`}>
            <Compare item={c} className="aspect-[4/3] lg:aspect-[13/7]" sizes="(min-width:768px) 50vw, 100vw" />
            <div className="grid gap-1 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:gap-6">
              <h3 className="text-[clamp(1.4rem,2vw,1.9rem)] font-medium tracking-[-0.02em]">{c.name}</h3>
              <div>
                <p className="text-[17px] leading-[1.55] text-muted">{c.text}</p>
                <Credit item={c} className="mt-2 text-muted" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
