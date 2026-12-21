"use client";

/* ==================================================================
   04 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   Stacking rows. Each reason is a wide band of its own colour with
   a large serif title, a sentence and a photo. As you scroll, each
   band sticks just under the navbar and the next one slides up over
   it, so the four pile up like pages of a file; the band underneath
   darkens and shrinks back a little as it is covered.
   On phones the same stack, with the photo above the words.
   Client reference: kopp services "OH Architecture" (each row slides
   over the previous one as you scroll).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "What you can expect here";
const REASONS = [
  { title: "Ask for a dentist by name", text: "Prefer someone you have seen before? Say so when you request a time, and reception will check when they are available.", src: "/photos/team-monitor.jpg", alt: "Two dentists going through a patient's X-ray on screen", pos: "50% 40%", bg: "#eaf3ef", fg: "#16201d" },
  { title: "One request for several people", text: "Add each person to the same request. Reception checks the diary and confirms what is possible.", src: "/photos/team-xray.jpg", alt: "Dentists talking a patient through his X-ray", pos: "40% 40%", bg: "#cfe3d8", fg: "#16201d" },
  { title: "Findings in plain words", text: "The dentist explains what was found and what each option involves, so you can ask about it before you decide.", src: "/photos/teen-chat.jpg", alt: "A dentist talking a young patient through his visit", pos: "60% 40%", bg: "#2e6b5e", fg: "#ffffff" },
  { title: "A clear next step", text: "Before you leave, ask what should happen next, what can wait and when to come back.", src: "/photos/teen-model.jpg", alt: "A dentist showing a teenager how to brush on a model", pos: "50% 40%", bg: "#16201d", fg: "#ffffff" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root);
    rows.forEach((row, i) => {
      const next = rows[i + 1];
      if (!next) return;
      gsap.to(row.querySelector("[data-inner]"), { scale: 0.94, opacity: 0.55, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true } });
    });
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="px-2.5 pb-[clamp(5rem,10vw,8rem)] sm:px-3.5">
      <h2 id="why-h" className="wrap pb-10 text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.03em]">
        {TITLE}
      </h2>
      <ol>
        {REASONS.map((r) => (
          <li key={r.title} data-row className="sticky top-20 h-[min(78svh,42rem)] min-h-[30rem]">
            <div data-inner className="grid size-full origin-top gap-6 overflow-hidden rounded-[28px] p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:p-14" style={{ background: r.bg, color: r.fg }}>
              <div className="relative order-first min-h-[12rem] overflow-hidden rounded-[20px] lg:order-last">
                <Image src={r.src} alt={r.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" style={{ objectPosition: r.pos }} />
              </div>
              <div className="flex flex-col justify-end">
                <h3 className="text-[clamp(2.2rem,5.2vw,5rem)] font-medium leading-[0.98] tracking-[-0.03em]">{r.title}</h3>
                <p className="mt-5 max-w-md text-[18px] leading-[1.55] opacity-85">{r.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
