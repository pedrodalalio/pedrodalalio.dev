import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";
import { Arrow, ExternalLink } from "./ui";
import styles from "./ProjectCard.module.css";

// O card inteiro leva ao projeto (link "esticado" a partir do título), menos o
// visual, que fica por cima para dar para brincar com ele.
// O visual tem o mesmo nome aqui e na página do projeto: ao abrir, ele "cresce"
// do card até o topo da página.
export function ProjectCard({ item }: { item: Project }) {
  return (
    <article className={styles.card}>
      <ViewTransition name={`visual-${item.slug}`} share="morph" default="none">
        <div className={styles.visual}>
          <ProjectVisual slug={item.slug} />
        </div>
      </ViewTransition>
      <div className={styles.text}>
        <h3>
          <Link
            href={`/projetos/${item.slug}`}
            transitionTypes={["nav-forward"]}
            className={styles.stretch}
          >
            {item.title}
          </Link>
        </h3>
        <p>{item.summary}</p>
        <p className={styles.meta}>
          <span>
            {item.year}
            {item.status && `, ${item.status.toLowerCase()}`}
          </span>
          <span className={styles.open}>
            Ver projeto
            <Arrow />
          </span>
        </p>
      </div>
    </article>
  );
}

// Card final da lista: leva ao GitHub, onde está o resto.
export function MoreCard({ href }: { href: string }) {
  return (
    <article className={`${styles.card} ${styles.more}`}>
      <div className={styles.text}>
        <h3>
          <ExternalLink href={href} className={styles.stretch}>
            Mais no GitHub
          </ExternalLink>
        </h3>
        <p>Estudos, experimentos e o código de todos os projetos.</p>
        <p className={styles.meta}>
          <span>{href.replace(/^https?:\/\//, "")}</span>
          <span className={styles.open}>
            Abrir
            <Arrow />
          </span>
        </p>
      </div>
    </article>
  );
}
