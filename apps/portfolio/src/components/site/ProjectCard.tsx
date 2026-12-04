import Link from "next/link";
import { ViewTransition } from "react";
import { dict, paths, type Locale } from "@/content/i18n";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";
import { Arrow, ExternalLink } from "./ui";
import styles from "./ProjectCard.module.css";

// O card inteiro leva ao projeto (link "esticado" a partir do título), menos o
// visual, que fica por cima para dar para brincar com ele.
// O visual tem o mesmo nome aqui e na página do projeto: ao abrir, ele "cresce"
// do card até o topo da página.
// level: nível do título do card, para seguir a hierarquia da página (h2 logo
// abaixo do h1, h3 dentro de uma seção).
export function ProjectCard({
  item,
  locale,
  level = 3,
}: {
  item: Project;
  locale: Locale;
  level?: 2 | 3;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  const t = dict[locale].projects;
  return (
    <article className={styles.card}>
      <ViewTransition name={`visual-${item.slug}`} share="morph" default="none">
        <div className={styles.visual}>
          <ProjectVisual slug={item.slug} />
        </div>
      </ViewTransition>
      <div className={styles.text}>
        <Heading>
          <Link
            href={paths(locale).project(item.slug)}
            transitionTypes={["nav-forward"]}
            className={styles.stretch}
          >
            {item.title}
          </Link>
        </Heading>
        <p>{item.summary}</p>
        <p className={styles.meta}>
          <span>
            {item.year}
            {item.status && `, ${item.status.toLowerCase()}`}
          </span>
          <span className={styles.open}>
            {t.viewProject}
            <Arrow />
          </span>
        </p>
      </div>
    </article>
  );
}

// Card final da lista: leva ao GitHub, onde está o resto.
export function MoreCard({
  href,
  locale,
  level = 3,
}: {
  href: string;
  locale: Locale;
  level?: 2 | 3;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  const t = dict[locale].projects;
  return (
    <article className={`${styles.card} ${styles.more}`}>
      <div className={styles.text}>
        <Heading>
          <ExternalLink href={href} className={styles.stretch}>
            {t.more}
          </ExternalLink>
        </Heading>
        <p>{t.moreText}</p>
        <p className={styles.meta}>
          <span>{href.replace(/^https?:\/\//, "")}</span>
          <span className={styles.open}>
            {t.open}
            <Arrow />
          </span>
        </p>
      </div>
    </article>
  );
}
