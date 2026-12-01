import Link from "next/link";
import { PageHeading } from "../../components/editorial";
import { Study } from "../../components/study";
import { pageMetadata } from "../../content/metadata";
import { surveys } from "../../content/site";

export const metadata = pageMetadata("Participate", "Learn about three Remain studies on follow-up, discipleship, and congregational mobilization and see their recruitment status.", "/participate");

export default function ParticipatePage() {
  return (
    <>
      <PageHeading label="Research participation" title="Participate in Remain Research">
        Our three studies explore how churches follow up, how people experience discipleship, and how established believers find meaningful ways to serve.
      </PageHeading>
      <section className="section">
        <div className="shell">
          <div className="study-grid">
            {surveys.map((survey) => <Study key={survey.id} survey={survey} showEligibility />)}
          </div>
          <p className="section-note">Participation is voluntary. Review the eligibility and study information before taking part. Learn how Remain handles research information on our <Link href="/privacy" className="text-link">research transparency page</Link>.</p>
        </div>
      </section>
    </>
  );
}
