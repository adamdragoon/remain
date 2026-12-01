import Link from "next/link";
import { PageHeading, Scripture } from "../../components/editorial";
import { pageMetadata } from "../../content/metadata";

export const metadata = pageMetadata("About", "Learn why Remain studies outreach, follow-up, relational belonging, and lasting Christian discipleship.", "/about");

export default function AboutPage() {
  return (
    <>
      <PageHeading label="Our purpose" title="About Remain">
        Remain helps local churches reach people, establish relationships, follow up with new believers, and develop lasting Christian discipleship.
      </PageHeading>
      <section className="section">
        <div className="shell prose-layout">
          <h2>Scripture and careful inquiry</h2>
          <div className="prose-copy">
            <p>Jesus’ words in John 15:16 shape our purpose. His call to bear fruit that abides draws our attention to what happens after someone first encounters a church or hears the gospel.</p>
            <p>The Remain Research Initiative studies how churches minister to people over time. We distinguish biblical principles, research hypotheses, observed associations, and established empirical findings. An association can invite further study. It cannot establish causation on its own.</p>
            <p>Christian discipleship is relational. Remain prioritizes personal care and community, and rejects scoring anyone’s spirituality or salvation or predicting conversion or spiritual outcomes.</p>
            <Link href="/research" className="text-link">Visit the research library</Link>
          </div>
        </div>
        <div className="shell prose-layout prose-followup">
          <h2>How Remain fits together</h2>
          <dl className="prose-copy">
            <dt>Remain Research</dt>
            <dd>Original research on church growth, follow-up, discipleship, and retention.</dd>
            <dt>Remain Method</dt>
            <dd>A proposed ministry framework informed by Scripture, with practical applications to be studied.</dd>
            <dt>Remain Software</dt>
            <dd>A future subscription platform intended to support church follow-up and discipleship.</dd>
          </dl>
        </div>
      </section>
      <Scripture />
    </>
  );
}
