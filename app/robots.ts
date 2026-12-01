import type { MetadataRoute } from "next";
import { site } from "../content/site";

export default function robots(): MetadataRoute.Robots {
  // Let crawlers read the preview's noindex metadata.
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site.preview ? {} : { sitemap: `${site.origin}/sitemap.xml` }),
  };
}
