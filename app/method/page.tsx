import { PageHeading, Scripture } from "../../components/editorial";
import { MethodFunction } from "../../components/method";
import { pageMetadata } from "../../content/metadata";
import { ministryFunctions } from "../../content/method";

export const metadata = pageMetadata("The Remain Method", "Explore four proposed biblical ministry functions: Reach, Respond, Connect, and Establish.", "/method");

export default function MethodPage() {
  return (
    <>
      <PageHeading label="Proposed biblical framework" title="The Remain Method">
        Four ministry functions drawn from Scripture describe ways churches can care for people from a first invitation through ongoing discipleship.
      </PageHeading>
      <section className="section">
        <div className="shell">
          <aside className="notice">
            <p><strong>A framework for investigation.</strong> The practices below are examples. Remain will study how churches apply them and what patterns emerge.</p>
          </aside>
          <div className="method-grid detailed-method">
            {ministryFunctions.map((item) => <MethodFunction key={item.id} item={item} detailed />)}
          </div>
        </div>
      </section>
      <Scripture />
    </>
  );
}
