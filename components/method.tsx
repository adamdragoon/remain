import { HandHeart, Leaf, Sprout, Waypoints } from "lucide-react";
import type { ministryFunctions } from "../content/method";

const icons = { reach: Sprout, respond: HandHeart, connect: Waypoints, establish: Leaf };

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
          <p>{item.biblicalContext}</p>
          <h3>Practical applications</h3>
          <p>{item.practice}</p>
        </div>
      ) : <p>{item.summary}</p>}
    </article>
  );
}
