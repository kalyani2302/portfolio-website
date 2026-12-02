import { Highlight, Section } from "../design-system/index.js";
import ProjectPages from "../components/ProjectPages.jsx";
import { person } from "../content.js";
import { getPages } from "../projectPages.js";

// Shows the CV file added with: npm run pages -- <cv.pdf or image> cv
export default function CV() {
  const hasCV = Boolean(getPages("cv"));

  return (
    <>
      <Section className="page-head cv-head">
        <p className="kw-eyebrow">CV</p>
        <h1 className="t-display">
          Curriculum <Highlight>vitae</Highlight>
        </h1>
        {!hasCV && <p className="t-body-lg page-head__intro">My CV will be here soon.</p>}
      </Section>
      {hasCV && (
        <ProjectPages
          slug="cv"
          title={`${person.name}'s CV`}
          label={`${person.name}'s CV`}
          alts={[
            `${person.name}'s CV, one page: education, work experience, skills, languages, interests and achievements, with a photo of her smiling and a QR code labelled Portfolio.`,
          ]}
          className="doc--cv"
          sizes="(max-width: 960px) 100vw, 880px"
        />
      )}
    </>
  );
}
