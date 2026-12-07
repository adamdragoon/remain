import Image from "next/image";
import Link from "next/link";
import { footerNavigation, navigation, site } from "../content/site";

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Remain home">
      <Image src="/brand-mark.svg" width={36} height={36} alt="" unoptimized />
      <span>{site.wordmark}</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} className={href === "/participate" ? "nav-participate" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand />
            <p className="footer-tagline">{site.tagline}</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {[...navigation, ...footerNavigation].map(({ href, label }) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
        </div>
        <div className="footer-end">
          <span>{site.guidingPrinciple}</span>
          <Link href="/about">Independently developed by {site.author}</Link>
        </div>
      </div>
    </footer>
  );
}
