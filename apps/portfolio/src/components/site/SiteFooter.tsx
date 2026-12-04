import { profile } from "@/content/profile";
import { ExternalLink, ui } from "./ui";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>Contato</h2>
          <p className={styles.lead}>
            Aberto a novas oportunidades. Me chama por e-mail ou LinkedIn.
          </p>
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
