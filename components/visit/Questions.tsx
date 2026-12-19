"use client";

/* ==================================================================
   QUESTIONS (visit page, and the care page with its own list)
   ------------------------------------------------------------------
   <Questions id="questions" title="..." items={[{ q, a }]} />

   Not an accordion. On desktop the questions stand in a column on the
   left in the heading face, and the answer to the chosen one sits
   large on the right in a mint panel, changing as you hover or tab
   down the list. On phones each question opens its answer in place.
   ================================================================== */

import { useState } from "react";
import Reveal from "@/components/ui/reveal/Reveal";

type Props = { id: string; title: string; items: { q: string; a: string }[] };

export default function Questions({ id, title, items }: Props) {
  const [i, setI] = useState(0);
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap">
        <h2 id={`${id}-h`} className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium tracking-[-0.03em]">
          {title}
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <ul data-up className="grid content-start">
            {items.map((x, n) => (
              <li key={x.q}>
                <button
                  type="button"
                  aria-expanded={n === i}
                  onClick={() => setI(n)}
                  onMouseEnter={() => setI(n)}
                  onFocus={() => setI(n)}
                  className={`f-head flex min-h-14 w-full items-center gap-4 py-3 text-left text-[clamp(1.25rem,2vw,1.6rem)] transition-colors ${n === i ? "text-brand" : "text-foreground/55 hover:text-foreground"}`}
                >
                  <span aria-hidden="true" className={`h-0.5 shrink-0 bg-brand transition-[width] duration-500 ease-site ${n === i ? "w-8" : "w-0"}`} />
                  {x.q}
                </button>
                <p className={`grid text-[17px] transition-[grid-template-rows] duration-500 lg:hidden ${n === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <span className="overflow-hidden">
                    <span className="block pb-5 pl-12">{x.a}</span>
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <div aria-live="polite" className="hidden lg:block">
            <div className="sticky top-32 rounded-card bg-surface p-10">
              <p key={i} className="f-head text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.3] [animation:ask-in_.5s_var(--motion-ease)]">
                {items[i].a}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
