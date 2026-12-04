import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";
import { Arrow } from "./ui";
import styles from "./ProjectCard.module.css";

// O visual tem o mesmo nome aqui e na página do projeto: ao abrir, ele "cresce"
// do card até o topo da página.
export function ProjectCard({ item }: { item: Project }) {
  return (
    <Link
      href={`/projetos/${item.slug}`}
      transitionTypes={["nav-forward"]}
      className={styles.card}
    >
      <ViewTransition name={`visual-${item.slug}`} share="morph" default="none">
        <div className={styles.visual}>
          <ProjectVisual slug={item.slug} />
        </div>
      </ViewTransition>
      <div className={styles.text}>
        <h3>{item.title}</h3>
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
    </Link>
  );
}

// Card final da lista: leva ao GitHub, onde está o resto.
export function MoreCard({ href }: { href: string }) {
  return (
    <a href={href} className={`${styles.card} ${styles.more}`}>
      <div className={styles.text}>
        <h3>Mais no GitHub</h3>
        <p>Estudos, experimentos e o código dos próximos projetos.</p>
        <p className={styles.meta}>
          <span>{href.replace(/^https?:\/\//, "")}</span>
          <span className={styles.open}>
            Abrir
            <Arrow />
          </span>
        </p>
      </div>
    </a>
  );
}
