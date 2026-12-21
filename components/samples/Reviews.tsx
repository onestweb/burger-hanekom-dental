"use client";

/* ==================================================================
   PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   Four soft cards, one per cusp of the molar, in the practice's
   greens. The two columns drift past each other as you scroll. Entries
   are samples (lib/samples.ts).
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { REVIEWS } from "@/lib/samples";

const TONES = [
  { bg: "#dcebe3", fg: "#16201d" },
  { bg: "#2e6b5e", fg: "#ffffff" },
  { bg: "#7fae97", fg: "#16201d" },
  { bg: "#16201d", fg: "#ffffff" },
];

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const st = { trigger: root.querySelector("[data-grid]"), start: "top bottom", end: "bottom top", scrub: true };
    gsap.fromTo(root.querySelector("[data-a]"), { y: 60 }, { y: -40, ease: "none", scrollTrigger: st });
    gsap.fromTo(root.querySelector("[data-b]"), { y: -20 }, { y: 70, ease: "none", scrollTrigger: { ...st } });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="reviews-h" className="max-w-[12ch] text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.03em]">
          Heard in the waiting room
        </h2>
        <div data-grid className="mt-16 grid gap-3 md:grid-cols-2">
          {[0, 1].map((col) => (
            <ul key={col} {...(col ? { "data-b": "" } : { "data-a": "" })} className="grid content-start gap-3">
              {REVIEWS.map((r, i) =>
                i % 2 !== col ? null : (
                  <li key={r.name} className="rounded-[28px] p-7 sm:p-10" style={{ background: TONES[i].bg, color: TONES[i].fg }}>
                    <blockquote className="text-balance f-head text-[clamp(1.4rem,2.2vw,2rem)] font-medium leading-[1.3] tracking-[-0.015em]">{r.text}</blockquote>
                    <p className="mt-8 text-[17px] font-semibold">{r.name}</p>
                    <p className="text-[15px] opacity-85">{r.about}. Sample review</p>
                  </li>
                ),
              )}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
