import { Section } from "../design-system/index.js";
import { about } from "../content.js";

export default function AboutMe() {
  return (
    <Section className="page-head">
      {/* The page's only heading, in the small label style */}
      <h1 className="kw-eyebrow">About me</h1>
      <div className="prose page-head__intro">
        {about.map((t, i) => (
          <p key={i} className={i === 0 ? "t-body-lg" : undefined}>{t}</p>
        ))}
      </div>
    </Section>
  );
}
