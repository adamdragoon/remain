import { PageHeading } from "../../components/editorial";
import { pageMetadata } from "../../content/metadata";

export const metadata = pageMetadata("Research Transparency", "Read about Remain’s approach to research participation, data protection, and reporting.", "/privacy");

export default function PrivacyPage() {
  return (
    <>
      <PageHeading label="Remain Research" title="Research transparency">
        Learn how Remain approaches research participation, access to responses, and reporting. Each survey provides information about that study before you decide whether to take part.
      </PageHeading>
      <section className="section">
        <div className="shell">
          <aside className="notice">
            <p><strong>Survey responses are submitted through Google Forms.</strong> Remain.church provides study information and links to surveys when they are open.</p>
          </aside>
          <div className="transparency-list">
            <section className="prose-layout">
              <h2>Voluntary participation</h2>
              <div className="prose-copy"><p>Participation is voluntary. You can skip optional questions or stop before submitting your responses.</p></div>
            </section>
            <section className="prose-layout">
              <h2>Data minimization and access</h2>
              <div className="prose-copy"><p>Remain aims to collect only the information needed for each study and restrict individual responses to authorized research administrators. Please leave names and identifying details out of your answers.</p></div>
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
