import { dict, type Locale } from "@/content/i18n";
import { getProfile } from "@/content/profile";
import { ExternalLink, ui } from "./ui";
import styles from "./SiteFooter.module.css";

export function SiteFooter({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const t = dict[locale].footer;
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.lead}>{t.lead}</p>
        </div>
        <div className={ui.actions}>
          <a className={ui.primary} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ExternalLink className={ui.secondary} href={profile.linkedin}>
            LinkedIn
          </ExternalLink>
          <ExternalLink className={ui.secondary} href={profile.github}>
            GitHub
          </ExternalLink>
        </div>
      </div>
      <p className={styles.base}>
        {profile.name}, {profile.location}
      </p>
    </footer>
  );
}
