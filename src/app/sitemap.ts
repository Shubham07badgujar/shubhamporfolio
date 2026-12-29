import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", "/quick", ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
