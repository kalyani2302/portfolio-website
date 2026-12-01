import { Highlight, Section, TextLink } from "../design-system/index.js";

// PLACEHOLDER: the story itself is still to be written.
export default function FlamingoStory() {
  return (
    <Section className="page-head">
      <p className="kw-eyebrow">A story to tell</p>
      <h1 className="t-display">
        Why the{" "}
        <br />
        <Highlight>flamingo?</Highlight>
      </h1>
      <p className="t-body-lg page-head__intro">This story is coming soon.</p>
      <div className="actions">
        <TextLink href="/">Back to Home</TextLink>
      </div>
    </Section>
  );
}
