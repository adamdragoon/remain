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

export function Scripture({ placement = "section" }: Readonly<{ placement?: "hero" | "section" }>) {
  const { lead, emphasis, reference, translation, copyright } = site.scripture;

  return (
    <figure className={placement === "hero" ? "hero-scripture" : "scripture"}>
      <blockquote>
        <p>“{lead} <strong>{emphasis}</strong>”</p>
      </blockquote>
      <figcaption>
        {reference} {translation}
        <small className="scripture-credit">{copyright}</small>
      </figcaption>
    </figure>
  );
}
