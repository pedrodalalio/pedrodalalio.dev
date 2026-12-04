import type { Metadata } from "next";
import { alternates, dict, paths, type Locale } from "@/content/i18n";
import { getProject } from "@/content/projects";

// Metadados de cada página, com o link para a versão no outro idioma.
export const pageMetadata = {
  home: (locale: Locale): Metadata => ({
    alternates: alternates(locale, (l) => paths(l).home),
  }),
  experience: (locale: Locale): Metadata => ({
    title: dict[locale].experience.title,
    description: dict[locale].experience.description,
    alternates: alternates(locale, (l) => paths(l).experience),
  }),
  projects: (locale: Locale): Metadata => ({
    title: dict[locale].projects.title,
    description: dict[locale].projects.description,
    alternates: alternates(locale, (l) => paths(l).projects),
  }),
  project: (locale: Locale, slug: string): Metadata => {
    const item = getProject(locale, slug);
    if (!item) return {};
    return {
      title: item.title,
      description: item.summary,
      alternates: alternates(locale, (l) => paths(l).project(slug)),
    };
  },
};
