import { PageTransition, ui } from "@/components/site/ui";
import { dict, type Locale } from "@/content/i18n";
import { getExperience, getResume } from "@/content/profile";
import styles from "./experience.module.css";

export function ExperiencePage({ locale }: { locale: Locale }) {
  const t = dict[locale].experience;
  const experience = getExperience(locale);
  const { education, languages, skills } = getResume(locale);

  return (
    <PageTransition>
      <header className={`${ui.wrap} ${ui.pageHead}`}>
        <h1 className={ui.pageTitle}>{t.title}</h1>
        <p className={ui.pageLede}>{t.lede}</p>
      </header>

      <ol className={`${ui.wrap} ${styles.timeline}`}>
        {experience.map((job, index) => (
          <li
            key={job.slug}
            id={job.slug}
            className={styles.job}
            data-current={index === 0 || undefined}
          >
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
        ))}
      </ol>

      <section className={`${ui.wrap} ${styles.extra}`} aria-label={t.extraLabel}>
        <div>
          <h2 className={styles.extraTitle}>{t.education}</h2>
          <p>{education}</p>
          <h2 className={`${styles.extraTitle} ${styles.spaced}`}>{t.languages}</h2>
          {languages.map((l) => (
            <p key={l.name}>
              {l.name}: <span className={styles.dim}>{l.level}</span>
            </p>
          ))}
        </div>
        <div>
          <h2 className={styles.extraTitle}>{t.skills}</h2>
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
