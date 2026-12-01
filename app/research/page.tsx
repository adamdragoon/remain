import Link from "next/link";
import { PageHeading } from "../../components/editorial";
import { pageMetadata } from "../../content/metadata";
import { publications, researchCategories } from "../../content/research";

export const metadata = pageMetadata("Research Library", "Browse original research, publications, and data on church discipleship and congregational mobilization.", "/research");

const categories = Object.entries(researchCategories).map(([key, label]) => ({
  key,
  label,
  entries: publications.filter((publication) => publication.category === key),
}));

export default function ResearchPage() {
  return (
    <>
      <PageHeading label="Remain Research" title="Research library">
        Explore published research, datasets, and books on how churches reach people, build relationships, and equip believers to serve.
      </PageHeading>
      <section className="section">
        <div className="shell">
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
            Remain’s original reports will be added as they are published. <Link href="/participate" className="text-link">Read about our foundational studies</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
