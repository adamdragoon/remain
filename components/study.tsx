import { ClipboardList, UsersRound } from "lucide-react";
import { participationUrl, surveys } from "../content/site";

export function Study({ survey, showEligibility = false }: Readonly<{
  survey: (typeof surveys)[number];
  showEligibility?: boolean;
}>) {
  const Icon = survey.id === "RR-001" ? ClipboardList : UsersRound;
  const href = participationUrl(survey);
  const Heading = showEligibility ? "h2" : "h3";

  return (
    <article className="study" aria-labelledby={survey.id}>
      <div className="study-top">
        <span className="study-icon"><Icon aria-hidden="true" size={21} strokeWidth={1.65} /></span>
        <p className="study-id">{survey.id} · v{survey.version}</p>
      </div>
      <Heading id={survey.id}>{survey.title}</Heading>
      <p className="study-audience">{survey.audience}</p>
      <p className="study-description">{survey.description}</p>
      {showEligibility && (
        <div className="study-eligibility">
          <h3>Eligibility</h3>
          <p>{survey.eligibility}</p>
        </div>
      )}
      <div className="study-footer">
        <span className="status">{href ? "Recruiting" : "Recruitment closed"}</span>
        {showEligibility && (href ? (
          <a href={href} className="button button-primary" aria-label={`Take the survey: ${survey.title}`}>Take the survey</a>
        ) : (
          <button type="button" className="button button-disabled" disabled>Take the survey</button>
        ))}
      </div>
    </article>
  );
}
