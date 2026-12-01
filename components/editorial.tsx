import type { ReactNode } from "react";
import { site } from "../content/site";

export function PageHeading({ label, title, children }: Readonly<{
  label: string;
  title: string;
  children: ReactNode;
}>) {
  return (
    <header className="page-heading">
      <div className="shell">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="intro">{children}</p>
      </div>
    </header>
  );
}

export function Scripture() {
  return (
    <figure className="scripture">
      <div className="shell scripture-inner">
        <blockquote>
          <p>“{site.scripture.quote}”</p>
        </blockquote>
        <figcaption>{site.scripture.reference} <span>· {site.scripture.translation}</span></figcaption>
      </div>
    </figure>
  );
}
