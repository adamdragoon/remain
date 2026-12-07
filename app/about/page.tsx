import { PageHeading, Scripture } from "../../components/editorial";
import { pageMetadata } from "../../content/metadata";
import { site } from "../../content/site";

export const metadata = pageMetadata("About Remain", "Learn why Adam Dragoon developed Remain from within Christian Fellowship Ministries to serve local churches and their pastors.", "/about");

export default function AboutPage() {
  return (
    <>
      <PageHeading label="Our purpose" title="About Remain">
        Remain is an independently developed ministry research initiative born out of a commitment to evangelism, discipleship, church planting, and world evangelism.
      </PageHeading>
      <section className="section">
        <div className="shell prose-layout">
          <h2>Where Remain comes from</h2>
          <div className="prose-copy">
            <p>{site.author}, a minister within Christian Fellowship Ministries (CFM), developed Remain from within the fellowship known as The Potter’s House, The Door, and Victory Chapel. The research and proposals on this site are Remain’s own.</p>
            <p>{site.guidingPrinciple} We want to see another soul saved, another convert established in the local church, and another disciple prepared for the harvest field.</p>
          </div>
        </div>
        <div className="shell prose-layout prose-followup">
          <h2>Serving the pastor and the local church</h2>
          <div className="prose-copy">
            <p>Scripture establishes our convictions. Research helps us examine how we put them into practice. We believe in repentance, salvation through Jesus Christ, the new birth, and the work of the Holy Ghost in changing lives. Church attendance alone cannot tell us who has been converted or how someone is growing in Christ.</p>
            <p>The local pastor oversees discipleship, ministry appointments, and the preparation and sending of workers. Remain can help churches ask questions about their ministry. Personal example, prayer, and pastoral care belong to the life of the local church.</p>
          </div>
        </div>
        <div className="shell prose-layout prose-followup">
          <h2>How Remain fits together</h2>
          <dl className="prose-copy">
            <dt>Remain Research</dt>
            <dd>Studies how churches reach people, follow up, establish converts, and help believers take responsibility for ministry.</dd>
            <dt>The Remain Framework</dt>
            <dd>Brings familiar biblical principles together for discussion and study in the local church.</dd>
            <dt>Proposed tools</dt>
            <dd>Future tools may help pastors and saints remember and carry out the personal work they have agreed to do.</dd>
          </dl>
        </div>
      </section>
      <Scripture />
    </>
  );
}
