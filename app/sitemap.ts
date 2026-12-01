import type { MetadataRoute } from "next";
import { footerNavigation, navigation, site } from "../content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...[...navigation, ...footerNavigation].map(({ href }) => href)].map((path) => ({
    url: new URL(path, site.origin).href,
  }));
}
