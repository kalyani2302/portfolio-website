import { useParams } from "react-router-dom";
import { Highlight, ProjectCard, Section, TextLink } from "../design-system/index.js";
import { STAGES, categoryLabel, modes, projectsFor, projects } from "../content.js";
import NotFound from "./NotFound.jsx";
import ProjectPages from "../components/ProjectPages.jsx";
import ProjectHeads from "../components/ProjectHeads.jsx";

export default function Project() {
  const { segment, slug } = useParams();
  const p = projects.find((x) => x.slug === slug && x.mode === segment);
  if (!p) return <NotFound />;

  const siblings = projectsFor(p.mode);
  const next = siblings[(siblings.indexOf(p) + 1) % siblings.length];

  return (
    <>
      <ProjectHeads key={p.slug} project={p} />
      <Section className="page-head project-head">
        <TextLink href={`/work/${p.mode}?head=${p.category}`}>Back to {categoryLabel(p.mode, p.category)}</TextLink>
        <p className="kw-eyebrow project-head__eyebrow">
          {modes[p.mode].label} · {categoryLabel(p.mode, p.category)}
        </p>
        <h1 className="t-display project-head__title">
          {p.title}{" "}
          <br />
          <Highlight>{p.subtitle}</Highlight>
        </h1>
        <div className="project-head__body">
          <p className="t-body-lg">{p.intro}</p>
          <dl className="facts">
            {p.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {p.pages ? (
        <ProjectPages slug={p.pages} alts={p.pageAlts} title={p.title} />
      ) : (
        <div className="stages">
          {STAGES.map((s, i) => (
            <section className="stage" key={s} aria-labelledby={`stage-${i}`}>
              <p className="kw-eyebrow stage__num">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="t-h2 stage__title" id={`stage-${i}`}>{s}</h2>
              <p className="stage__text">{p.stages[s]}</p>
            </section>
          ))}
        </div>
      )}

      {p.quote && !p.pages && (
        <Section className="quote-section">
          <blockquote className="pull-quote">
            <Highlight>{p.quote}</Highlight>
          </blockquote>
        </Section>
      )}

      {next && next !== p && (
        <Section className="next-project" aria-label="Next project">
          <p className="kw-eyebrow">Next project</p>
          <div className="next-project__card">
            <ProjectCard
              href={`/work/${next.mode}/${next.slug}`}
              title={next.title}
              discipline={categoryLabel(next.mode, next.category)}
              year={next.year}
              description={next.summary}
              tone={modes[next.mode].tone}
            />
          </div>
        </Section>
      )}
    </>
  );
}
