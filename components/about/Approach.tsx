"use client";

/* ==================================================================
   HOW THE PRACTICE WORKS (About Us page)
   ------------------------------------------------------------------
   <Approach />  id="approach"

   One long statement that lights up word by word as it scrolls past,
   then three columns: seeing one of four dentists, how a visit runs,
   and how a request for several people is handled.
   ================================================================== */

import ScrollWords from "@/components/fx/ScrollWords";
import Reveal from "@/components/ui/reveal/Reveal";

const STATEMENT = "Whichever dentist you see, the visit starts the same way: with your concerns, an examination, and an explanation of what was found.";
const COLUMNS = [
  { title: "Four dentists to ask for", text: "You can name the dentist you would like to see. If it doesn't matter to you, say so, and reception can look at more times." },
  { title: "Options before treatment", text: "The dentist talks you through the options. You can ask what each one involves and costs before you decide." },
  { title: "Requests for several people", text: "Put everyone on one request. Reception checks the diary and tells you which times are possible, together or apart." },
];

export default function Approach() {
  return (
    <Reveal id="approach" labelledBy="approach-h" className="py-section">
      <div className="wrap">
        <h2 id="approach-h" className="sr-only">
          How the practice works
        </h2>
        <ScrollWords text={STATEMENT} className="f-head max-w-[24ch] text-[clamp(2.1rem,4.8vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] lg:max-w-[26ch]" />
        <ul className="mt-[clamp(3rem,6vw,5rem)] grid gap-10 md:grid-cols-3 lg:gap-14">
          {COLUMNS.map((c) => (
            <li data-up key={c.title}>
              <h3 className="text-[clamp(1.4rem,2vw,1.8rem)] font-medium leading-tight tracking-[-0.02em] text-brand">{c.title}</h3>
              <p className="mt-3 text-[17px] leading-[1.6] text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
