"use client";

/* ==================================================================
   BOOK THE FAMILY (visit page)
   ------------------------------------------------------------------
   <FamilyBooking />  id="contact" (the assistant steps aside over it),
   with an anchor at #book for every "Book" button on the site.

   A family practice gets family bookings, so the form books people,
   not a person. The visitor starts with themselves, then adds a
   child, a parent or a partner: each person is a mint card with a
   name, an age group and a reason, and can be removed again. Below
   the people come the shared details reception needs: contact number,
   preferred day, how to reply and consent. Sending opens WhatsApp
   with everyone listed; the site stores nothing and sends nothing to
   a server or CRM.
   ================================================================== */

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { nextOpenDays } from "@/lib/hours";
import { openWhatsApp } from "@/lib/wa";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const AGES = ["Under 13", "13 to 19", "Adult", "Over 65"];
const REASONS = ["Check-up", "Clean", "Toothache", "Filling or broken tooth", "Dentures", "Something else"];
const METHODS = ["WhatsApp", "Phone call"];
type Person = { key: number; name: string; age: string; reason: string };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FamilyBooking() {
  const [people, setPeople] = useState<Person[]>([{ key: 0, name: "", age: "Adult", reason: "Check-up" }]);
  const [days, setDays] = useState<ReturnType<typeof nextOpenDays>>([]);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const d = nextOpenDays(10);
    const f = requestAnimationFrame(() => setDays(d));
    return () => cancelAnimationFrame(f);
  }, []);

  const set = (k: number, patch: Partial<Person>) => setPeople((p) => p.map((x) => (x.key === k ? { ...x, ...patch } : x)));
  const add = () => setPeople((p) => [...p, { key: Date.now(), name: "", age: "Under 13", reason: "Check-up" }]);
  const remove = (k: number) => setPeople((p) => p.filter((x) => x.key !== k));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return;
    if (people.some((p) => p.name.trim().length < 2)) return setErr("Please add a name for everyone you're booking.");
    if (v("phone").replace(/\D/g, "").length < 9) return setErr("Please add a contact number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use these details to reply.");
    setErr("");
    openWhatsApp([
      `Hi ${SITE.name}, I'd like to book ${people.length > 1 ? `${people.length} people` : "an appointment"}.`,
      ...people.map((p, n) => `${n + 1}. ${p.name.trim()} (${p.age}): ${p.reason}`),
      `Number: ${v("phone")}`,
      `Preferred day: ${v("day") || "Any day"}`,
      v("doctor") && `Doctor: ${v("doctor")}`,
      `Reply by: ${v("method")}`,
      v("note") && `Note: ${v("note")}`,
    ]);
    setSent(true);
  };

  const field = "min-h-13 w-full rounded-[16px] bg-white px-4 text-[16px] outline-none ring-2 ring-transparent transition focus:ring-brand";

  return (
    <section id="contact" aria-labelledby="book-h" className="py-[clamp(5rem,10vw,8rem)]">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="book-h" className="text-[clamp(2.4rem,4.8vw,4.2rem)] font-medium tracking-[-0.03em]">
            Book everyone in one go
          </h2>
          <p className="mt-5 max-w-sm text-[18px] text-muted">
            Add each person who needs a visit. Reception replies on WhatsApp or by phone to confirm the times, back to back where they can.
          </p>
          <p className="f-head mt-10 text-[clamp(3rem,7vw,5.5rem)] font-medium leading-none tracking-[-0.04em] text-brand" aria-live="polite">
            {people.length} <span className="text-[0.4em] tracking-normal text-foreground">{people.length === 1 ? "person" : "people"}</span>
          </p>
        </div>

        {sent ? (
          <div className="rounded-card bg-surface p-8 sm:p-12" role="status">
            <p className="f-head text-[30px] font-medium">WhatsApp is opening with your family&rsquo;s request.</p>
            <p className="mt-4 text-[18px]">Tap send, and reception will reply with times. If WhatsApp didn&rsquo;t open, call {SITE.phone.display}.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-8 min-h-11 font-semibold text-brand underline underline-offset-4">
              Change the request
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid gap-4">
            <ol className="grid gap-3">
              {people.map((p, n) => (
                <li key={p.key} className="rounded-card bg-surface p-5 [animation:ask-in_.5s_var(--motion-ease)] sm:p-7">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <p className="f-head text-[22px] font-semibold">{n === 0 ? "You" : `Person ${n + 1}`}</p>
                    {n > 0 && (
                      <button type="button" onClick={() => remove(p.key)} className="min-h-11 px-2 text-[15px] font-medium text-muted underline underline-offset-4">
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr]">
                    <label className="grid gap-2 text-[15px] font-medium sm:col-span-2">
                      Name
                      <input value={p.name} onChange={(e) => set(p.key, { name: e.target.value })} autoComplete={n === 0 ? "name" : "off"} className={field} />
                    </label>
                    <fieldset className="grid gap-2">
                      <legend className="mb-2 text-[15px] font-medium">Age</legend>
                      <div className="flex flex-wrap gap-2">
                        {AGES.map((a) => (
                          <button key={a} type="button" aria-pressed={p.age === a} onClick={() => set(p.key, { age: a })} className={`min-h-11 rounded-control px-4 text-[15px] font-medium transition-colors ${p.age === a ? "bg-brand text-white" : "bg-white"}`}>
                            {a}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <label className="grid gap-2 text-[15px] font-medium">
                      Reason
                      <select value={p.reason} onChange={(e) => set(p.key, { reason: e.target.value })} className={field}>
                        {REASONS.map((r) => (
                          <option key={r}>{r}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                </li>
              ))}
            </ol>
            <button type="button" onClick={add} className="flex min-h-16 items-center justify-center gap-3 rounded-card bg-accent-light text-[17px] font-semibold text-brand transition-colors hover:bg-accent/40">
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-brand text-[20px] leading-none text-white">+</span>
              Add a child, partner or parent
            </button>

            <div className="mt-4 grid gap-4 rounded-card bg-foreground p-5 text-white sm:grid-cols-2 sm:p-7">
              <label className="grid gap-2 text-[15px] font-medium">
                Contact number
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={`${field} text-foreground`} />
              </label>
              <label className="grid gap-2 text-[15px] font-medium">
                Preferred day
                <select name="day" defaultValue="" className={`${field} text-foreground`}>
                  <option value="">Any day</option>
                  {days.map((d) => (
                    <option key={d.iso} value={d.label}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-[15px] font-medium">
                Doctor <span className="sr-only">(optional)</span>
                <select name="doctor" defaultValue="" className={`${field} text-foreground`}>
                  <option value="">Whoever is free first</option>
                  <option>Dr Henro Burger</option>
                  <option>Dr Henning Burger</option>
                  <option>Dr Hanekom</option>
                  <option>Dr Limbach</option>
                </select>
              </label>
              <fieldset className="grid gap-2">
                <legend className="mb-2 text-[15px] font-medium">Reply by</legend>
                <div className="flex flex-wrap gap-2">
                  {METHODS.map((m, i) => (
                    <label key={m} className="cursor-pointer">
                      <input type="radio" name="method" value={m} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="flex min-h-11 items-center rounded-control bg-white/10 px-4 text-[15px] font-medium peer-checked:bg-accent peer-checked:text-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-accent">{m}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="grid gap-2 text-[15px] font-medium sm:col-span-2">
                Anything we should know? <span className="font-normal text-white/65">Optional</span>
                <textarea name="note" rows={2} className={`${field} py-3 text-foreground`} />
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px] sm:col-span-2">
                <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-[var(--accent)]" />
                <span>
                  {SITE.name} may use these details to reply about these appointments, as the{" "}
                  <a href="/privacy" className="underline underline-offset-4">
                    privacy policy
                  </a>{" "}
                  describes.
                </span>
              </label>
              {err && (
                <p role="alert" className="font-medium text-[#ffd2c7] sm:col-span-2">
                  {err}
                </p>
              )}
              <div className="sm:col-span-2">
                <Button type="submit" variant="sage" size="lg">
                  {people.length > 1 ? `Send all ${people.length} on WhatsApp` : "Send on WhatsApp"}
                </Button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
