"use client";

/* ==================================================================
   WHO SHOULD I ASK FOR? (About Us page)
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
    answer: "Name the dentist in your request. Reception will tell you which days that dentist is available.",
    ask: "Hi, I'd like to book with the same doctor I saw before. My name is ",
    photo: { src: "/photos/teen-chat.jpg", alt: "A dentist talking a young patient through his visit", pos: "45% 40%" },
  },
  {
    me: "Any dentist is fine",
    answer: "Say so in your request. Reception can then look across all four diaries and offer you the times that are open.",
    ask: "Hi, I'd like an appointment with any of the dentists. My name is ",
    photo: { src: "/photos/team-xray.jpg", alt: "Two dentists checking an X-ray with a patient", pos: "50% 40%" },
  },
  {
    me: "I'm asking for more than one person",
    answer: "Add each person to the request form on the Home page, or send one message. Reception checks the diary and confirms which times are possible.",
    ask: "Hi, I'd like to request visits for a few of us. We are ",
    photo: { src: "/photos/teen-model.jpg", alt: "A dentist showing a teenager how to brush on a model of teeth", pos: "50% 40%" },
  },
  {
    me: "Something hurts today",
    answer: "Call the practice and describe the problem, so reception can tell you what is possible. For serious swelling, trouble breathing or heavy bleeding, go to the nearest emergency unit or call 112.",
    ask: "Hi, I have a sore tooth and would like to know when I can be seen. My name is ",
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
    <Reveal id="who-to-ask" labelledBy="ask-h" className="bg-surface py-section">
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
