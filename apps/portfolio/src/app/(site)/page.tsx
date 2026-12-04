import Link from "next/link";
import { HeroSignal } from "@/components/site/HeroSignal";
import { MoreCard, ProjectCard } from "@/components/site/ProjectCard";
import { Arrow, PageTransition, ui } from "@/components/site/ui";
import { experience, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import styles from "./home.module.css";

export default function Home() {
  return (
    <PageTransition>
      <section className={`${ui.wrap} ${styles.hero}`}>
        <h1 className={styles.title}>
          {profile.name},{" "}
          <span className={styles.role}>{profile.role.toLowerCase()}.</span>
        </h1>
        <p className={styles.lede}>
          Trabalho na GetZip construindo sistemas internos e produtos com
          Node.js, React e PostgreSQL. Boa parte do meu trabalho é automatizar o
          que antes era feito à mão.
        </p>
        <div className={`${ui.actions} ${styles.actions}`}>
          <Link
            className={ui.primary}
            href="/experiencia"
            transitionTypes={["page"]}
          >
            Ver experiência
          </Link>
          <Link
            className={ui.secondary}
            href="/projetos"
            transitionTypes={["page"]}
          >
            Projetos pessoais
          </Link>
        </div>
      </section>

      <HeroSignal />

      <section className={`${ui.wrap} ${styles.now}`} aria-labelledby="agora">
        <h2 id="agora" className={styles.label}>
          Agora
        </h2>
        <p className={styles.nowText}>
          Lançando um CRM que desenvolvi do zero na GetZip, para a base de cerca
          de 2.000 clientes ativos da empresa.
        </p>
      </section>

      <section
        className={`${ui.wrap} ${styles.section}`}
        aria-labelledby="experiencia"
      >
        <div className={styles.sectionHead}>
          <h2 id="experiencia" className={ui.heading}>
            Experiência
          </h2>
          <Link
            className={ui.more}
            href="/experiencia"
            transitionTypes={["page"]}
          >
            Currículo completo
            <Arrow />
          </Link>
        </div>
        <ol className={styles.jobs}>
          {experience.map((job) => (
            <li key={job.slug}>
              <Link
                href={`/experiencia#${job.slug}`}
                transitionTypes={["page"]}
              >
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
        <section
          className={`${ui.wrap} ${styles.section}`}
          aria-labelledby="projetos"
        >
          <div className={styles.sectionHead}>
            <h2 id="projetos" className={ui.heading}>
              Projetos pessoais
            </h2>
            <Link
              className={ui.more}
              href="/projetos"
              transitionTypes={["page"]}
            >
              Ver todos
              <Arrow />
            </Link>
          </div>
          <div className={styles.grid}>
            {projects.slice(0, 2).map((item) => (
              <ProjectCard key={item.slug} item={item} />
            ))}
            <MoreCard href={profile.github} />
          </div>
        </section>
      )}
    </PageTransition>
  );
}
