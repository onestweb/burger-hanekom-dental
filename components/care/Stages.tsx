"use client";

/* ==================================================================
   TREATMENTS BY NEED (Treatments page)
   ------------------------------------------------------------------
   <Stages />  id="stages"; each group has its own id (#prevention,
   #repair, #pain, #replace, #appearance) and each treatment keeps its
   id, so links like /treatments#fillings land on it.

   The treatments are set out by what the visitor needs. One big word
   for the group sits in the left column and stays while that group's
   treatments scroll past on the right; on phones it heads the group.
   A bar at the top lets the visitor tick what they came for: those
   groups stay bright and the others fade back.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import { useRef, useState } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import TreatmentFacts from "@/components/ui/treatment/TreatmentFacts";
import { EXAM_NOTE, GROUPS, TREATMENTS, type Group } from "@/lib/content";
import Button from "@/components/buttons/Button";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LOOK: Partial<Record<Group, { word: string; photo: { src: string; alt: string; pos: string } }>> = {
  prevention: { word: "Prevent", photo: { src: "/photos/teen-brush.jpg", alt: "A dentist showing a patient how to brush on a model", pos: "55% 40%" } },
  repair: { word: "Repair", photo: { src: "/photos/team-monitor.jpg", alt: "Two dentists going through a patient's X-ray on screen", pos: "50% 40%" } },
  pain: { word: "Assess", photo: { src: "/photos/lamp-adjust.jpg", alt: "A dentist adjusting the lamp over a patient", pos: "50% 30%" } },
  replace: { word: "Replace", photo: { src: "/photos/senior-check.jpg", alt: "A dentist examining an older patient's teeth", pos: "45% 40%" } },
  appearance: { word: "Refresh", photo: { src: "/photos/teen-chat.jpg", alt: "A dentist talking a patient through the options", pos: "60% 40%" } },
};
const STAGES = GROUPS.flatMap((g) => {
  const look = LOOK[g.id];
  const items = TREATMENTS.filter((t) => t.group === g.id);
  return look && items.length ? [{ ...g, ...look, items }] : [];
});

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Stages() {
  const ref = useRef<HTMLElement | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-stage]").forEach((s) => {
      gsap.from(s.querySelectorAll("[data-item]"), { y: 28, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: s, start: "top 70%", once: true } });
      gsap.fromTo(s.querySelector("[data-age]"), { yPercent: 25 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });

  return (
    <section ref={ref} id="stages" aria-labelledby="stages-h" className="pb-[clamp(4rem,9vw,7rem)]">
      <div className="sticky top-20 z-20 py-4">
        <div className="wrap">
          <div className="flex items-center gap-2 overflow-x-auto rounded-[22px] bg-foreground p-2 text-white [scrollbar-width:none] md:flex-wrap md:gap-3 [&::-webkit-scrollbar]:hidden">
            <h2 id="stages-h" className="shrink-0 px-3 text-[15px] font-semibold">
              What do you need?
            </h2>
            {STAGES.map((s) => {
              const on = picked.includes(s.id);
              return (
                <button key={s.id} type="button" aria-pressed={on} onClick={() => toggle(s.id)} className={`min-h-11 shrink-0 rounded-control px-4 text-[15px] font-medium transition-colors ${on ? "bg-accent text-foreground" : "bg-white/10 hover:bg-white/20"}`}>
                  {s.name}
                </button>
              );
            })}
            {picked.length > 0 && (
              <button type="button" onClick={() => setPicked([])} className="min-h-11 shrink-0 px-3 text-[15px] text-white/75 underline underline-offset-4">
                Show all
              </button>
            )}
          </div>
        </div>
      </div>

      {STAGES.map((s, n) => {
        const dim = picked.length > 0 && !picked.includes(s.id);
        return (
          <article key={s.id} id={s.id} data-stage aria-labelledby={`${s.id}-h`} className={`scroll-mt-40 transition-opacity duration-500 ${dim ? "opacity-30" : ""} ${n % 2 ? "bg-surface" : ""}`}>
            <div className="wrap grid gap-10 py-section lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="lg:sticky lg:top-44 lg:self-start">
                <p data-age aria-hidden="true" className="f-head text-[clamp(4rem,8.4vw,8rem)] font-medium leading-[0.9] tracking-[-0.05em] text-brand">
                  {s.word}
                </p>
                <h3 id={`${s.id}-h`} className="mt-6 text-[clamp(1.8rem,3vw,2.6rem)] font-medium">
                  {s.name}
                </h3>
                <p className="mt-3 max-w-sm text-[17px] text-muted">{s.intro}</p>
                <Photo src={s.photo.src} alt={s.photo.alt} position={s.photo.pos} className="mt-8 hidden aspect-[4/3] lg:block" sizes="40vw" />
              </div>
              <ul className="grid gap-3">
                {s.items.map((t) => {
                  return (
                    <li key={t.id} id={t.id} data-item className={`scroll-mt-44 rounded-[22px] p-6 sm:p-8 ${n % 2 ? "bg-white" : "bg-surface"}`}>
                      <h4 className="f-head text-[24px] font-semibold">{t.name}</h4>
                      <p className="mt-3 max-w-xl text-[17px]">{t.long}</p>
                      <TreatmentFacts t={t} className="mt-6" />
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        );
      })}

      <div className="wrap pt-[clamp(4rem,9vw,7rem)]">
        <div className="grid gap-6 rounded-card bg-foreground p-8 text-white sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h3 className="f-head text-[clamp(1.8rem,3vw,2.6rem)] font-medium">Not sure what you need?</h3>
            <p className="mt-3 max-w-xl text-[17px] text-white/80">{EXAM_NOTE} Ask for an assessment and the dentist will talk you through the options.</p>
          </div>
          <Button href="/#book" variant="light">
            Request an assessment
          </Button>
        </div>
      </div>
    </section>
  );
}
