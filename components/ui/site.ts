/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (the landline is used as a stand-in for the demo)
     - opening hours (typical practice hours are used for the demo)
     - email address, dentist's full name and qualifications
     - which treatments the practice offers (lib/content.ts)

   Sections in this file:
     1. BUSINESS
     2. LINKS
   ================================================================== */

/* ==================================================================
   1. BUSINESS
   ================================================================== */

export const SITE = {
  name: "Burger & Hanekom Dentists",
  short: "Burger & Hanekom",
  tagline: "Four dentists, one family practice in Doorn.",
  description: "Burger & Hanekom, 211 Koppie Alleen Road, Doorn, Welkom. Four dentists under one roof for the whole family: check-ups, fillings, crowns, extractions and more. Call 057 352 1782.",
  url: "https://burgerhanekom.onestweb.co.za", // CONFIRM the final domain
  verified: false, // demo: keeps search engines out until the practice approves
  street: "211 Koppie Alleen Road",
  streetLine2: "Doorn",
  town: "Welkom",
  province: "Free State",
  postal: "9459", // CONFIRM
  addressLine: "211 Koppie Alleen Road, Doorn",
  maps: "https://www.google.com/maps/search/?api=1&query=211+Koppie+Alleen+Road,+Doorn,+Welkom",
  mapEmbed: "https://www.google.com/maps?q=211+Koppie+Alleen+Road,+Doorn,+Welkom&output=embed",
  landmark: "On Koppie Alleen Road in Doorn, with parking at the practice", // CONFIRM
  phone: { display: "057 352 1782", tel: "+27573521782" }, // from the practice's Google listing
  email: "reception@burgerhanekom.co.za", // CONFIRM: demo address
  whatsapp: {
    number: "27573521782", // CONFIRM: demo uses the practice number; swap for its WhatsApp number
    message: "Hi Burger & Hanekom Dentists, I have a question.",
  },
  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    {days: "Mon-Fri", open: "08:00", close: "17:00"},
    {days: "Sat", closed: true},
    {days: "Sun", closed: true},
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Closed on public holidays. For emergencies, call and follow the message.", // CONFIRM
  dentist: {
    name: "Dr Henro Burger", // CONFIRM full name
    title: "Dentist, BDS", // CONFIRM qualification
  },
  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Four doctors", href: "/doctors" },
  { label: "Care by age", href: "/care" },
  { label: "Your visit", href: "/visit" },
] as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  ...NAV_LINKS,
  { label: "Book the family", href: "/visit#book" },
  { label: "Who should I ask for?", href: "/doctors#who-to-ask" },
  { label: "The week's hours", href: "/visit#find-us" },
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
