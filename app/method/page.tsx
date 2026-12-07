import Link from "next/link";
import { PageHeading, Scripture } from "../../components/editorial";
import { FrameworkDiagram } from "../../components/framework-diagram";
import { MethodFunction } from "../../components/method";
import { pageMetadata } from "../../content/metadata";
import { ministryFunctions } from "../../content/method";
import { site } from "../../content/site";

export const metadata = pageMetadata("The Remain Framework", "Explore four biblical ministry functions that help local churches reach souls, establish converts, make disciples, and prepare workers for the harvest field.", "/method");

export default function MethodPage() {
  return (
    <>
      <PageHeading label="The Remain Framework" title="Four ministries. One mission.">
        Andrew, Ananias, Barnabas, and Timothy show us how believers can reach souls, establish converts, build spiritual family, and make disciples who can make disciples.
      </PageHeading>
      <section className="section" aria-labelledby="framework-heading">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2 id="framework-heading">The life of the local church</h2>
              <p>Remain brings these familiar biblical principles together as a proposed framework for ministry and research. Its practical applications are open questions for study.</p>
            </div>
          </div>
          <FrameworkDiagram />
          <div className="method-grid detailed-method">
            {ministryFunctions.map((item) => <MethodFunction key={item.id} item={item} detailed />)}
          </div>
        </div>
      </section>
      <section className="section method-section" aria-labelledby="mobilize">
        <div className="shell prose-layout">
          <div>
            <p className="eyebrow">Mobilize · {site.equippingScripture}</p>
            <h2 id="mobilize">From “they” to “we”</h2>
          </div>
          <div className="prose-copy">
            <p>When we speak of what <em>we</em> are doing as a church, the question becomes personal. Who can I witness to? Who can I help get established? What have I received that I can pass on?</p>
            <p>{site.equippingScripture} gives church leaders the responsibility of equipping believers for ministry. That responsibility runs through Reach, Respond, Connect, and Establish. A personal invitation can help a saint discover and develop what God has placed in them. An experienced believer can take someone along to witness, pray, and learn to carry responsibility.</p>
            <p>Every saint can contribute to the Great Commission through prayer, giving, evangelism, service, or discipleship. Those called and prepared to go are sent under pastoral oversight. Make ministry responsibilities clear and sustainable. Let people agree freely to what they take on, and honor genuine limitations.</p>
            <p>Where could our church help someone move from watching to sharing responsibility for the work?</p>
            <Link href="/participate#RR-006" className="text-link">Read about The Untapped Church</Link>
          </div>
        </div>
      </section>
      <Scripture />
    </>
  );
}
