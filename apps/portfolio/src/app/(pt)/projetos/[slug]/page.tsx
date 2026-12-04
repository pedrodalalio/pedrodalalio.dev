import { projectSlugs } from "@/content/projects";
import { ProjectPage } from "@/views/ProjectPage";
import { pageMetadata } from "@/views/metadata";

export function generateStaticParams() {
  // Com Cache Components a lista não pode ser vazia: sem projetos, o slug
  // provisório cai no notFound() da página.
  return (projectSlugs.length ? projectSlugs : ["em-breve"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">) {
  return pageMetadata.project("pt", (await params).slug);
}

export default async function Page({ params }: PageProps<"/projetos/[slug]">) {
  return <ProjectPage locale="pt" slug={(await params).slug} />;
}
