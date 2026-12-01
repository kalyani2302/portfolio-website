import { Section } from "../design-system/index.js";
import { about } from "../content.js";
import flying from "../flamingo/flying.webp";

// Shows text between ** marks in bold. Line breaks (\n) are kept by .about-me__text.
const withBold = (text) => text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export default function AboutMe() {
  return (
    <Section className="page-head about-me">
      <img
        className="about-me__flamingo"
        src={flying}
        width="1100"
        height="594"
        alt="Watercolour of a flamingo in flight, with its wings raised and its neck stretched out."
      />
      {/* The page's only heading, in the small label style */}
      <h1 className="kw-eyebrow">About me</h1>
      <div className="about-me__text">
        {about.map((t, i) => <p key={i}>{withBold(t)}</p>)}
      </div>
    </Section>
  );
}
