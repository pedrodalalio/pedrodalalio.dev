import Link from "next/link";
import { HeroSignal } from "@/components/site/HeroSignal";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Arrow, PageTransition, ui } from "@/components/site/ui";
import { dict, paths, type Locale } from "@/content/i18n";
import { getExperience, getProfile } from "@/content/profile";
import { getProjects } from "@/content/projects";
import styles from "./home.module.css";

export function HomePage({ locale }: { locale: Locale }) {
  const t = dict[locale].home;
  const p = paths(locale);
  const profile = getProfile(locale);
  const experience = getExperience(locale);
  const projects = getProjects(locale);

  return (
    <PageTransition>
      <section className={`${ui.wrap} ${styles.hero}`}>
        <h1 className={styles.title}>
          {profile.name}, <span className={styles.role}>{profile.role.toLowerCase()}.</span>
        </h1>
        <p className={styles.lede}>{t.lede}</p>
        <div className={`${ui.actions} ${styles.actions}`}>
          <Link className={ui.primary} href={p.experience} transitionTypes={["page"]}>
            {t.viewExperience}
          </Link>
          <Link className={ui.secondary} href={p.projects} transitionTypes={["page"]}>
            {t.personalProjects}
          </Link>
        </div>
      </section>

      <HeroSignal />

      <section className={`${ui.wrap} ${styles.now}`} aria-labelledby="agora">
        <h2 id="agora" className={styles.label}>
          {t.now}
        </h2>
        <p className={styles.nowText}>{t.nowText}</p>
      </section>

      <section className={`${ui.wrap} ${styles.section}`} aria-labelledby="experiencia">
        <div className={styles.sectionHead}>
          <h2 id="experiencia" className={ui.heading}>
            {t.experience}
          </h2>
          <Link className={ui.more} href={p.experience} transitionTypes={["page"]}>
            {t.fullResume}
            <Arrow />
          </Link>
        </div>
        <ol className={styles.jobs}>
          {experience.map((job) => (
            <li key={job.slug}>
              <Link href={`${p.experience}#${job.slug}`} transitionTypes={["page"]}>
                <span className={styles.jobRole}>
                  {job.role}
                  <span>{job.company}</span>
                </span>
                <span className={styles.jobPeriod}>{job.period}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {projects.length > 0 && (
        <section className={`${ui.wrap} ${styles.section}`} aria-labelledby="projetos">
          <div className={styles.sectionHead}>
            <h2 id="projetos" className={ui.heading}>
              {t.personalProjects}
            </h2>
            <Link className={ui.more} href={p.projects} transitionTypes={["page"]}>
              {t.seeAll}
              <Arrow />
            </Link>
          </div>
          <div className={styles.grid}>
            {projects.slice(0, 3).map((item) => (
              <ProjectCard key={item.slug} item={item} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </PageTransition>
  );
}
