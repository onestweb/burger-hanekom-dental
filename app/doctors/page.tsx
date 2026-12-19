/* Four doctors: who works at the practice and who to ask for.
   Sections live in components/doctors/ and components/inner/. */

import type { Metadata } from "next";
import BookingBand from "@/components/home/booking/BookingBand";
import Roll from "@/components/doctors/Roll";
import WhoToAsk from "@/components/doctors/WhoToAsk";
import SlatHero from "@/components/inner/SlatHero";

export const metadata: Metadata = {
  title: "The four doctors",
  description: "Dr Henro Burger, Dr Henning Burger, Dr Hanekom and Dr Limbach: four dentists at one family practice on Koppie Alleen Road, Doorn, Welkom.",
};

export default function DoctorsPage() {
  return (
    <>
      <SlatHero
        title="Four doctors under one roof"
        text="One reception, one set of records and four dentists, so the family can be seen by the one they know or the first one free."
        photos={[
          { src: "/photos/pair-a.jpg", alt: "Two members of a dental team in their surgery", pos: "50% 30%" },
          { src: "/photos/team-xray.jpg", alt: "Dentists going through an X-ray with a patient", pos: "60% 40%" },
          { src: "/photos/teen-chat.jpg", alt: "A dentist talking to a young patient", pos: "55% 40%" },
          { src: "/photos/senior-check.jpg", alt: "A dentist examining an older patient", pos: "50% 40%" },
        ]}
      />
      <Roll />
      <WhoToAsk />
      <BookingBand title="Ask for one of the four" text="Call or WhatsApp reception and say who you'd like to see, or take the first open time." />
    </>
  );
}
