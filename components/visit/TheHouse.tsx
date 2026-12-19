"use client";

/* ==================================================================
   FINDING US + THE WEEK (visit page)
   ------------------------------------------------------------------
   <TheHouse />  id="find-us"

   Left, the address set like the practice's letterhead, with the
   open/closed line, phone and directions. Right, the map in a tall
   rounded window that opens wider as it scrolls in.
   Under them, the week drawn as seven slats on a day from 06:00 to
   20:00: each open day is a eucalyptus bar from opening to closing
   time, today's bar in sage with a marker at the current time, closed
   days a short "Closed". The hours are readable as text too.

   TO CONFIRM: the hours (demo values in SITE.hours).
   ================================================================== */

import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { salonNow, WEEK } from "@/lib/hours";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const START = 6 * 60;
const END = 20 * 60;
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const pct = (m: number) => ((m - START) / (END - START)) * 100;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function TheHouse() {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const f = requestAnimationFrame(() => setNow(salonNow().minutes));
    return () => cancelAnimationFrame(f);
  }, []);

  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelector("[data-map]"), { clipPath: "inset(8% 14% 8% 14% round 200px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: { trigger: root, start: "top 80%", end: "top 25%", scrub: 0.6 } });
    gsap.from(root.querySelectorAll("[data-bar]"), { scaleY: 0, transformOrigin: "50% 0%", duration: 1.1, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: root.querySelector("[data-week]"), start: "top 80%", once: true } });
  });

  return (
    <section ref={ref} id="find-us" aria-labelledby="find-h" className="bg-surface py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <h2 id="find-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium tracking-[-0.03em]">
              On Koppie Alleen Road
            </h2>
            <address className="f-head mt-8 text-[clamp(1.6rem,2.6vw,2.2rem)] not-italic leading-[1.25]">
              {SITE.street}
              <br />
              {SITE.streetLine2}, {SITE.town}
              <br />
              {SITE.province}
            </address>
            <p className="mt-4 max-w-sm text-[17px] text-muted">{SITE.landmark}.</p>
          </div>
          <div>
            {open && (
              <p className="flex items-center gap-2.5 text-[17px] font-medium">
                <span aria-hidden="true" className={`size-2.5 rounded-full ${open.open ? "bg-accent" : "bg-muted"}`} />
                {open.line}
              </p>
            )}
            <a href={`tel:${SITE.phone.tel}`} className="f-head mt-2 block py-1 text-[clamp(2rem,3.4vw,2.8rem)] font-semibold tracking-[-0.02em] text-brand">
              {SITE.phone.display}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={SITE.maps} external>
                Directions
              </Button>
              <Button href={`mailto:${SITE.email}`} variant="light" arrow={false}>
                Email us
              </Button>
            </div>
          </div>
        </div>
        <div data-map className="h-[clamp(22rem,46vw,36rem)] overflow-hidden rounded-[28px] bg-white">
          <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>

      <div className="wrap mt-[clamp(4rem,8vw,6rem)]">
        <h3 className="f-head text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium">The week</h3>
        <ol data-week className="mt-8 grid grid-cols-7 gap-1.5 sm:gap-3">
          {WEEK.map((d, i) => {
            const today = open?.today === i;
            return (
              <li key={d.day} className="grid gap-3">
                <p className={`text-center text-[14px] font-semibold sm:text-[16px] ${today ? "text-brand" : ""}`}>
                  <span className="sm:hidden">{d.day.slice(0, 2)}</span>
                  <span className="hidden sm:inline">{d.day.slice(0, 3)}</span>
                </p>
                <div className="relative h-56 rounded-[14px] bg-white sm:h-72">
                  {!d.closed ? (
                    <span data-bar className={`absolute inset-x-1 rounded-[10px] sm:inset-x-2 ${today ? "bg-accent" : "bg-brand"}`} style={{ top: `${pct(toMin(d.open))}%`, height: `${pct(toMin(d.close)) - pct(toMin(d.open))}%` }}>
                      <span className="sr-only">
                        {d.day}: {d.open} to {d.close}
                      </span>
                    </span>
                  ) : (
                    <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[13px] font-medium text-muted [writing-mode:vertical-rl] sm:text-[15px] sm:[writing-mode:horizontal-tb]">
                      Closed
                    </span>
                  )}
                  {today && !d.closed && now !== null && now > START && now < END && <span aria-hidden="true" className="absolute inset-x-0 h-0.5 bg-foreground" style={{ top: `${pct(now)}%` }} />}
                </div>
                {!d.closed && (
                  <p className="tnum text-center text-[12px] leading-tight text-muted sm:text-[14px]">
                    {d.open}
                    <br />
                    {d.close}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-[16px] text-muted">{SITE.holidays}</p>
      </div>
    </section>
  );
}
