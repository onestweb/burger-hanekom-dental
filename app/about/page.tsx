/* About Us: how the practice works, the four dentists and who to ask for. */

import type { Metadata } from "next";
import Approach from "@/components/about/Approach";
import Roll from "@/components/doctors/Roll";
import WhoToAsk from "@/components/doctors/WhoToAsk";
import BookingBand from "@/components/home/booking/BookingBand";
import SlatHero from "@/components/inner/SlatHero";

export const metadata: Metadata = {
  title: "About Us",
  description: "Burger & Hanekom Dentists: four dentists at one address on Koppie Alleen Road, Doorn, Welkom. How the practice works and who to ask for.",
};

export default function AboutPage() {
  return (
    <>
      <SlatHero
        title="Four dentists, one address"
        text="Meet the practice on Koppie Alleen Road: how a visit works, who you can see and who to ask for."
        photos={[
          { src: "/photos/pair-a.jpg", alt: "Two members of a dental team in a surgery", pos: "50% 30%" },
          { src: "/photos/team-xray.jpg", alt: "Dentists going through an X-ray with a patient", pos: "60% 40%" },
          { src: "/photos/teen-chat.jpg", alt: "A dentist talking to a patient", pos: "55% 40%" },
          { src: "/photos/senior-check.jpg", alt: "A dentist examining an older patient", pos: "50% 40%" },
        ]}
      />
      <Approach />
      <Roll />
      <WhoToAsk />
      <BookingBand />
    </>
  );
}
