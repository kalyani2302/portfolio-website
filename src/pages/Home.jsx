import { Button, Highlight, Section, SectionHeader } from "../design-system/index.js";
import ContactList from "../components/ContactList.jsx";
import { person } from "../content.js";
import { emailLink } from "../email.js";

// Home: the introduction and how to get in touch. Projects live on the Work page.
export default function Home() {
  return (
    <>
      {/* Watercolour at the top of the page. SiteNav draws the matching piece inside the header. */}
      <div className="home-wash" aria-hidden="true" />

      {/* Introduction */}
      <Section className="hero">
        <p className="kw-eyebrow">Welcome to Karwaan</p>
        <h1 className="t-display hero__title">
          <span className="hero__greeting">Hi, this is</span>{" "}
          <Highlight>{person.firstName}.</Highlight>
        </h1>
        <div className="t-body-lg hero__intro">
          {person.intro.map((t, i) => <p key={i}>{t}</p>)}
        </div>
      </Section>

      {/* Contact */}
      <Section className="closing home-contact" aria-labelledby="connect-title">
        <SectionHeader
          align="center"
          eyebrow="Contact"
          title={<span id="connect-title">Let's <Highlight>connect</Highlight></span>}
          intro="Write, collaborate or just say hi."
        />
        <ContactList className="home-contact__list" />
        <div className="actions actions--center">
          <Button variant="cta" {...emailLink}>Write to me</Button>
        </div>
      </Section>
    </>
  );
}
