"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   The sticky list. On wide screens the four steps sit pinned on the
   left in the serif, with a small sage dot that glides to the step
   you are reading; on the right, each step scrolls past with a photo
   that slides in from below and its explanation. The active step
   turns full ink, the others stay pale. On phones it is a simple
   column of steps with their photos.
   Client reference: kopp "How it works: Sticky list" (steps pinned on
   the left, a dot showing where you are, the image switching with a
   clean slide).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit";
const PHOTOS = [
  { src: "/photos/lamp-adjust.jpg", alt: "A dentist adjusting the light over a patient", pos: "50% 50%" },
  { src: "/photos/team-xray.jpg", alt: "The dentists talking a patient through his X-ray", pos: "40% 40%" },
  { src: "/photos/team-monitor.jpg", alt: "Dentists looking at an X-ray on screen", pos: "50% 40%" },
  { src: "/photos/teen-chat.jpg", alt: "A dentist explaining the options to a patient", pos: "60% 40%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);

  useGsap(ref, (root) => {
    gsap.utils.toArray<HTMLElement>("[data-step]", root).forEach((el, i) => {
      ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) });
      gsap.fromTo(el.querySelector("[data-pic]"), { clipPath: "inset(100% 0% 0% 0% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "power3.out", duration: 1.2, scrollTrigger: { trigger: el, start: "top 80%", once: true } });
    });
  });

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="visit-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.03em]">
            {TITLE}
          </h2>
          <ol aria-hidden="true" className="relative mt-10 hidden gap-4 lg:grid">
            {VISIT_STEPS.map((s, i) => (
              <li key={s.title} className={`f-head flex items-center gap-4 text-[clamp(1.4rem,2vw,1.9rem)] transition-[color,transform] duration-500 ease-site ${i === active ? "translate-x-2 text-foreground" : "text-foreground/30"}`}>
                <span className={`size-3 shrink-0 rounded-full transition-[background-color,transform] duration-500 ${i === active ? "scale-100 bg-accent" : "scale-50 bg-foreground/20"}`} />
                {s.title}
              </li>
            ))}
          </ol>
          <div className="mt-10 hidden lg:block">
            <Button href="/visit">Book your first visit</Button>
          </div>
        </div>

        <ol className="grid gap-16 lg:gap-28">
          {VISIT_STEPS.map((s, i) => (
            <li data-step key={s.title}>
              <div data-pic className="relative aspect-[16/11] overflow-hidden rounded-[24px]">
                <Image src={PHOTOS[i].src} alt={PHOTOS[i].alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" style={{ objectPosition: PHOTOS[i].pos }} />
              </div>
              <h3 className="mt-6 text-[clamp(1.8rem,3vw,2.5rem)] font-medium tracking-[-0.02em] lg:sr-only">{s.title}</h3>
              <p className="mt-3 max-w-lg text-[19px] leading-[1.6] lg:mt-6">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="lg:hidden">
          <Button href="/visit">Book your first visit</Button>
        </div>
      </div>
    </section>
  );
}
