import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PageHeading } from "../../components/editorial";
import { pageMetadata } from "../../content/metadata";
import { publications } from "../../content/research";

export const metadata = pageMetadata("Research Library", "A library for published church outreach, follow-up, retention, and discipleship research.", "/research");

export default function ResearchPage() {
  return (
    <>
      <PageHeading label="Remain Research" title="Research library">
        Read published work on church attendance, retention, and discipleship. Each entry summarizes the study’s methods and the limits of its conclusions.
      </PageHeading>
      <section className="section">
        <div className="shell">
          {publications.length === 0 ? (
            <div className="empty-state">
              <BookOpen size={30} strokeWidth={1.5} aria-hidden="true" />
              <h2>Publications are forthcoming</h2>
              <p>The library will include published studies and future Remain reports, with the methods and limitations behind each.</p>
            </div>
          ) : (
            <div className="publication-list">
              {publications.map((publication) => (
                <article key={publication.slug} className="publication" aria-labelledby={publication.slug}>
                  <p className="eyebrow">{publication.category}</p>
                  <h2 id={publication.slug}>{publication.title}</h2>
                  <p className="byline">{publication.author} · {publication.year}</p>
                  <p>{publication.summary}</p>
                  <dl>
                    <dt>Methodology</dt>
                    <dd>{publication.methodology}</dd>
                    <dt>Limitations</dt>
                    <dd>{publication.limitations}</dd>
                  </dl>
                  <a href={publication.sourceUrl} className="text-link" aria-label={`Read the original publication: ${publication.title}`}>Read the original publication</a>
                </article>
              ))}
            </div>
          )}
          <p className="section-note">
            Remain’s original reports will be added as they are published. <Link href="/participate" className="text-link">Read about our foundational studies</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
