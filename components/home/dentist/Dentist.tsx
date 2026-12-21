"use client";

/* ==================================================================
   03 THE FOUR DOCTORS
   ------------------------------------------------------------------
   <Dentist />  id="dentist" (nav and footer: "Meet the dentists")

   Four columns of colour, one per dentist, running the full width of
   the page from mint to eucalyptus to ink, like the four cusps of the
   molar. Each name is set large and turned on its side. Hovering,
   focusing or tapping a column widens it and opens its details; as the
   section scrolls in, the columns rise one after the other.
   On phones the four become wide bands, one under the other, with
   the name set across.
   Client references: kopp services "Vooban" (rows that expand) and
   "Griflan"; Lazman Studio "Team: The Masthead".

   TO CONFIRM: full names, qualifications and each dentist's focus.
   No portraits until the practice supplies real ones, so no stranger
   is ever shown as one of the doctors.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { DOCTORS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Four dentists, one practice";
const TEXT = "Four dentists see patients at Burger & Hanekom. Ask for the one you know, or let reception tell you who is available.";
const TONES = [
  { bg: "#dcebe3", fg: "#16201d" },
  { bg: "#7fae97", fg: "#16201d" },
  { bg: "#2e6b5e", fg: "#ffffff" },
  { bg: "#16201d", fg: "#ffffff" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(0);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-col]"), { yPercent: 30, autoAlpha: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: root.querySelector("[data-cols]"), start: "top 80%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="pb-[clamp(5rem,10vw,8rem)]">
      <div className="wrap grid gap-6 pb-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2 id="dentist-h" data-up className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.03em]">
          {TITLE}
        </h2>
        <p data-up className="max-w-md text-[18px] text-muted">
          {TEXT}
        </p>
      </div>

      <ul data-cols className="flex flex-col px-2.5 sm:px-3.5 lg:h-[34rem] lg:flex-row">
        {DOCTORS.map((d, i) => {
          const on = open === i;
          return (
            <li
              data-col
              key={d.name}
              className={`relative overflow-hidden transition-[flex-grow] duration-700 ease-site first:rounded-t-[28px] last:rounded-b-[28px] lg:first:rounded-l-[28px] lg:first:rounded-tr-none lg:last:rounded-r-[28px] lg:last:rounded-bl-none ${on ? "lg:flex-[2.6]" : "lg:flex-1"}`}
              style={{ background: TONES[i].bg, color: TONES[i].fg }}
            >
              <button type="button" onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} onClick={() => setOpen(i)} aria-expanded={on} className="flex size-full flex-col justify-between p-6 text-left lg:p-8">
                <span className="text-[15px] font-semibold opacity-80">{d.note}</span>
                <span className="f-head mt-10 block text-[clamp(2.2rem,8vw,3.4rem)] font-medium leading-[0.95] tracking-[-0.03em] lg:mt-0 lg:text-[clamp(2.6rem,3.6vw,3.8rem)] lg:[writing-mode:vertical-rl] lg:rotate-180">
                  {d.name}
                </span>
                <span className={`grid transition-[grid-template-rows,opacity] duration-700 ease-site ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 lg:grid-rows-[0fr]"}`}>
                  <span className="overflow-hidden">
                    <span className="block max-w-xs pt-4 text-[16px] leading-[1.55] opacity-90">
                      Dentist at Burger &amp; Hanekom. Ask for {d.name} by name in your request.
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
