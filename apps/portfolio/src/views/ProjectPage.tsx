import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ProjectVisual } from "@/components/site/ProjectVisual";
import { Arrow, ExternalLink, PageTransition, ui } from "@/components/site/ui";
import { dict, paths, type Locale } from "@/content/i18n";
import { getProjects } from "@/content/projects";
import styles from "./project.module.css";

export function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const t = dict[locale].project;
  const p = paths(locale);
  const projects = getProjects(locale);
  const item = projects.find((x) => x.slug === slug);
  if (!item) notFound();

  const index = projects.indexOf(item);
  const prev =
    projects.length > 1 ? projects[(index - 1 + projects.length) % projects.length] : null;
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;

  return (
    <PageTransition>
      <div className={ui.wrap}>
        <Link className={styles.back} href={p.projects} transitionTypes={["nav-back"]}>
          <Arrow back />
          {t.back}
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
          <div className={styles.sections}>
            <section aria-labelledby="faz">
              <h2 id="faz" className={styles.h2}>
                {t.features}
              </h2>
              <ul className={styles.details}>
                {item.features.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </section>
            {item.decisions && (
              <section aria-labelledby="decisoes">
                <h2 id="decisoes" className={styles.h2}>
                  {t.decisions}
                </h2>
                <ul className={styles.details}>
                  {item.decisions.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className={styles.aside}>
            <div className={styles.links}>
              {item.links.map((l, i) => (
                <ExternalLink
                  key={l.href}
                  className={i === 0 ? ui.primary : ui.secondary}
                  href={l.href}
                >
                  {l.label}
                  <Arrow />
                </ExternalLink>
              ))}
            </div>
            <div>
              <h2 className={styles.asideTitle}>{t.stack}</h2>
              <ul className={ui.chips}>
                {item.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {prev && next && (
          <nav className={styles.pager} aria-label={t.others}>
            <Link href={p.project(prev.slug)} transitionTypes={["nav-back"]}>
              <span>
                <Arrow back />
                {t.prev}
              </span>
              {prev.title}
            </Link>
            <Link href={p.project(next.slug)} transitionTypes={["nav-forward"]}>
              <span>
                {t.next}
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
