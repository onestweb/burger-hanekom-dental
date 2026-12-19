"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   <Hero />  id="hero"

   A curtain and a window. The page opens on a eucalyptus curtain where
   the four-cusp molar draws itself, one cusp lighting for each of the
   four dentists, with the name written beside it. The curtain then
   lifts and the molar's window opens into the practice's video, set
   in a rounded frame just inside the edge of the screen. The headline
   rises line by line from a blur in the bottom left, the doctors'
   names sit top right, and the dock button invites a visit.
   On scroll the frame shrinks slightly into a card as the next
   section slides up (kopp "Lassie shrinking hero").
   Client references: kopp heroes "Telha Clarke logo reveal" and
   "Lassie"; the v6 concept film for Burger & Hanekom.

   Under reduced motion: no curtain, the poster only, everything in
   place.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { MOLAR, SMILE } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";
import { DOCTORS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LINES = ["Four doctors.", "One family."];
const TEXT = "Burger & Hanekom has looked after families in Doorn for years. Four dentists under one roof, so there's always someone who knows you.";
const VIDEO = { src: "/video/hero.mp4", poster: "/video/hero-poster.jpg", label: "Two dentists treating a patient at the chair" };
const CUSPS = [
  { cx: 33, cy: 34 },
  { cx: 51, cy: 25 },
  { cx: 69, cy: 25 },
  { cx: 87, cy: 34 },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    const molar = root.querySelector<SVGPathElement>("[data-molar]")!;
    const smile = root.querySelector<SVGPathElement>("[data-smile]")!;
    [molar, smile].forEach((p) => gsap.set(p, { strokeDasharray: p.getTotalLength(), strokeDashoffset: p.getTotalLength() }));
    tl.to(molar, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut" })
      .to(smile, { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" }, "-=0.3")
      .from(root.querySelectorAll("[data-cusp]"), { scale: 0, transformOrigin: "50% 50%", stagger: 0.14, duration: 0.6, ease: "back.out(3)" }, "-=0.4")
      .from(root.querySelectorAll("[data-curtain-word]"), { yPercent: 110, stagger: 0.08, duration: 0.9 }, "-=0.6")
      .to(root.querySelector("[data-curtain]"), { yPercent: -100, duration: 1, ease: "expo.inOut" }, "+=0.1")
      .set(root.querySelector("[data-curtain]"), { autoAlpha: 0 })
      .fromTo(root.querySelector("[data-frame]"), { clipPath: "inset(30% 30% 30% 30% round 200px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.3, ease: "expo.inOut" }, "<0.05")
      .fromTo(root.querySelector("[data-frame] video"), { scale: 1.3 }, { scale: 1, duration: 1.8 }, "<")
      .from(root.querySelectorAll("[data-line]"), { yPercent: 110, filter: "blur(8px)", stagger: 0.1, duration: 1 }, "-=1")
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 20, stagger: 0.06, duration: 0.9 }, "-=0.8");
    // Lassie: the framed hero shrinks a touch as the page moves on
    gsap.to(root.querySelector("[data-frame]"), { scale: 0.93, borderRadius: 40, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative h-svh min-h-[40rem] bg-background p-2.5 sm:p-3.5">
      <div data-frame className="relative size-full overflow-hidden rounded-[28px] bg-foreground text-white">
        <video ref={video} className="absolute inset-0 size-full object-cover motion-reduce:hidden" src={VIDEO.src} poster={VIDEO.poster} muted loop playsInline autoPlay preload="metadata" aria-label={VIDEO.label} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={VIDEO.poster} alt={VIDEO.label} className="absolute inset-0 hidden size-full object-cover motion-reduce:block" />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgba(22,32,29,.38)]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(rgba(22,32,29,.55),transparent)]" /* taste-skill-ignore: neutral scrim under the transparent navbar */ />

        {/* The four doctors, top right */}
        <ul data-up className="absolute right-6 top-28 hidden gap-1 text-right text-[15px] text-white/85 md:grid lg:right-10">
          {DOCTORS.map((d) => (
            <li key={d.name}>{d.name}</li>
          ))}
        </ul>

        <div className="absolute inset-x-0 bottom-0 grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:p-14">
          <div>
            <h1 id="hero-heading" className="text-[clamp(3rem,8.4vw,8rem)] font-medium leading-[0.95] tracking-[-0.035em]">
              {LINES.map((l, i) => (
                <span key={l} className="block overflow-hidden pb-[0.06em]">
                  <span data-line className={`block ${i === 1 ? "italic text-[#bfe2d0]" : ""}`}>
                    {l}
                  </span>
                </span>
              ))}
            </h1>
            <p data-up className="mt-5 max-w-lg text-[18px] text-white/85">
              {TEXT}
            </p>
          </div>
          <div data-up className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="/contact" variant="light" size="lg">
              Book a visit
            </Button>
            <a href={`tel:${SITE.phone.tel}`} className="py-2 text-[17px] font-semibold underline decoration-[#bfe2d0] decoration-2 underline-offset-[6px]">
              {SITE.phone.display}
            </a>
          </div>
        </div>

        <button type="button" onClick={toggle} aria-pressed={!playing} aria-label={playing ? "Pause the video" : "Play the video"} className="absolute left-6 top-24 grid size-11 place-items-center rounded-full bg-white/20 text-white hover:bg-white/30 motion-reduce:hidden lg:left-10 lg:top-28">
          {playing ? (
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      {/* The curtain: the molar draws, one cusp per doctor */}
      <div data-curtain aria-hidden="true" className="curtain absolute inset-0 z-[60] grid place-items-center bg-brand text-white motion-reduce:hidden">
        <div className="flex flex-col items-center gap-6">
          <svg viewBox="14 12 92 100" className="h-[clamp(7rem,18vw,11rem)] w-auto">
            <path data-molar d={MOLAR} fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
            <path data-smile d={SMILE} fill="none" stroke="#bfe2d0" strokeWidth="5" strokeLinecap="round" />
            {CUSPS.map((c, i) => (
              <circle data-cusp key={i} cx={c.cx} cy={c.cy} r="3.4" fill="#bfe2d0" />
            ))}
          </svg>
          <p className="f-head flex gap-3 overflow-hidden text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium">
            {["Burger", "&", "Hanekom"].map((w) => (
              <span key={w} data-curtain-word className={`block ${w === "&" ? "italic text-[#bfe2d0]" : ""}`}>
                {w}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
