import { Highlight, Section, SectionHeader } from "../design-system/index.js";
import { about } from "../content.js";

export default function AboutMe() {
  return (
    <>
      {/* Bio */}
      <Section className="page-head">
        <p className="kw-eyebrow">About me</p>
        <h1 className="t-display">
          The Designer{" "}
          <br />
          in <Highlight>Transit</Highlight>
        </h1>
        <div className="prose page-head__intro">
          {about.bio.map((t, i) => (
            <p key={i} className={i === 0 ? "t-body-lg" : undefined}>{t}</p>
          ))}
        </div>
      </Section>

      {/* Philosophy */}
      <Section tone="sage" aria-labelledby="philosophy-title">
        <div className="two-col">
          <SectionHeader
            eyebrow="Philosophy"
            title={<span id="philosophy-title">Why <Highlight>Karwaan</Highlight></span>}
          />
          <div className="prose">
            <blockquote className="pull-quote pull-quote--start">
              <Highlight>{about.philosophy.quote}</Highlight>
            </blockquote>
            <p>{about.philosophy.text}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
