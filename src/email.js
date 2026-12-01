import { person } from "./content.js";

const MAILTO = `mailto:${person.email}`;
const GMAIL_DRAFT = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(person.email)}`;

// Props for any link or button that should start a new email to Kalyani.
// Phones and tablets use mailto:, which opens their mail app with a draft.
// Computers often have no mail app set up, so mailto: can appear to do nothing there;
// they get a Gmail draft in a new tab instead, falling back to mailto: if the tab is blocked.
export const emailLink = {
  href: MAILTO,
  onClick(e) {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const draft = window.open(GMAIL_DRAFT, "_blank");
    if (!draft) return;
    draft.opener = null;
    e.preventDefault();
  },
};
