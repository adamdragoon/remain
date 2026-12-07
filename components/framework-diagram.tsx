import { BookOpen, Globe2 } from "lucide-react";
import { ministryFunctions } from "../content/method";

export function FrameworkDiagram() {
  return (
    <figure className="framework-diagram" aria-labelledby="framework-caption">
      <div className="framework-mission">
        <Globe2 size={28} strokeWidth={1.5} aria-hidden="true" />
        <div>
          <p className="framework-label">The larger mission</p>
          <p className="framework-title">Church planting and world evangelism</p>
          <p className="framework-reference">Matthew 28:18–20</p>
        </div>
      </div>
      <div className="framework-ministries">
        <p className="framework-label">Four ministry functions</p>
        <ul>
          {ministryFunctions.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>
                <span>{item.name}</span>
                <strong>{item.function}</strong>
              </a>
            </li>
          ))}
        </ul>
        <div className="framework-mobilize">
          <span className="framework-title">Mobilize</span>
          <span>Every saint taking part across all four functions</span>
        </div>
      </div>
      <div className="framework-foundation">
        <BookOpen size={28} strokeWidth={1.5} aria-hidden="true" />
        <div>
          <p className="framework-label">The foundation</p>
          <p className="framework-title">Jesus Christ, the Word of God, prayer, and the Holy Ghost</p>
        </div>
      </div>
      <figcaption id="framework-caption">
        These ministries overlap in the life of the local church. Each draws from the same foundation and serves the same mission.
      </figcaption>
    </figure>
  );
}
