import { Section } from "../design-system/index.js";
import ContactList from "../components/ContactList.jsx";
import ContactFlamingo from "../components/ContactFlamingo.jsx";

export default function Contact() {
  return (
    <>
      <ContactFlamingo alt="Watercolour of a flamingo's long pink neck curving down from the top of the page, its beak pointing at the heading." />
      <Section className="page-head contact">
        <p className="kw-eyebrow">Contact</p>
        <h1 className="t-display">Let's connect</h1>
        <p className="t-body-lg page-head__intro">
          Open to collaborations, internships, craft conversations and new journeys.
        </p>

        <ContactList />

        <p className="t-body-lg contact__closing">If my journey spoke to you, let's connect.</p>
      </Section>
    </>
  );
}
