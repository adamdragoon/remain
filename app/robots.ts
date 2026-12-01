import type { MetadataRoute } from "next";
import { isProductionDeployment, site } from "../content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: isProductionDeployment ? `${site.origin}/sitemap.xml` : undefined,
  };
}
