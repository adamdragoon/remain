import { HandHeart, Leaf, MessagesSquare, Waypoints } from "lucide-react";
import type { ministryFunctions } from "../content/method";

const icons = { reach: MessagesSquare, respond: HandHeart, connect: Waypoints, establish: Leaf };

export function MethodFunction({ item, detailed = false }: Readonly<{
  item: (typeof ministryFunctions)[number];
  detailed?: boolean;
}>) {
  const Icon = icons[item.id];
  const Heading = detailed ? "h2" : "h3";

  return (
    <article className="method-function" aria-labelledby={item.id}>
      <Icon size={26} strokeWidth={1.45} aria-hidden="true" />
      <p className="method-name">{item.name}</p>
      <Heading id={item.id}>{item.function}</Heading>
      <p className="method-reference">{item.scripture}</p>
      {detailed ? (
        <div className="method-detail">
          <p className="method-summary">{item.summary}</p>
          <p>{item.biblicalContext}</p>
          <h3>In the local church</h3>
          <p>{item.congregation}</p>
          <h3>For every believer</h3>
          <p>{item.members}</p>
          <h3>For pastors and ministry leaders</h3>
          <p>{item.leaders}</p>
          <h3>Church planting and world evangelism</h3>
          <p>{item.mission}</p>
          <h3>Questions for discussion</h3>
          <ul>{item.questions.map((question) => <li key={question}>{question}</li>)}</ul>
        </div>
      ) : <p>{item.summary}</p>}
    </article>
  );
}
