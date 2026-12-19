"use client";

/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  id="practice"

   A letter from the practice, set like good stationery: a large
   opening line in the serif with an italic phrase, then the body in
   two columns with a big initial letter, signed by the four doctors.
   Beside it, a tall photo slides up inside its frame as you scroll
   (parallax), with a short caption. No cards.
   Client references: Lazman Studio editorial layouts, kopp
   "Parallax" (keep it subtle, it gives a flat page depth).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { DOCTORS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const OPENING = ["A family practice,", "run by a family of dentists."];
const BODY = [
  "Burger & Hanekom is a general dental practice at 211 Koppie Alleen Road in Doorn. Four dentists share the building, the records and the same way of working, so whoever you see already knows your history.",
  "We look after whole families here: children's first check-ups, grandparents' dentures, and everything in between. Every visit starts with a proper look and a plan explained in plain words, with the cost before the work.",
];
const PHOTO = { src: "/photos/clip-1.jpg", alt: "Two dentists working together at the chair", pos: "55% 40%", caption: "Two of the four, at the chair" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: root, start: "top 72%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 26, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-body]"), start: "top 82%", once: true } });
    gsap.fromTo(root.querySelector("[data-pic] img"), { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: { trigger: root.querySelector("[data-pic]"), start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo(root.querySelector("[data-pic]"), { clipPath: "inset(14% 8% 14% 8% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: { trigger: root.querySelector("[data-pic]"), start: "top 92%", end: "top 40%", scrub: 0.6 } });
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="py-[clamp(6rem,13vw,11rem)]">
      <div className="wrap grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
        <div>
          <h2 id="practice-h" className="text-[clamp(2.4rem,5.2vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.03em]">
            {OPENING.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <span data-line className={`block ${i === 1 ? "italic text-brand" : ""}`}>
                  {l}
                </span>
              </span>
            ))}
          </h2>
          <div data-body className="mt-12 grid gap-8 md:grid-cols-2">
            {BODY.map((b, i) => (
              <p data-up key={b.slice(0, 20)} className={`text-[18px] leading-[1.65] ${i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-heading-face)] first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:text-brand" : ""}`}>
                {b}
              </p>
            ))}
          </div>
          <div data-up className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <p className="f-head text-[22px] italic text-muted">
              With care, {DOCTORS.map((d) => d.short.split(" ").pop()).join(", ").replace(/, ([^,]*)$/, " and $1")}
            </p>
            <Button href="/treatments">Our treatments</Button>
          </div>
        </div>

        <figure className="lg:pt-24">
          <div data-pic className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image src={PHOTO.src} alt={PHOTO.alt} fill sizes="(min-width:1024px) 32vw, 100vw" className="scale-[1.2] object-cover" style={{ objectPosition: PHOTO.pos }} />
          </div>
          <figcaption className="mt-3 text-[15px] text-muted">{PHOTO.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
