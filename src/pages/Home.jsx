import { Highlight, Section } from "../design-system/index.js";
import { person } from "../content.js";
import logo from "../assets/brand/karwaan-logo.webp";

// Home: just the introduction, followed by the footer. Projects live on the Work page, and
// contact details on the Contact page (and in the footer).
export default function Home() {
  return (
    <>
      {/* Watercolour at the top of the page. SiteNav draws the matching piece inside the header. */}
      <div className="page-wash" aria-hidden="true" />

      {/* Introduction */}
      <Section className="hero">
        {/* The only place the logo appears on the site */}
        <img className="hero__logo" src={logo} width="530" height="293" alt="Karwaan" />
        <p className="kw-eyebrow">Welcome to Karwaan</p>
        <h1 className="t-display hero__title">
          <span className="hero__greeting">Hi, this is</span>{" "}
          <Highlight>{person.firstName}.</Highlight>
        </h1>
        <div className="t-body-lg hero__intro">
          {person.intro.map((t, i) => <p key={i}>{t}</p>)}
        </div>
      </Section>
    </>
  );
}
