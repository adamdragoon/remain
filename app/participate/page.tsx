import Link from "next/link";
import { PageHeading } from "../../components/editorial";
import { Study } from "../../components/study";
import { pageMetadata } from "../../content/metadata";
import { site, surveys } from "../../content/site";

export const metadata = pageMetadata("Participate", "Learn about the two foundational Remain surveys, their intended audiences, and recruitment status.", "/participate");

export default function ParticipatePage() {
  return (
    <>
      <PageHeading label="Research participation" title="Participate in Remain Research">
        Our two foundational surveys examine how churches practice follow-up and how people experience discipleship over time.
      </PageHeading>
      <section className="section">
        <div className="shell">
          {site.preview && (
            <aside className="notice">
              <p><strong>Recruitment is closed.</strong> This informational preview describes the studies. Eligibility and participation details will be posted after recruitment is approved.</p>
            </aside>
          )}
          <div className="study-grid">
            {surveys.map((survey) => <Study key={survey.id} survey={survey} showEligibility />)}
          </div>
          <p className="section-note"><strong>Next in development: The Untapped Church.</strong> This planned study will explore what helps established believers serve, learn across generations, and maintain sustainable commitments.</p>
          <p className="section-note">Read about how we intend to handle research information on our <Link href="/privacy" className="text-link">research transparency page</Link>.</p>
        </div>
      </section>
    </>
  );
}
