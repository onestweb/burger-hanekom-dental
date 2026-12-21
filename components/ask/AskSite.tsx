"use client";

/* ==================================================================
   ASK + WHATSAPP (Burger & Hanekom Dentists)
   ------------------------------------------------------------------
   The button is a smile with four teeth, one for each dentist, like the
   four cusps in the logo. The teeth spell "ASK?", then turn over one by
   one and spell "WhatsApp".

   The logic is in AskWidget.tsx, the answers in answers.ts and the
   look in ask.css (THEME). Only the words and the button live here.
   ================================================================== */

import { Mark } from "@/components/ui/brand/Logo";
import { DOCTORS } from "@/lib/content";
import AskWidget, { WaGlyph, type AskConfig, type AskLang } from "./AskWidget";
import "./ask.css";

const WA = ["Wh", "at", "sA", "pp"];

function Launcher({ lang }: { lang: AskLang }) {
  return (
    <span className="bh-smile">
      <span className="bh-teeth">
        {[...(lang === "af" ? "VRA?" : "ASK?")].map((ch, i) => (
          <span className="bh-tooth" key={i} style={{ transitionDelay: `${i * 110}ms` }}>
            <i>{ch}</i>
            <i>{WA[i]}</i>
          </span>
        ))}
      </span>
      <span className="bh-lip">
        <svg viewBox="0 0 120 26" aria-hidden="true">
          <path d="M14 3 Q60 32 106 3" />
        </svg>
        <span className="bh-wa">
          <WaGlyph />
        </span>
      </span>
    </span>
  );
}

const CONFIG: AskConfig = {
  id: "bh",
  mark: <Mark />,
  en: {
    assistant: "Ask Burger & Hanekom",
    greet: "Hello! Ask me about our hours, where we are or a treatment. I answer from our website, and the practice is one WhatsApp away.",
    quick: ["What do you treat?", "When are you open?"],
  },
  af: {
    assistant: "Vra Burger & Hanekom",
    greet: "Hallo! Vra my oor ons ure, waar ons is of 'n behandeling. Ek antwoord uit ons webwerf, en die praktyk is net 'n WhatsApp ver.",
    quick: ["Watter behandelings doen julle?", "Wanneer is julle oop?"],
  },
  team: DOCTORS.map((d) => d.name),
  launcher: ({ lang }) => <Launcher lang={lang} />,
};

export default function AskSite() {
  return <AskWidget config={CONFIG} />;
}
