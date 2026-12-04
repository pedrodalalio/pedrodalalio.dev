// Projetos pessoais: o que construo por conta própria.
// Para adicionar um projeto, inclua um item aqui e (opcional) um visual em
// components/site/ProjectVisual.tsx com o mesmo slug.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  status?: string;
  details: string[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
