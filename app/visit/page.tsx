/* Your visit: book the whole family, find the practice, the week's
   hours and the practical questions. Sections live in components/visit/. */

import type { Metadata } from "next";
import SlatHero from "@/components/inner/SlatHero";
import FamilyBooking from "@/components/visit/FamilyBooking";
import Questions from "@/components/visit/Questions";
import TheHouse from "@/components/visit/TheHouse";
import { SITE } from "@/components/ui/site";
import { CONTACT_FAQ } from "@/lib/content";
import Button from "@/components/buttons/Button";

export const metadata: Metadata = {
  title: "Book a visit",
  description: `Book one person or the whole family at ${SITE.name}, ${SITE.addressLine}. Call ${SITE.phone.display} or WhatsApp us.`,
};

export default function VisitPage() {
  return (
    <>
      <SlatHero
        title="Bring the whole family"
        text="Book yourself, or everyone at once. Reception confirms the times on WhatsApp or by phone."
        photos={[
          { src: "/photos/teen-model.jpg", alt: "A dentist showing a teenager a model of teeth", pos: "50% 40%" },
          { src: "/photos/lamp-adjust.jpg", alt: "A dentist adjusting the light over a patient", pos: "50% 30%" },
          { src: "/photos/pair-b.jpg", alt: "Two members of a dental team", pos: "50% 30%" },
          { src: "/photos/team-xray.jpg", alt: "Dentists and a patient looking at an X-ray", pos: "40% 40%" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#book" variant="sage">Start booking</Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>Call {SITE.phone.display}</Button>
        </div>
      </SlatHero>
      <FamilyBooking />
      <TheHouse />
      <Questions id="visit-questions" title="Booking, moving and missing" items={CONTACT_FAQ} />
    </>
  );
}
