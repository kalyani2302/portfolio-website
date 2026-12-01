import { Section } from "../design-system/index.js";
import { about } from "../content.js";

// Shows text between ** marks in bold. Line breaks (\n) are kept by .about-me__text.
const withBold = (text) => text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export default function AboutMe() {
  return (
    <>
      {/* Sky at the top of the page, as on Home. SiteNav draws the matching piece inside the header. */}
      <div className="page-wash page-wash--about" aria-hidden="true" />

      <Section className="page-head about-me">
        {/* The page's only heading: a larger, bold version of the small label style */}
        <h1 className="kw-eyebrow">About me</h1>
        <div className="about-me__text">
          {about.map((t, i) => <p key={i}>{withBold(t)}</p>)}
        </div>
      </Section>
    </>
  );
}
