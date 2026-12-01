import { PageHeading } from "../../components/editorial";
import { pageMetadata } from "../../content/metadata";

export const metadata = pageMetadata("Research Transparency", "Read Remain’s preliminary approach to research participation, data protection, and reporting.", "/privacy");

export default function PrivacyPage() {
  return (
    <>
      <PageHeading label="Preliminary statement" title="Research transparency">
        This page describes Remain’s intended research practices. A finalized legal privacy policy and an approved research consent protocol are outside the scope of this statement.
      </PageHeading>
      <section className="section">
        <div className="shell">
          <aside className="notice">
            <p><strong>This website is an informational preview.</strong> It has no survey intake, analytics, or tracking. It does not request personal information.</p>
          </aside>
          <div className="transparency-list">
            <section className="prose-layout">
              <h2>Voluntary participation</h2>
              <div className="prose-copy"><p>When recruitment opens, participation will be voluntary. Review the study-specific information about what participation involves before choosing whether to take part.</p></div>
            </section>
            <section className="prose-layout">
              <h2>Data minimization and access</h2>
              <div className="prose-copy"><p>Remain intends to collect only information needed for the research purposes described for each study and to restrict access to individual responses to authorized research administrators. This site will keep individual survey responses out of its pages.</p></div>
            </section>
            <section className="prose-layout">
              <h2>Reporting</h2>
              <div className="prose-copy"><p>Remain intends to report results in aggregate and consider whether even grouped results could identify a person or church before publishing them.</p></div>
            </section>
            <section className="prose-layout">
              <h2>Potential software applications</h2>
              <div className="prose-copy"><p>Research insights may inform future commercial software for church follow-up and discipleship. Study-specific materials should explain relevant uses before anyone decides whether to participate.</p></div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
