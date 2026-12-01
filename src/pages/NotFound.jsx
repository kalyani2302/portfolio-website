import { Button, Highlight, Section } from "../design-system/index.js";

export default function NotFound() {
  return (
    <Section className="page-head">
      <p className="kw-eyebrow">Page not found</p>
      <h1 className="t-display">
        This path is <Highlight>untrodden</Highlight>
      </h1>
      <p className="t-body-lg page-head__intro">The page you were looking for isn't here.</p>
      <div className="actions">
        <Button variant="primary" href="/">Back to home</Button>
      </div>
    </Section>
  );
}
