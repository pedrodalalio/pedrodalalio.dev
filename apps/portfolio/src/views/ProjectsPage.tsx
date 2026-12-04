import Link from "next/link";
import { MoreCard, ProjectCard } from "@/components/site/ProjectCard";
import { Arrow, ExternalLink, PageTransition, ui } from "@/components/site/ui";
import { dict, paths, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { getProjects, getStudies } from "@/content/projects";
import styles from "./projects.module.css";

export function ProjectsPage({ locale }: { locale: Locale }) {
  const t = dict[locale].projects;
  const projects = getProjects(locale);
  const studies = getStudies(locale);

  return (
    <PageTransition>
      <header className={`${ui.wrap} ${ui.pageHead}`}>
        <h1 className={ui.pageTitle}>{t.title}</h1>
        <p className={ui.pageLede}>
          {t.lede} {projects.length === 0 && `${t.empty} `}
          {t.atWork}{" "}
          <Link
            className={styles.inline}
            href={paths(locale).experience}
            transitionTypes={["page"]}
          >
            {dict[locale].nav.experience}
          </Link>
          .
        </p>
      </header>

      <div className={`${ui.wrap} ${styles.grid}`}>
        {projects.map((item) => (
          <ProjectCard key={item.slug} item={item} locale={locale} level={2} />
        ))}
        <MoreCard href={profile.github} locale={locale} level={2} />
      </div>

      <section className={`${ui.wrap} ${styles.studies}`} aria-labelledby="estudos">
        <h2 id="estudos" className={styles.studiesTitle}>
          {t.studies}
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
