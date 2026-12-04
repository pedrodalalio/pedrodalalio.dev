import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/experiencia", "/projetos", ...projects.map((p) => `/projetos/${p.slug}`)];
  return pages.map((path) => ({ url: `${profile.site}${path}` }));
}
