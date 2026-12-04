import type { MetadataRoute } from "next";
import { paths, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { projectSlugs } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: ((l: Locale) => string)[] = [
    (l) => paths(l).home,
    (l) => paths(l).experience,
    (l) => paths(l).projects,
    ...projectSlugs.map((slug) => (l: Locale) => paths(l).project(slug)),
  ];
  const url = (path: string) => `${profile.site}${path === "/" ? "" : path}`;
  return pages.flatMap((page) =>
    (["pt", "en"] as const).map((l) => ({
      url: url(page(l)),
      alternates: { languages: { "pt-BR": url(page("pt")), en: url(page("en")) } },
    })),
  );
}
