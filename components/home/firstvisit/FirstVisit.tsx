"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   The process accordion (after Framer "Processes Accordion"). The
   four steps of a first visit are a list on the left; one step is
   open at a time. Opening a step sends the photo on the right to its
   new place: the picture squeezes into a slot and opens out again on
   the next photo, so the image seems to travel with the step. The
   open step carries a mint dot and its explanation. On phones the
   photo sits inside the open step.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit";
const TEXT = "Four steps, from your first message to a decision. Open one to see what happens.";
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
  const pic = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(0);
  const [shown, setShown] = useState(0);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  // The photo squeezes to a slot, swaps, and opens out again
  useEffect(() => {
    const el = pic.current;
    if (!el || open === shown) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(open); return; }
    const tl = gsap.timeline();
    tl.to(el, { clipPath: "inset(42% 12% 42% 12% round 999px)", duration: 0.45, ease: "power3.in" })
      .add(() => setShown(open))
      .to(el, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 0.8, ease: "expo.out" }, "+=0.05");
    return () => { tl.kill(); };
  }, [open, shown]);

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="py-section">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 id="visit-h" data-up className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.03em]">{TITLE}</h2>
          <p data-up className="mt-4 max-w-md text-[18px] text-muted">{TEXT}</p>

          <ul className="mt-10 grid gap-2">
            {VISIT_STEPS.map((s, i) => {
              const on = open === i;
              return (
                <li data-up key={s.title} className={`rounded-[22px] transition-colors duration-500 ${on ? "bg-surface" : "hover:bg-surface/60"}`}>
                  <button type="button" onClick={() => setOpen(i)} aria-expanded={on} className="flex w-full items-center gap-4 px-5 py-4 text-left">
                    <span aria-hidden className={`size-3 shrink-0 rounded-full transition-all duration-500 ${on ? "scale-125 bg-brand" : "bg-border-strong"}`} />
                    <span className="flex-1 text-[20px] font-medium">{s.title}</span>
                    <span aria-hidden className={`text-[22px] leading-none text-brand transition-transform duration-500 ${on ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-site ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pl-12 text-[17px] leading-relaxed text-muted">{s.text}</p>
                      <div className="relative mx-5 mb-5 aspect-[4/3] overflow-hidden rounded-[20px] lg:hidden">
                        <Image src={PHOTOS[i].src} alt={PHOTOS[i].alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: PHOTOS[i].pos }} />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div data-up className="mt-10">
            <Button href="/#book">Book your first visit</Button>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div ref={pic} className="relative aspect-[4/5] overflow-hidden" style={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}>
              <Image key={shown} src={PHOTOS[shown].src} alt={PHOTOS[shown].alt} fill sizes="45vw" className="object-cover" style={{ objectPosition: PHOTOS[shown].pos }} />
            </div>
            <p className="mt-3 text-[15px] text-muted" aria-live="polite">{VISIT_STEPS[shown].title}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
