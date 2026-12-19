"use client";

/* ==================================================================
   05 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   Rows that grow their pictures. Each treatment is a row with its
   name in the serif and a little strip of three small photos at the
   end. Hover or focus a row and its name turns italic and teal while
   the photos open out, larger, as if the row were a drawer of
   pictures; the one-line summary slides in under the name. On phones
   the photos sit small under each name.
   Client reference: kopp services "Griflan" (hovering a row enlarges
   the images and reveals more of them).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Care for every age";
const TEXT = "General dentistry for the whole family. Every treatment starts with a check-up and a plan you understand.";
const ROWS: { id: string; pics: string[] }[] = [
  { id: "check-up", pics: ["dentist-patient-light", "face-shield-exam", "clip-1"] },
  { id: "cleaning", pics: ["hygienist-explaining", "smile-photo", "patient-chair-view"] },
  { id: "fillings", pics: ["dentist-loupes", "braces-closeup", "microscope-treatment"] },
  { id: "crowns", pics: ["two-dentists-scan", "dentist-loupes", "clip-1"] },
  { id: "children", pics: ["patient-chair-view", "smile-photo", "hygienist-explaining"] },
  { id: "dentures", pics: ["hygienist-explaining", "two-dentists-scan", "surgery-room-team"] },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const items = ROWS.map((r) => ({ ...r, t: TREATMENTS.find((t) => t.id === r.id)! })).filter((r) => r.t);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-row]"), { autoAlpha: 0, y: 40, duration: 1, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: root.querySelector("ul"), start: "top 82%", once: true } });
  });

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="bg-surface py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 id="services-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium tracking-[-0.03em]">
            {TITLE}
          </h2>
          <p className="max-w-md text-[18px] text-muted">{TEXT}</p>
        </div>

        <ul className="mt-14">
          {items.map(({ id, t, pics }) => (
            <li data-row key={id}>
              <Link href={`/treatments#${id}`} className="group grid items-center gap-4 py-5 md:grid-cols-[1fr_auto] md:gap-10">
                <span>
                  <span className="f-head block text-[clamp(1.9rem,3.6vw,3.3rem)] font-medium leading-[1.02] tracking-[-0.025em] transition-colors duration-500 group-hover:italic group-hover:text-brand group-focus-visible:italic">
                    {t.name}
                  </span>
                  <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-site group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                    <span className="overflow-hidden">
                      <span className="block pt-2 text-[17px] text-muted">
                        {t.short} <span className="text-foreground">{t.time}.</span>
                      </span>
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className="flex gap-2">
                  {pics.map((p, k) => (
                    <span key={p + k} className="relative block h-14 w-11 overflow-hidden rounded-[10px] transition-[width,height] duration-700 ease-site md:h-16 md:w-12 md:group-hover:h-32 md:group-hover:w-24 md:group-focus-visible:h-32 md:group-focus-visible:w-24" style={{ transitionDelay: `${k * 50}ms` }}>
                      <Image src={`/photos/${p}-sm.jpg`} alt="" fill sizes="96px" className="object-cover" />
                    </span>
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Button href="/treatments">Every treatment</Button>
        </div>
      </div>
    </section>
  );
}
