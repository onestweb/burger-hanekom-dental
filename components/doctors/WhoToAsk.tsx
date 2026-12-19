"use client";

/* ==================================================================
   WHO SHOULD I ASK FOR? (doctors page)
   ------------------------------------------------------------------
   <WhoToAsk />  id="who-to-ask"

   The question every new patient at a four-doctor practice has. The
   visitor picks the sentence that sounds like them, and the answer on
   the right changes, with a WhatsApp button that already carries the
   right request. A photo of the practice's working day sits behind
   the answer and shifts with each choice.

   TO CONFIRM: how reception books between the four doctors.
   ================================================================== */

import { useState } from "react";
import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { whatsappHref } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const CHOICES = [
  {
    me: "I want the same dentist every time",
    answer: "Tell reception which doctor you'd like and they keep you with them. Your next check-up is booked with the same name before you leave.", // CONFIRM
    ask: "Hi, I'd like to book with the same doctor I saw before. My name is ",
    photo: { src: "/photos/teen-chat.jpg", alt: "A dentist talking a young patient through his visit", pos: "45% 40%" },
  },
  {
    me: "I just need the first open time",
    answer: "With four doctors in the building there is usually someone free sooner. Ask for the first open time and reception will match you.",
    ask: "Hi, I'd like the first open time with any of the doctors. My name is ",
    photo: { src: "/photos/team-xray.jpg", alt: "Two dentists checking an X-ray with a patient", pos: "50% 40%" },
  },
  {
    me: "I'm booking for the whole family",
    answer: "Book everyone in one message and reception will put you back to back, with one doctor or across two chairs. The visit page lets you add each person.",
    ask: "Hi, I'd like to book check-ups for my family. We are ",
    photo: { src: "/photos/teen-model.jpg", alt: "A dentist showing a teenager how to brush on a model of teeth", pos: "50% 40%" },
  },
  {
    me: "Something hurts today",
    answer: "Call the practice first. Say it's painful and reception will find the doctor who can see you soonest.",
    ask: "Hi, I have a sore tooth and would like to be seen as soon as possible. My name is ",
    photo: { src: "/photos/lamp-adjust.jpg", alt: "A dentist adjusting the lamp over a patient", pos: "50% 30%" },
  },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function WhoToAsk() {
  const [i, setI] = useState(0);
  const c = CHOICES[i];
  return (
    <Reveal id="who-to-ask" labelledBy="ask-h" className="bg-surface py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h2 id="ask-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium tracking-[-0.03em]">
            Which doctor should I ask for?
          </h2>
          <p data-up className="mt-5 max-w-md text-[18px] text-muted">
            Pick the line that sounds like you.
          </p>
          <ul data-up className="mt-10 grid gap-2" role="radiogroup" aria-label="What you need">
            {CHOICES.map((x, n) => (
              <li key={x.me}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={n === i}
                  onClick={() => setI(n)}
                  className={`flex min-h-16 w-full items-center justify-between gap-4 rounded-[20px] px-6 text-left text-[18px] font-medium transition-colors duration-300 ${n === i ? "bg-brand text-white" : "bg-white hover:bg-white/70"}`}
                >
                  {x.me}
                  <span aria-hidden="true" className={`size-3 shrink-0 rounded-full transition-colors ${n === i ? "bg-[var(--on-dark)]" : "bg-border-strong"}`} />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[28rem] overflow-hidden rounded-card text-white" aria-live="polite">
          {CHOICES.map((x, n) => (
            <div key={x.photo.src} className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}>
              <Photo src={x.photo.src} alt={n === i ? x.photo.alt : ""} position={x.photo.pos} reveal={false} className="absolute inset-0 !rounded-none" />
            </div>
          ))}
          <div aria-hidden="true" /* taste-skill-ignore: neutral scrim under text on a photo */ className="absolute inset-0 bg-[linear-gradient(to_top,rgba(22,32,29,.94)_30%,rgba(22,32,29,.15))]" />
          <div key={i} className="relative flex h-full min-h-[28rem] flex-col justify-end gap-6 p-8 sm:p-10 [animation:ask-in_.6s_var(--motion-ease)]">
            <p className="f-head max-w-lg text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.25]">{c.answer}</p>
            <div>
              <Button href={whatsappHref(c.ask)} external variant="sage">
                Ask on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
