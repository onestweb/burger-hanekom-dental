"use client";

/* ==================================================================
   04 TREATMENTS
   ------------------------------------------------------------------
   <Services />  id="services"

   The fan (after Framer "Interactive Fan Card"). Six photo cards are
   held like a hand of cards, fanned from one point below. Pointing
   at a card, tapping it, or using the arrows lifts it out of the
   hand, straightens it and brings it to the front; the treatment it
   stands for is written beside the hand with a short explanation and a link to
   the full explanation. As the section arrives the hand deals itself
   open from a single stack.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { GROUPS, TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Treatments, in plain words";
const TEXT = "General dentistry, starting with an examination. Pick a card to see what a treatment is for.";
const CARDS: { id: string; pic: string; pos?: string }[] = [
  { id: "check-up", pic: "teen-chat", pos: "60% 40%" },
  { id: "cleaning", pic: "teen-brush" },
  { id: "fillings", pic: "xray-teen" },
  { id: "crowns", pic: "team-monitor" },
  { id: "gums", pic: "teen-model" },
  { id: "dentures", pic: "senior-check" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState(0);
  const n = CARDS.length;
  const t = TREATMENTS.find((x) => x.id === CARDS[on].id)!;

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-card]"), { rotate: 0, x: 0, y: 60, autoAlpha: 0, duration: 1.3, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: root.querySelector("[data-hand]"), start: "top 80%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  const go = (d: number) => setOn((v) => (v + d + n) % n);

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="overflow-x-clip bg-surface py-section">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div data-hand className="relative mx-auto h-[27rem] w-full max-w-[40rem] sm:h-[34rem]" onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
          {CARDS.map((c, i) => {
            const off = i - (n - 1) / 2;
            const active = i === on;
            const tr = TREATMENTS.find((x) => x.id === c.id)!;
            return (
              <button
                key={c.id}
                type="button"
                data-card
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                onClick={() => setOn(i)}
                aria-label={tr.name}
                aria-pressed={active}
                className="absolute bottom-6 left-1/2 aspect-[3/4] w-[42%] max-w-[15rem] origin-[50%_170%] overflow-hidden rounded-[22px] transition-[transform,box-shadow] duration-700 ease-site"
                style={{
                  transform: `translateX(-50%) rotate(${active ? 0 : off * 11}deg) translateY(${active ? -56 : Math.abs(off) * 6}px) scale(${active ? 1.12 : 1})`,
                  zIndex: active ? 20 : 10 - Math.abs(Math.round(off)),
                  boxShadow: active ? "0 30px 60px -24px rgba(22,32,29,.5)" : "none",
                }}
              >
                <Image src={`/photos/${c.pic}.jpg`} alt="" fill sizes="220px" className="object-cover" style={{ objectPosition: c.pos ?? "50% 40%" }} />
                <span className="absolute inset-x-0 bottom-0 bg-[rgba(22,32,29,.6)] px-3 py-2 text-left text-[14px] font-semibold text-white">{tr.name.split(" and ")[0]}</span>
              </button>
            );
          })}
        </div>

        <div>
          <h2 id="services-h" data-up className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.03em]">{TITLE}</h2>
          <p data-up className="mt-4 max-w-md text-[18px] text-muted">{TEXT}</p>
          <div data-up className="mt-10 rounded-[28px] bg-background p-7" aria-live="polite">
            <p className="text-[15px] font-semibold text-brand">{GROUPS.find((g) => g.id === t.group)?.name}</p>
            <h3 className="mt-2 text-[28px] font-medium leading-tight tracking-[-0.02em]">{t.name}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{t.long}</p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <Link href={`/treatments#${t.id}`} className="text-[17px] font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">
                More about this
              </Link>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous treatment" className="grid size-11 place-items-center rounded-full bg-surface text-[20px] transition-colors hover:bg-surface-hover">←</button>
                <button type="button" onClick={() => go(1)} aria-label="Next treatment" className="grid size-11 place-items-center rounded-full bg-foreground text-[20px] text-background transition-transform active:scale-95">→</button>
              </div>
            </div>
          </div>
          <div data-up className="mt-8">
            <Button href="/treatments">Every treatment</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
