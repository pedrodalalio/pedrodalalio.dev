import Link from "next/link";
import { ui } from "@/components/site/ui";
import { dict, paths, type Locale } from "@/content/i18n";
import styles from "./not-found.module.css";

export function NotFoundPage({ locale }: { locale: Locale }) {
  const t = dict[locale].notFound;
  const p = paths(locale);
  return (
    <section className={`${ui.wrap} ${styles.page}`}>
      <p className={styles.code} aria-hidden>
        404
      </p>
      <h1 className={ui.pageTitle}>{t.title}</h1>
      <p className={ui.pageLede}>{t.text}</p>
      <div className={`${ui.actions} ${styles.actions}`}>
        <Link className={ui.primary} href={p.home}>
          {t.home}
        </Link>
        <Link className={ui.secondary} href={p.experience}>
          {t.experience}
        </Link>
      </div>
    </section>
  );
}
