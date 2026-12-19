/* Care by age: every treatment, set out by life stage, with the
   treatment questions. Sections live in components/care/ and visit/. */

import type { Metadata } from "next";
import Stages from "@/components/care/Stages";
import BookingBand from "@/components/home/booking/BookingBand";
import SlatHero from "@/components/inner/SlatHero";
import Questions from "@/components/visit/Questions";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Care for every age",
  description: "Children's dentistry, check-ups, cleaning, fillings, crowns, root canals, whitening, extractions and dentures at Burger & Hanekom Dentists, Welkom, set out by age.",
};

export default function CarePage() {
  return (
    <>
      <SlatHero
        title="From first tooth to false teeth"
        text="The same practice for the whole family. Tick who's coming and see what each of them can expect, with the time each visit takes."
        photos={[
          { src: "/photos/teen-brush.jpg", alt: "A child learning to brush on a model of teeth", pos: "60% 40%" },
          { src: "/photos/xray-teen.jpg", alt: "A teenager having an X-ray", pos: "50% 35%" },
          { src: "/photos/team-monitor.jpg", alt: "Dentists reviewing an X-ray on screen", pos: "50% 40%" },
          { src: "/photos/senior-check.jpg", alt: "An older patient at a check-up", pos: "40% 40%" },
        ]}
      />
      <Stages />
      <Questions id="care-questions" title="Before you book a treatment" items={TREATMENT_FAQ} />
      <BookingBand title="Not sure what you need?" text="Book a check-up and the dentist explains your options and their costs before anything is done." />
    </>
  );
}
