import Link from "next/link";
import { PageHeading, Scripture } from "../../components/editorial";
import { site } from "../../content/site";
import { pageMetadata } from "../../content/metadata";

export const metadata = pageMetadata("About", "Learn why Remain studies outreach, Christian discipleship, and how churches equip believers to serve.", "/about");

export default function AboutPage() {
  return (
    <>
      <PageHeading label="Our purpose" title="About Remain">
        Remain is a {site.platform} in development. Our purpose is to help churches reach people, cultivate lasting discipleship, and equip established believers to serve in ways that fit their gifts and availability.
      </PageHeading>
      <section className="section">
        <div className="shell prose-layout">
          <h2>Scripture and careful inquiry</h2>
          <div className="prose-copy">
            <p>John 15:16 describes the outcome we seek: fruit that remains. {site.equippingScripture} describes the responsibility of church leaders to equip believers for the work of ministry.</p>
            <p>The Remain Research Initiative studies how churches minister to people over time. We distinguish biblical principles, research hypotheses, observed associations, and established empirical findings. An association can invite further study. It cannot establish causation on its own.</p>
            <p>Christian discipleship is relational. Remain prioritizes personal care and community, and rejects scoring anyone’s spirituality or salvation or predicting conversion or spiritual outcomes.</p>
            <Link href="/research" className="text-link">Visit the research library</Link>
          </div>
        </div>
        <div className="shell prose-layout prose-followup">
          <h2>How Remain fits together</h2>
          <dl className="prose-copy">
            <dt>Remain Research</dt>
            <dd>Original research on outreach, follow-up, discipleship, and how established believers find meaningful ways to serve and learn across generations.</dd>
            <dt>Remain Method</dt>
            <dd>A proposed ministry framework informed by Scripture, with practical applications to be studied.</dd>
            <dt>Remain Software</dt>
            <dd>Future software designed to support follow-up, discipleship, and the relationships that make ministry possible. Remain is currently a research initiative.</dd>
          </dl>
        </div>
      </section>
      <Scripture />
    </>
  );
}
