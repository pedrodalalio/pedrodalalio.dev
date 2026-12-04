import type { Metadata } from "next";
import Link from "next/link";
import { MoreCard, ProjectCard } from "@/components/site/ProjectCard";
import { Arrow, ExternalLink, PageTransition, ui } from "@/components/site/ui";
import { profile } from "@/content/profile";
import { projects, studies } from "@/content/projects";
import styles from "./projetos.module.css";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos pessoais: o que construo por conta própria.",
};

export default function Projetos() {
  return (
    <PageTransition>
      <header className={`${ui.wrap} ${ui.pageHead}`}>
        <h1 className={ui.pageTitle}>Projetos</h1>
        <p className={ui.pageLede}>
          O que construo por conta própria, fora do trabalho.{" "}
          {projects.length === 0 &&
            "Os primeiros entram aqui em breve; por enquanto, o código está no GitHub. "}
          O que faço nas empresas está em{" "}
          <Link className={styles.inline} href="/experiencia" transitionTypes={["page"]}>
            Experiência
          </Link>
          .
        </p>
      </header>

      <div className={`${ui.wrap} ${styles.grid}`}>
        {projects.map((item) => (
          <ProjectCard key={item.slug} item={item} />
        ))}
        <MoreCard href={profile.github} />
      </div>

      <section className={`${ui.wrap} ${styles.studies}`} aria-labelledby="estudos">
        <h2 id="estudos" className={styles.studiesTitle}>
          Outros estudos
        </h2>
        <ul>
          {studies.map((study) => (
            <li key={study.href}>
              <ExternalLink href={study.href}>
                <strong>{study.title}</strong>
                <span>{study.summary}</span>
                <Arrow />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>
    </PageTransition>
  );
}
