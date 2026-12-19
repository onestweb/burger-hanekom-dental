"use client";

/* ==================================================================
   SLAT HERO (the opening of every inner page)
   ------------------------------------------------------------------
   <SlatHero title="..." text="..." photos={[a, b, c, d]} />

   Burger & Hanekom's mark has four cusps, the practice has four
   doctors, so every inner page opens on four slats of photograph.
   They rise one after the other on load, the title sits across them
   on a mint band, and as the page scrolls the slats drift apart at
   different speeds. id="hero" keeps the navbar see-through over it.
   On phones the four slats stay, shorter, under the title.
   ================================================================== */

import { useRef, type ReactNode } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";

type Pic = { src: string; alt: string; pos?: string };
type Props = { title: string; text: string; photos: [Pic, Pic, Pic, Pic]; children?: ReactNode };

const DRIFT = [-6, 4, -10, 7];

export default function SlatHero({ title, text, photos, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const slats = root.querySelectorAll("[data-slat]");
    gsap.from(slats, { yPercent: 40, clipPath: "inset(100% 0% 0% 0% round 28px)", duration: 1.4, ease: "expo.out", stagger: 0.09 });
    revealWords(root.querySelectorAll("[data-word]"), 0.3);
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 20, duration: 1, delay: 0.6, ease: "power3.out" });
    slats.forEach((s, i) =>
      gsap.to(s, { yPercent: DRIFT[i], ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } }),
    );
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="page-h" className="relative overflow-hidden bg-header-background pt-32 text-white lg:pt-40">
      <div className="wrap relative z-10 grid gap-6 pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:pb-14">
        <h1 id="page-h" className="text-[clamp(2.6rem,6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.03em]">
          <SplitWords>{title}</SplitWords>
        </h1>
        <div data-up className="grid gap-6">
          <p className="max-w-md text-[18px] text-white/85">{text}</p>
          {children}
        </div>
      </div>
      <div className="grid h-[clamp(15rem,42vw,30rem)] grid-cols-4 gap-2 px-2 sm:gap-3 sm:px-3">
        {photos.map((p, i) => (
          <div key={p.src} data-slat className="h-[115%]" style={{ marginTop: `${[2, 0, 3, 1][i]}rem` }}>
            <Photo src={p.src} alt={p.alt} position={p.pos} priority reveal={false} className="h-full !rounded-[28px]" sizes="25vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
