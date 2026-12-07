import { PageHeading } from "../../components/editorial";
import { pageMetadata } from "../../content/metadata";

export const metadata = pageMetadata("Research Transparency", "Learn about voluntary participation in Remain’s research, access to survey responses, and privacy safeguards for reporting.", "/privacy");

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
              <div className="prose-copy"><p>Participation is voluntary. You can skip optional questions or stop before submitting your responses. Your answers can reflect positive or difficult experiences. Review the consent information for the study before you decide to take part.</p></div>
            </section>
            <section className="prose-layout">
              <h2>Data minimization and access</h2>
              <div className="prose-copy"><p>Remain aims to collect only the information needed for each study and restrict individual responses to authorized research administrators. Please leave names and identifying details out of your answers.</p></div>
            </section>
            <section className="prose-layout">
              <h2>Reporting</h2>
              <div className="prose-copy"><p>Remain intends to report grouped results. Before publication, we review whether a small group or combination of responses could identify a person or congregation. We withhold rates or breakdowns that pose that risk.</p></div>
            </section>
            <section className="prose-layout">
              <h2>Possible future tools</h2>
              <div className="prose-copy"><p>Research may inform future commercial tools that help local churches with follow-up and personal discipleship. Read the study-specific materials for information on relevant uses before choosing whether to take part.</p></div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
