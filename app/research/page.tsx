import Link from "next/link";
import { PageHeading } from "../../components/editorial";
import { pageMetadata } from "../../content/metadata";
import { publications, researchCategories } from "../../content/research";

export const metadata = pageMetadata("Research Library", "Read existing church research, its limits, and the questions Remain is asking about evangelism, establishing converts, discipleship, and preparing workers.", "/research");

const researchQuestions = [
  {
    title: "What existing research tells us",
    text: "Church researchers have studied attendance, belonging, volunteering, and organizational growth. Published work describes patterns in who returns, how people form relationships, and how they become involved in serving.",
  },
  {
    title: "Why it matters to the local church",
    text: "Those patterns can help a pastor ask where people need more personal care. A church that prepares and sends workers may face different questions from a church that organizes ministry around other aims. Local practice affects how to interpret a finding.",
  },
  {
    title: "What existing research does not establish",
    text: "An association alone cannot show that one ministry practice caused an outcome. Attendance and participation measures cannot establish conversion, spiritual maturity, or the work of the Holy Ghost. The Remain framework draws from Scripture and has not been scientifically validated.",
  },
  {
    title: "What Remain hopes to discover",
    text: "We want to understand how personal evangelism, conversion, follow-up, fellowship, discipleship, and preparing people to reproduce ministry relate to one another. Studies include eligible people from CFM and other Christian churches. Affiliation is a research variable.",
  },
];

const categories = Object.entries(researchCategories).map(([key, label]) => ({
  key,
  label,
  entries: publications.filter((publication) => publication.category === key),
}));

export default function ResearchPage() {
  return (
    <>
      <PageHeading label="Remain Research" title="Research library">
        Scripture establishes our convictions. Research helps us look carefully at how we put them into practice.
      </PageHeading>
      <section className="section research-section" aria-label="Reading church research">
        <div className="shell research-questions">
          {researchQuestions.map(({ title, text }) => (
            <article key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2>Browse the library</h2>
              <p>Explore published research, datasets, and books. Each entry distinguishes findings from possible applications and identifies the source’s limitations.</p>
            </div>
          </div>
          <nav aria-label="Research categories" className="research-index">
            <ul>
              {categories.map(({ key, label }) => (
                <li key={key}><a href={`#category-${key}`} className="text-link">{label}</a></li>
              ))}
            </ul>
          </nav>
          {categories.map(({ key, label, entries }) => (
            <section key={key} id={`category-${key}`} className="research-category" aria-labelledby={`heading-${key}`}>
              <h2 id={`heading-${key}`}>{label}</h2>
              {entries.length === 0 ? <p className="section-note">No verified sources in this category yet.</p> : (
                <div className="publication-list">
                  {entries.map((publication) => (
                    <article key={publication.id} className="publication" aria-labelledby={publication.id}>
                      <p className="eyebrow">{publication.id} · {publication.publicationType}</p>
                      <h3 id={publication.id}>{publication.title}</h3>
                      <p className="byline">{publication.author}{publication.year ? ` · ${publication.year}` : ""}</p>
                      <p>{publication.summary}</p>
                      <details>
                        <summary>Methods, evidence, and possible applications</summary>
                        <dl>
                          <dt>Verification</dt>
                          <dd>{publication.verification === "source-verified" ? "Source checked" : "Bibliography checked"}</dd>
                          <dt>Study design</dt>
                          <dd>{publication.studyDesign}</dd>
                          <dt>Sample size</dt>
                          <dd>{publication.sampleSize ?? "Unverified or inapplicable."}</dd>
                          <dt>Population and geographic scope</dt>
                          <dd>{publication.population ?? "Population unverified or inapplicable."} · {publication.geographicScope ?? "Geographic scope unverified or inapplicable."}</dd>
                          <dt>Principal findings</dt>
                          <dd>{publication.findings ?? "No verified findings summarized for this entry."}</dd>
                          <dt>Limitations</dt>
                          <dd>{publication.limitations}</dd>
                          <dt>Data availability</dt>
                          <dd>{publication.dataAvailability}</dd>
                          <dt>Licensing status</dt>
                          <dd>{publication.licensing}</dd>
                          <dt>Potential Remain application</dt>
                          <dd>{publication.remainApplication}</dd>
                        </dl>
                        {publication.relatedSources && (
                          <ul className="research-source-list">
                            {publication.relatedSources.map(({ label, url }) => (
                              <li key={url}><a href={url} className="text-link">{label}</a></li>
                            ))}
                          </ul>
                        )}
                      </details>
                      <a href={publication.sourceUrl} className="text-link" aria-label={`Open original source for ${publication.title}`}>Open original source</a>
                    </article>
                  ))}
                </div>
              )}
            </section>
          ))}
          <p className="section-note">
            Remain will publish original findings after review and checks for privacy and disclosure risk. <Link href="/participate" className="text-link">Read about the three studies</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
