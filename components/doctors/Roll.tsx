"use client";

/* ==================================================================
   ROLL CALL (doctors page)
   ------------------------------------------------------------------
   <Roll />  id="roll"

   The four names, set as large as the page allows, one per row like
   the board in the waiting room. Each row carries its doctor's mint
   tone from the home page. As a row crosses the middle of the screen
   its name slides in from its side and its tone fills from the left;
   hovering a row on desktop lifts a round monogram out of it.
   No portraits: the practice has not supplied any, and no stranger is
   ever shown as one of the doctors.

   TO CONFIRM: full names, qualifications and each doctor's focus.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { DOCTORS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TONES = ["#dcebe3", "#7fae97", "#2e6b5e", "#16201d"];
const INK = ["#16201d", "#16201d", "#ffffff", "#ffffff"];
const INTRO = "Two Burgers, a Hanekom and a Limbach. Four dentists in one building on Koppie Alleen Road, sharing one reception and one way of working.";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Roll() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-row]").forEach((row, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", end: "top 45%", scrub: 0.6 } });
      tl.fromTo(row.querySelector("[data-fill]"), { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0).fromTo(row.querySelector("[data-name]"), { xPercent: i % 2 ? 12 : -12, autoAlpha: 0.2 }, { xPercent: 0, autoAlpha: 1, ease: "none" }, 0);
    });
  });

  return (
    <section ref={ref} id="roll" aria-labelledby="roll-h" className="py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap mb-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 id="roll-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium tracking-[-0.03em]">
          Who works here
        </h2>
        <p className="max-w-lg text-[18px] text-muted">{INTRO}</p>
      </div>
      <ul className="grid gap-2 px-2 sm:gap-3 sm:px-3">
        {DOCTORS.map((d, i) => (
          <li key={d.name} data-row className="group relative overflow-hidden rounded-[28px] bg-surface" style={{ color: INK[i] }}>
            <span data-fill aria-hidden="true" className="absolute inset-0 origin-left" style={{ background: TONES[i] }} />
            <div className={`relative grid gap-4 px-6 py-8 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:py-10 ${i % 2 ? "lg:text-right" : ""}`}>
              <p data-name className={`f-head text-[clamp(2.6rem,9vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.04em] ${i % 2 ? "lg:order-2" : ""}`}>
                {d.name}
              </p>
              <div className={`flex items-center gap-5 ${i % 2 ? "lg:order-1 lg:flex-row-reverse" : ""}`}>
                <span aria-hidden="true" className="f-head grid size-20 shrink-0 place-items-center rounded-full text-[28px] font-semibold transition-transform duration-500 ease-site group-hover:-translate-y-2 group-hover:scale-110" style={{ background: INK[i], color: TONES[i] }}>
                  {d.short.split(" ").map((w) => w[0]).join("")}
                </span>
                <p className="max-w-[15rem] text-[16px] leading-snug opacity-85">
                  {d.note}. Ask for {d.short} by name when you book.
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
