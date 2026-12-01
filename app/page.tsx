import Image from "next/image";
import Link from "next/link";
import { Scripture } from "../components/editorial";
import { MethodFunction } from "../components/method";
import { Study } from "../components/study";
import { pageMetadata } from "../content/metadata";
import { ministryFunctions } from "../content/method";
import { site, surveys } from "../content/site";

export const metadata = pageMetadata(site.name, site.description, "/");

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="home-heading">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">{site.initiative}</p>
            <h1 id="home-heading">What makes <em>fruit remain?</em></h1>
            <Scripture placement="hero" />
            <p className="hero-lead">{site.supportingMessage}</p>
            <p className="hero-description">
              We study how churches follow up, build relationships across generations, and equip believers to serve.
            </p>
            <div className="hero-actions">
              <Link href="/participate" className="button button-primary">Participate</Link>
              <Link href="/research" className="button button-outline">Explore the research</Link>
            </div>
          </div>
          <div className="hero-photo">
            <Image src="/images/olive-branch.webp" alt="Olives and silvery green leaves on an olive branch" fill preload sizes="(max-width: 720px) 100vw, (max-width: 1200px) 45vw, 530px" />
          </div>
        </div>
      </section>

      <section className="section studies-section" aria-labelledby="studies-heading">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Foundational studies</p>
              <h2 id="studies-heading">What we’re studying</h2>
              <p>Three studies explore how churches follow up, how people experience discipleship, and what helps established believers serve.</p>
            </div>
            <Link href="/participate" className="text-link">View all three studies</Link>
          </div>
          <div className="study-grid">
            {surveys.map((survey) => <Study key={survey.id} survey={survey} />)}
          </div>
        </div>
      </section>

      <section className="section method-section" aria-labelledby="method-heading">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">The Remain Method</p>
              <h2 id="method-heading">Four ministry functions</h2>
              <p>Scripture informs this proposed framework. Across all four functions, churches can equip believers to care for and serve one another.</p>
            </div>
            <Link href="/method" className="text-link">Explore the framework</Link>
          </div>
          <div className="method-grid">
            {ministryFunctions.map((item) => <MethodFunction key={item.id} item={item} />)}
          </div>
        </div>
      </section>
    </>
  );
}
