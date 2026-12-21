/* Home page: the sections in order (components/home/<name>/), then the
   request form (#book), the address and hours (#find-us) and the
   common questions. Navbar, footer, assistant and smooth scrolling
   come from app/layout.tsx. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";
import FamilyBooking from "@/components/visit/FamilyBooking";
import Questions from "@/components/visit/Questions";
import TheHouse from "@/components/visit/TheHouse";
import { HOME_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";
import Reviews from "@/components/samples/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Dentist />
      <Services />
      <BeforeAfter />
      <Why />
      <FirstVisit />
      <Reviews />
      <FamilyBooking />
      <TheHouse />
      <Questions id="questions" title="Common questions" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
