"use client";

/* ==================================================================
   CARE BY AGE (care page)
   ------------------------------------------------------------------
   <Stages />  id="stages"; each stage has its own id (#kids, #teens,
   #adults, #seniors) and each treatment keeps its old id so links
   like /care#fillings still land on it.

   A family practice sees the same family at every age, so the
   treatments are set out by life stage instead of by dental category.
   On desktop the age range sits huge in the left column and stays
   while that stage's treatments scroll past on the right; on phones
   it heads each stage. A bar at the top lets the visitor say who is
   coming ("me and my mother", "two kids"): the stages they ticked
   stay bright and the others fade back.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import { useRef, useState } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const STAGES = [
  { id: "kids", who: "Little ones", ages: "0–12", text: "Short, friendly visits that get children used to the chair before anything needs doing.", ids: ["children", "check-up", "cleaning"], photo: { src: "/photos/teen-brush.jpg", alt: "A dentist teaching a young patient how to brush on a model", pos: "55% 40%" } },
  { id: "teens", who: "Teenagers", ages: "13–19", text: "The years when sugar, sport and new habits meet. Regular check-ups catch the small things early.", ids: ["check-up", "cleaning", "fillings", "gums"], photo: { src: "/photos/xray-teen.jpg", alt: "A teenager having a dental X-ray taken", pos: "50% 35%" } },
  { id: "adults", who: "Adults", ages: "20–64", text: "Everything from a six-monthly clean to saving a cracked tooth, explained with its cost before anything is done.", ids: ["assessment", "cleaning", "gums", "fillings", "crowns", "root-canal", "whitening", "extractions"], photo: { src: "/photos/team-monitor.jpg", alt: "Two dentists going through a patient's X-ray on screen", pos: "50% 40%" } },
  { id: "seniors", who: "Over 65", ages: "65+", text: "Comfort first: gums, crowns, well-fitting dentures and gentle care for teeth that have worked hard.", ids: ["check-up", "gums", "crowns", "dentures", "extractions"], photo: { src: "/photos/senior-check.jpg", alt: "A dentist examining an older patient's teeth", pos: "45% 40%" } },
];
const BY_ID = Object.fromEntries(TREATMENTS.map((t) => [t.id, t]));

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Stages() {
  const ref = useRef<HTMLElement | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const seen = new Set<string>();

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
          <div className="flex flex-wrap items-center gap-2 rounded-[22px] bg-foreground p-2 text-white sm:gap-3">
            <h2 id="stages-h" className="px-3 text-[15px] font-semibold">
              Who&rsquo;s coming?
            </h2>
            {STAGES.map((s) => {
              const on = picked.includes(s.id);
              return (
                <button key={s.id} type="button" aria-pressed={on} onClick={() => toggle(s.id)} className={`min-h-11 rounded-control px-4 text-[15px] font-medium transition-colors ${on ? "bg-accent text-foreground" : "bg-white/10 hover:bg-white/20"}`}>
                  {s.who}
                </button>
              );
            })}
            {picked.length > 0 && (
              <button type="button" onClick={() => setPicked([])} className="min-h-11 px-3 text-[15px] text-white/75 underline underline-offset-4">
                Show everyone
              </button>
            )}
          </div>
        </div>
      </div>

      {STAGES.map((s, n) => {
        const dim = picked.length > 0 && !picked.includes(s.id);
        return (
          <article key={s.id} id={s.id} data-stage aria-labelledby={`${s.id}-h`} className={`scroll-mt-40 transition-opacity duration-500 ${dim ? "opacity-30" : ""} ${n % 2 ? "bg-surface" : ""}`}>
            <div className="wrap grid gap-10 py-[clamp(4rem,8vw,6.5rem)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="lg:sticky lg:top-44 lg:self-start">
                <p data-age aria-hidden="true" className="f-head text-[clamp(5rem,15vw,12rem)] font-medium leading-[0.8] tracking-[-0.05em] text-brand">
                  {s.ages}
                </p>
                <h3 id={`${s.id}-h`} className="mt-6 text-[clamp(1.8rem,3vw,2.6rem)] font-medium">
                  {s.who} <span className="sr-only">, ages {s.ages}</span>
                </h3>
                <p className="mt-3 max-w-sm text-[17px] text-muted">{s.text}</p>
                <Photo src={s.photo.src} alt={s.photo.alt} position={s.photo.pos} className="mt-8 hidden aspect-[4/3] lg:block" sizes="40vw" />
              </div>
              <ul className="grid gap-3">
                {s.ids.map((id) => {
                  const t = BY_ID[id];
                  if (!t) return null;
                  const first = !seen.has(id);
                  seen.add(id);
                  return (
                    <li key={id} id={first ? id : undefined} data-item className={`scroll-mt-44 rounded-[22px] p-6 sm:p-8 ${n % 2 ? "bg-white" : "bg-surface"}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h4 className="f-head text-[24px] font-semibold">{t.name}</h4>
                        <span className="text-[15px] font-medium text-brand">{t.time}</span>
                      </div>
                      <p className="mt-3 max-w-xl text-[17px]">{t.long}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        );
      })}
    </section>
  );
}
