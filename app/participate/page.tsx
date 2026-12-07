import Link from "next/link";
import { PageHeading } from "../../components/editorial";
import { ParticipationResource } from "../../components/participation-resource";
import { Study } from "../../components/study";
import { pageMetadata } from "../../content/metadata";
import { isProductionDeployment, site, surveys } from "../../content/site";

export const metadata = pageMetadata("Participate in the Research", "Pastors, church members, and former attendees can share what helped them take root, what made it difficult, and how they found a place to serve.", "/participate");

const fieldGuide = {
  title: "Fruit That Remains",
  // Add a URL after the final guide and its download delivery are approved.
  approvedDownloadUrl: null,
};

export default function ParticipatePage() {
  return (
    <>
      <PageHeading label="Remain Research" title="Participate in the research">
        What helps a new convert get established? What helps a saint take responsibility for ministry? Pastors, current church members, and former attendees see different parts of the work. Your experience can help us ask better questions.
      </PageHeading>
      <section className="section" aria-labelledby="choose-study-heading">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2 id="choose-study-heading">Choose the study that fits your experience</h2>
              <p>We welcome eligible participants from CFM and other Christian churches. Church affiliation is considered in the research. Each study has its own eligibility and consent information.</p>
            </div>
          </div>
          {!isProductionDeployment && <aside className="notice"><p>Survey links are available on the <a href={`${site.origin}/participate`} className="text-link">live participation page</a>.</p></aside>}
          <div className="study-grid">
            {surveys.map((survey) => <Study key={survey.id} survey={survey} showEligibility />)}
          </div>
          <p className="section-note">Participation is voluntary. Read the study information before you decide. Please tell us what happened as you experienced it. Difficult experiences and unfavorable answers are welcome. Read how Remain handles responses on our <Link href="/privacy" className="text-link">research transparency page</Link>.</p>
          <ParticipationResource {...fieldGuide} />
        </div>
      </section>
    </>
  );
}
