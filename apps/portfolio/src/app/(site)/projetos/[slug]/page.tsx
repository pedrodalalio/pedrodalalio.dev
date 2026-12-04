import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ProjectVisual } from "@/components/site/ProjectVisual";
import { Arrow, PageTransition, ui } from "@/components/site/ui";
import { getProject, projects } from "@/content/projects";
import styles from "./projeto.module.css";

export function generateStaticParams() {
  // Com Cache Components a lista não pode ser vazia. Enquanto não houver
  // projetos, um slug qualquer cai no notFound() abaixo.
  if (projects.length === 0) return [{ slug: "em-breve" }];
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const item = getProject((await params).slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function Projeto({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const item = getProject(slug);
  if (!item) notFound();

  const index = projects.indexOf(item);
  const prev = projects.length > 1 ? projects[(index - 1 + projects.length) % projects.length] : null;
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;

  return (
    <PageTransition>
      <div className={ui.wrap}>
        <Link className={styles.back} href="/projetos" transitionTypes={["nav-back"]}>
          <Arrow back />
          Todos os projetos
        </Link>

        <header className={styles.head}>
          <p className={styles.meta}>
            {item.year}
            {item.status && `, ${item.status.toLowerCase()}`}
          </p>
          <h1 className={ui.pageTitle}>{item.title}</h1>
          <p className={ui.pageLede}>{item.summary}</p>
        </header>

        <ViewTransition name={`visual-${item.slug}`} share="morph" default="none">
          <div className={styles.panel}>
            <ProjectVisual slug={item.slug} large />
          </div>
        </ViewTransition>

        <div className={styles.body}>
          <section aria-labelledby="detalhes">
            <h2 id="detalhes" className={styles.h2}>
              O que tem aqui
            </h2>
            <ul className={styles.details}>
              {item.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>

          <aside className={styles.aside}>
            <div>
              <h2 className={styles.asideTitle}>Stack</h2>
              <ul className={ui.chips}>
                {item.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            {item.links && item.links.length > 0 && (
              <div>
                <h2 className={styles.asideTitle}>Links</h2>
                <div className={ui.actions}>
                  {item.links.map((l) => (
                    <a key={l.href} className={ui.secondary} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {prev && next && (
          <nav className={styles.pager} aria-label="Outros projetos">
            <Link href={`/projetos/${prev.slug}`} transitionTypes={["nav-back"]}>
              <span>
                <Arrow back />
                Anterior
              </span>
              {prev.title}
            </Link>
            <Link href={`/projetos/${next.slug}`} transitionTypes={["nav-forward"]}>
              <span>
                Próximo
                <Arrow />
              </span>
              {next.title}
            </Link>
          </nav>
        )}
      </div>
    </PageTransition>
  );
}
