type ParticipationResourceProps = Readonly<{
  title: string;
  approvedDownloadUrl: `https://${string}` | null;
}>;

export function ParticipationResource({ title, approvedDownloadUrl }: ParticipationResourceProps) {
  if (!approvedDownloadUrl) return null;

  return (
    <section className="notice participation-resource" aria-labelledby="participation-resource-heading">
      <h2 id="participation-resource-heading">{title}</h2>
      <p>A complimentary ministry field guide for survey participants with biblical foundations, research findings, practical applications, and printable worksheets.</p>
      <a href={approvedDownloadUrl} className="button button-outline">Download the field guide</a>
    </section>
  );
}
