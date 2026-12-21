/* Treatments: every treatment, set out by what you need, with the
   treatment questions. */

import type { Metadata } from "next";
import Stages from "@/components/care/Stages";
import BookingBand from "@/components/home/booking/BookingBand";
import SlatHero from "@/components/inner/SlatHero";
import Questions from "@/components/visit/Questions";
import { TREATMENT_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Dental treatments at Burger & Hanekom Dentists, Welkom, set out by need: what each one is, why it may be recommended and what to ask.",
};

export default function TreatmentsPage() {
  return (
    <>
      <SlatHero
        title="Treatments, set out by need"
        text="Tick what you came for. Each treatment says what it is, why it might be recommended, what generally happens and what to ask."
        photos={[
          { src: "/photos/teen-brush.jpg", alt: "A patient learning to brush on a model of teeth", pos: "60% 40%" },
          { src: "/photos/xray-teen.jpg", alt: "A patient having an X-ray", pos: "50% 35%" },
          { src: "/photos/team-monitor.jpg", alt: "Dentists reviewing an X-ray on screen", pos: "50% 40%" },
          { src: "/photos/senior-check.jpg", alt: "An older patient at a check-up", pos: "40% 40%" },
        ]}
      />
      <Stages />
      <BeforeAfter />
      <Questions id="treatment-questions" title="Before you book a treatment" items={TREATMENT_FAQ} />
      <BookingBand title="Start with an assessment." text="Tell us what's going on. The dentist examines you first and then explains the options." />
    </>
  );
}
