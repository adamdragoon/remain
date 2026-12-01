import Link from "next/link";
import { PageHeading } from "../../components/editorial";
import { Study } from "../../components/study";
import { pageMetadata } from "../../content/metadata";
import { site, surveys } from "../../content/site";

export const metadata = pageMetadata("Participate", "Learn about three Remain studies on follow-up, discipleship, and congregational mobilization and see their recruitment status.", "/participate");

export default function ParticipatePage() {
  return (
    <>
      <PageHeading label="Research participation" title="Participate in Remain Research">
        Our three studies explore how churches follow up, how people experience discipleship, and how established believers find meaningful ways to serve.
      </PageHeading>
      <section className="section">
        <div className="shell">
          {site.preview && (
            <aside className="notice">
              <p><strong>Recruitment is closed.</strong> All three instruments are set up in Research HQ, and The Untapped Church is still a draft. Scientific validation and recruitment approval are separate from technical setup. Eligibility and participation details will be posted after approval.</p>
            </aside>
          )}
          <div className="study-grid">
            {surveys.map((survey) => <Study key={survey.id} survey={survey} showEligibility />)}
          </div>
          <p className="section-note">Read about how we intend to handle research information on our <Link href="/privacy" className="text-link">research transparency page</Link>.</p>
        </div>
      </section>
    </>
  );
}
