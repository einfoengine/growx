import type { MetadataRoute } from "next";
import { BLOG_POST_SLUGS, SERVICE_SLUGS, getSite } from "@/lib/content";

const STATIC_ROUTES = [
  "",
  "/services",
  "/founder-presence",
  "/pricing",
  "/process",
  "/about",
  "/become-a-partner",
  "/contact",
  "/blog",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { url } = await getSite();
  const paths = [
    ...STATIC_ROUTES,
    ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
    ...BLOG_POST_SLUGS.map((slug) => `/blog/${slug}`),
  ];
  return paths.map((path) => ({ url: `${url}${path}` }));
}
