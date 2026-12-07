import Link from "next/link";
import { Scripture } from "../components/editorial";
import { MethodFunction } from "../components/method";
import { Study } from "../components/study";
import { pageMetadata } from "../content/metadata";
import { ministryFunctions } from "../content/method";
import { site, surveys } from "../content/site";

export const metadata = pageMetadata(site.name, site.description, "/");

const fellowshipPriorities = [
  "Evangelism",
  "Conversion",
  "The local church",
  "Discipleship",
  "Church planting",
  "World evangelism",
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="home-heading">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">{site.initiative}</p>
            <h1 id="home-heading">That your fruit <em>should remain.</em></h1>
            <p className="hero-lead">Reaching souls. Establishing converts. Making disciples. Reproducing the vision.</p>
            <p className="hero-description">
              Remain is a biblical ministry framework and research initiative developed from within Christian Fellowship Ministries. It serves local churches as they equip believers to take part in the Great Commission.
            </p>
            <div className="hero-actions">
              <Link href="/participate" className="button button-primary">Participate in the Research</Link>
              <Link href="/method" className="button button-outline">Explore the Framework</Link>
            </div>
          </div>
          <Scripture placement="hero" />
        </div>
      </section>

      <section className="section" aria-labelledby="vision-heading">
        <div className="shell prose-layout">
          <div>
            <p className="eyebrow">The vision we inherited</p>
            <h2 id="vision-heading">A vision worth preserving</h2>
          </div>
          <div className="prose-copy">
            <p>Our fellowship was built on a biblical vision. Win souls to Jesus Christ. Establish new converts in the local church. Make disciples and send workers into the harvest field. Every generation must contend for that vision.</p>
            <p>How well are we caring for people who respond to our preaching? What are we passing on to the next generation? Whose potential have we overlooked in our own congregation?</p>
            <p><strong>{site.guidingPrinciple}</strong></p>
          </div>
        </div>
        <ul className="shell ministry-priorities" aria-label="Foundational ministry priorities">
          {fellowshipPriorities.map((priority) => <li key={priority}>{priority}</li>)}
        </ul>
      </section>

      <section className="section method-section" aria-labelledby="method-heading">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">The Remain Framework</p>
              <h2 id="method-heading">Four ministries. One mission.</h2>
              <p>Andrew, Ananias, Barnabas, and Timothy show what this work looks like. Mobilize runs through all four, equipping every saint to take part in a vision that reaches beyond our own congregation through church planting and world evangelism.</p>
            </div>
            <Link href="/method" className="text-link">See how the ministries fit together</Link>
          </div>
          <div className="method-grid">
            {ministryFunctions.map((item) => <MethodFunction key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ownership-heading">
        <div className="shell prose-layout">
          <div>
            <p className="eyebrow">Every saint in the vision</p>
            <h2 id="ownership-heading">From “they” to “we”</h2>
          </div>
          <div className="prose-copy">
            <p><strong>{site.supportingMessage}</strong></p>
            <p>A church becomes more than a place we attend when we pray for its work, invest in its mission, and carry some responsibility for it. A saint who never stands behind a pulpit can still witness, pray, give, and help someone else learn to serve.</p>
            <p><strong>The Untapped Church</strong> asks what helps established believers serve faithfully, what keeps willing people on the sidelines, and what happens when generations learn from each other.</p>
            <Link href="/participate#RR-006" className="text-link">Read about The Untapped Church</Link>
          </div>
        </div>
      </section>

      <section className="section research-section" aria-labelledby="studies-heading">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Remain Research</p>
              <h2 id="studies-heading">What can we learn?</h2>
              <p>Revival depends on the Holy Ghost. Discipleship takes the personal investment of a faithful pastor and a church family. Research can help us ask better questions and notice people or opportunities we might have overlooked.</p>
            </div>
            <Link href="/research" className="text-link">Explore the research library</Link>
          </div>
          <div className="study-grid">
            {surveys.map((survey) => <Study key={survey.id} survey={survey} />)}
          </div>
        </div>
      </section>

      <section className="section participation-section" aria-labelledby="participation-heading">
        <div className="shell prose-layout">
          <h2 id="participation-heading">Participate in the research</h2>
          <div className="prose-copy">
            <p>Pastors, current church members, and people who no longer attend can help us understand different parts of the work. Choose the study that fits your experience.</p>
            <p>Participation is voluntary. Honest responses matter, including when they describe difficult experiences or ways a church fell short.</p>
            <Link href="/participate" className="button button-primary">Find the right study</Link>
          </div>
        </div>
      </section>
    </>
  );
}
