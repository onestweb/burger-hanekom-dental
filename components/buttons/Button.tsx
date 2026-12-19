/* ==================================================================
   BUTTON (the one button for the whole site)
   ------------------------------------------------------------------
   <Button href="/contact">Book a visit</Button>
   <Button variant="light" href={whatsappHref()} external>WhatsApp us</Button>
   <Button type="submit" variant="sage">Send</Button>

   Props: href (makes it a link), external (new tab), variant
   ("solid" | "sage" | "light" | "ghost"), size ("md" | "lg"),
   onClick, type, className, arrow, children.

   The dock (from kopp's "11 buttons"): a pill in sentence case with a
   round arrow that floats just beside it. On hover the round arrow
   slides in and docks at the end of the pill, turning from slanted to
   pointing forward, with a little spring.
   ================================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "solid" | "sage" | "light" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

const V = {
  solid: "bg-brand text-white",
  sage: "bg-accent text-foreground",
  light: "bg-white text-foreground",
  ghost: "bg-transparent text-foreground ring-2 ring-inset ring-foreground/20",
};
const DOT = {
  solid: "bg-foreground text-white group-hover:bg-accent group-hover:text-foreground",
  sage: "bg-foreground text-white group-hover:bg-white group-hover:text-foreground",
  light: "bg-brand text-white group-hover:bg-foreground",
  ghost: "bg-foreground text-white group-hover:bg-brand",
};

export function buttonClasses(variant: Props["variant"] = "solid", size: Props["size"] = "md") {
  return `group relative inline-flex items-center rounded-full font-semibold transition-[padding,background-color] duration-500 ease-site ${
    size === "lg" ? "mr-[3.75rem] min-h-14 px-7 text-[17px]" : "mr-[3.25rem] min-h-12 px-6 text-[15px]"
  } ${V[variant]}`;
}

const ARROW = (
  <svg viewBox="0 0 24 24" className="size-4 -rotate-45 transition-transform duration-500 ease-site group-hover:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Button({ children, href, external, variant = "solid", size = "md", type = "button", onClick, className = "", arrow = true }: Props) {
  const d = size === "lg" ? "size-12 -right-[3.5rem] group-hover:right-1" : "size-10 -right-[3rem] group-hover:right-1";
  const inner = (
    <>
      <span className={`py-2 transition-[padding] duration-500 ease-site ${arrow ? (size === "lg" ? "group-hover:pr-12" : "group-hover:pr-10") : ""}`}>{children}</span>
      {arrow && (
        <span aria-hidden="true" className={`absolute top-1/2 grid -translate-y-1/2 place-items-center rounded-full transition-[right,background-color,color] duration-700 ease-[cubic-bezier(.34,1.45,.5,1)] ${d} ${DOT[variant]}`}>
          {ARROW}
        </span>
      )}
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${arrow ? "" : "!mr-0"} ${className}`;
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
