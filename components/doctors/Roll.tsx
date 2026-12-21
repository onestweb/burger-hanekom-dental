"use client";

/* ==================================================================
   ROLL CALL (doctors page)
   ------------------------------------------------------------------
   <Roll />  id="dentists"

   The four names, set as large as the page allows, one per row like
   the board in the waiting room. Each row carries its doctor's mint
   tone from the home page. As a row crosses the middle of the screen
   it opens from the left and its name slides in from its side;
   hovering a row on desktop lifts its round portrait.
   The portraits are stock stand-ins (lib/samples.ts), marked as such.

   TO CONFIRM: full names, qualifications and each doctor's focus.
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { DOCTORS } from "@/lib/content";
import { TEAM } from "@/lib/samples";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TONES = ["#dcebe3", "#7fae97", "#2e6b5e", "#16201d"];
const INK = ["#16201d", "#16201d", "#ffffff", "#ffffff"];
const INTRO = "Two Burgers, a Hanekom and a Limbach. Four dentists at one address on Koppie Alleen Road. Their qualifications and HPCSA registrations will be added here from the practice's own records.";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Roll() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-row]").forEach((row, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", end: "top 45%", scrub: 0.6 } });
      tl.fromTo(row, { clipPath: "inset(0% 100% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none" }, 0).fromTo(row.querySelector("[data-name]"), { xPercent: i % 2 ? 12 : -12, autoAlpha: 0.2 }, { xPercent: 0, autoAlpha: 1, ease: "none" }, 0);
    });
  });

  return (
    <section ref={ref} id="dentists" aria-labelledby="roll-h" className="py-section">
      <div className="wrap mb-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 id="roll-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium tracking-[-0.03em]">
          Who works here
        </h2>
        <p className="max-w-lg text-[18px] text-muted">{INTRO}</p>
      </div>
      <ul className="grid gap-2 px-2 sm:gap-3 sm:px-3">
        {DOCTORS.map((d, i) => (
          <li key={d.name} data-row className="group relative overflow-hidden rounded-[28px]" style={{ color: INK[i], background: TONES[i] }}>
            <div className={`relative grid gap-4 px-6 py-8 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:py-10 ${i % 2 ? "lg:text-right" : ""}`}>
              <p data-name className={`f-head text-[clamp(2.6rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.04em] ${i % 2 ? "lg:order-2" : ""}`}>
                {d.name}
              </p>
              <div className={`flex items-center gap-5 ${i % 2 ? "lg:order-1 lg:flex-row-reverse" : ""}`}>
                <span className="relative size-28 shrink-0 overflow-hidden rounded-[28px] transition-transform duration-500 ease-site group-hover:-translate-y-2 group-hover:scale-110 lg:size-36">
                  <Image src={TEAM[i].photo} alt="Stand-in portrait of a dentist" fill sizes="9rem" className="object-cover" style={{ objectPosition: TEAM[i].pos }} />
                </span>
                <p className="w-[13rem] text-[16px] leading-snug opacity-85">
                  {d.note}. Ask for {d.short} by name in your request.
                  <span className="mt-1 block text-[14px]">Sample photo</span>
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
