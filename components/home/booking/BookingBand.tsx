"use client";

/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   The frosted close. The invitation fills the screen over a photo in
   the rounded frame, then shrinks back as you keep scrolling, while the
   footer slides up over its lower edge on frosted glass so the photo
   still glows softly through.
   Client reference: kopp footers "Frosted glass footer" (the CTA
   shrinks as you scroll, then the footer slides over it with a blur).
   Behind the words, a field of mint dots swells where the pointer
   passes (after Framer "Dot Grid Background").
   ================================================================== */

import Image from "next/image";
import DotField from "@/components/fx/DotField";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

export default function BookingBand({
  title = "Request a visit with us.",
  text = "For yourself or for several of you. Reception checks the diary and confirms the times.",
  photo = { src: "/photos/clip-1.jpg", alt: "Two dentists caring for a patient", pos: "55% 40%" },
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-line]"), { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: root, start: "top 55%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 22, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 45%", once: true } });
    // Once it fills the screen, it shrinks back while the footer covers it
    gsap.to(root.querySelector("[data-card]"), { scale: 0.88, borderRadius: 48, ease: "none", scrollTrigger: { trigger: root, start: "center top", end: "bottom top", scrub: true } });
  });

  const words = title.split(" ");
  const half = Math.ceil(words.length / 2);

  return (
    <section ref={ref} id="book-now" aria-labelledby="book-now-h" className="relative z-0 h-svh min-h-[36rem] p-2.5 pb-28 sm:p-3.5 sm:pb-28">
      <div data-card className="pointer-events-auto relative size-full overflow-hidden rounded-[28px] text-white">
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: photo.pos }} />
        <div className="absolute inset-0 bg-[rgba(22,32,29,.55)]" />
        <DotField className="absolute inset-0 size-full" color="#bfe2d0" gap={30} reach={170} />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14">
          <h2 id="book-now-h" className="text-[clamp(3rem,8vw,7.6rem)] font-medium leading-[0.95] tracking-[-0.035em]">
            {[words.slice(0, half).join(" "), words.slice(half).join(" ")].filter(Boolean).map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <span data-line className={`block ${i === 1 ? "italic text-[#bfe2d0]" : ""}`}>
                  {l}
                </span>
              </span>
            ))}
          </h2>
          <p data-up className="mt-5 max-w-md text-[19px] text-white/85">
            {text}
          </p>
          <div data-up className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4">
            <Button href={`tel:${SITE.phone.tel}`} variant="light" size="lg">
              Call {SITE.phone.display}
            </Button>
            <Button href={whatsappHref("Hi Burger & Hanekom, I'd like to book an appointment.")} external variant="sage" size="lg">
              WhatsApp us
            </Button>
            <a href="/#book" className="py-2 text-[17px] font-semibold underline decoration-[#bfe2d0] decoration-2 underline-offset-[6px]">
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
