import { projectSlugs } from "@/content/projects";
import { ProjectPage } from "@/views/ProjectPage";
import { pageMetadata } from "@/views/metadata";

export function generateStaticParams() {
  // Com Cache Components a lista não pode ser vazia: sem projetos, o slug
  // provisório cai no notFound() da página.
  return (projectSlugs.length ? projectSlugs : ["em-breve"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/en/projects/[slug]">) {
  return pageMetadata.project("en", (await params).slug);
}

export default async function Page({ params }: PageProps<"/en/projects/[slug]">) {
  return <ProjectPage locale="en" slug={(await params).slug} />;
}
