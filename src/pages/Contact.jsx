import { Button, Highlight, Section } from "../design-system/index.js";
import ContactList from "../components/ContactList.jsx";
import { emailLink } from "../email.js";

export default function Contact() {
  return (
    <Section className="page-head contact">
      <p className="kw-eyebrow">Contact</p>
      <h1 className="t-display">
        Let's connect{" "}
        <br />
        <Highlight>or just say hi</Highlight>
      </h1>
      <p className="t-body-lg page-head__intro">
        Open to collaborations, internships, craft conversations and new journeys.
      </p>

      <ContactList />

      <div className="actions">
        <Button variant="cta" {...emailLink}>Write to me</Button>
      </div>
    </Section>
  );
}
