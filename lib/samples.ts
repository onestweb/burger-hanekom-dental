/* ==================================================================
   SAMPLES (reviews, team, before and after)
   ------------------------------------------------------------------
   Everything in this file is made up for the pitch, and the page marks
   each entry "Sample". Swap it for the practice's own before launch:
     - REVIEWS  real reviews, used with the patient's permission
     - TEAM     real names, roles and portraits (now Pexels stock photos)
     - CASES    real before-and-after photos, with written consent (now
                drawn illustrations in public/samples, 1280 x 688)
   ================================================================== */

export type Case = { id: "clean" | "white" | "chip" | "gap"; name: string; text: string; before: string; after: string };

export const CASES: Case[] = [
  { id: "clean", name: "Scale and polish", text: "Hardened tartar and surface stains are cleaned off the teeth and along the gums.", before: "Illustration of teeth with brown tartar along the gums", after: "Illustration of the same teeth, clean" },
  { id: "white", name: "Teeth whitening", text: "The shade of natural teeth is lightened. Results differ from person to person.", before: "Illustration of yellowed teeth", after: "Illustration of the same teeth in a lighter shade" },
  { id: "chip", name: "Chipped tooth", text: "Tooth-coloured filling material rebuilds the corner that broke off.", before: "Illustration of a front tooth with a broken corner", after: "Illustration of the same tooth rebuilt" },
  { id: "gap", name: "Missing tooth", text: "A bridge fills the gap, held by the teeth on either side of it.", before: "Illustration of a gap where a tooth is missing", after: "Illustration of the gap filled by a bridge" },
];

export type Review = { name: string; about: string; text: string };

export const REVIEWS: Review[] = [
  { name: "Karabo S.", about: "Brought the children", text: "We asked for one morning for all of us and reception worked it out. The children got to ask their own questions too." },
  { name: "Annelise B.", about: "Crown", text: "I had seen one dentist for years and another one stepped in. My file was read and I didn't have to start over." },
  { name: "Themba N.", about: "Check-up", text: "Every step was explained as it happened, and I heard the cost before I decided." },
  { name: "Ilse J.", about: "Tooth pain", text: "I phoned about a sore tooth and was told what to bring and what would happen first." },
];

export type Person = { name: string; role: string; text: string; photo: string; pos: string };

export const TEAM: Person[] = [
  { name: "Dr Henro Burger", role: "Dentist", text: "", photo: "/samples/dentist-1.webp", pos: "50% 15%" },
  { name: "Dr Henning Burger", role: "Dentist", text: "", photo: "/samples/dentist-2.webp", pos: "50% 15%" },
  { name: "Dr Hanekom", role: "Dentist", text: "", photo: "/samples/dentist-3.webp", pos: "50% 30%" },
  { name: "Dr Limbach", role: "Dentist", text: "", photo: "/samples/dentist-4.webp", pos: "50% 12%" },
];
