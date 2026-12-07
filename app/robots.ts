import type { MetadataRoute } from "next";
import { getSite } from "@/lib/content";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { url } = await getSite();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/checkout", "/uikits"] },
    sitemap: `${url}/sitemap.xml`,
  };
}
