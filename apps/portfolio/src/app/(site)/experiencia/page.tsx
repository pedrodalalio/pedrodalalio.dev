import type { Metadata } from "next";
import { PageTransition, ui } from "@/components/site/ui";
import { education, experience, languages, skills } from "@/content/profile";
import styles from "./experiencia.module.css";

export const metadata: Metadata = {
  title: "Experiência",
  description: "Experiência profissional, formação e competências.",
};

export default function Experiencia() {
  return (
    <PageTransition>
      <header className={`${ui.wrap} ${ui.pageHead}`}>
        <h1 className={ui.pageTitle}>Experiência</h1>
        <p className={ui.pageLede}>
          3 anos construindo e mantendo aplicações web em produção, com foco em Node.js, React e
          PHP/Laravel. Também cuido de CI/CD com Jenkins e Docker e de deploy em servidores Linux.
        </p>
      </header>

      <ol className={`${ui.wrap} ${styles.timeline}`}>
        {experience.map((job, index) => {
          return (
            <li key={job.slug} id={job.slug} className={styles.job} data-current={index === 0 || undefined}>
              <div className={styles.when}>
                <span>{job.period}</span>
                <span className={styles.where}>{job.location}</span>
              </div>
              <div className={styles.rail} aria-hidden>
                <span className={styles.dot} />
                <span className={styles.line} />
              </div>
              <div className={styles.what}>
                <h2 className={styles.role}>
                  {job.role}
                  <span className={styles.company}>{job.company}</span>
                </h2>
                <ul className={styles.points}>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>

      <section className={`${ui.wrap} ${styles.extra}`} aria-label="Formação e competências">
        <div>
          <h2 className={styles.extraTitle}>Formação</h2>
          <p>{education}</p>
          <h2 className={`${styles.extraTitle} ${styles.spaced}`}>Idiomas</h2>
          {languages.map((l) => (
            <p key={l.name}>
              {l.name}: <span className={styles.dim}>{l.level}</span>
            </p>
          ))}
        </div>
        <div>
          <h2 className={styles.extraTitle}>Competências</h2>
          <dl className={styles.skills}>
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>
                  <ul className={ui.chips}>
                    {items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </PageTransition>
  );
}
