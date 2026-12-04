import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { ui } from "@/components/site/ui";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <SiteShell>
      <section className={`${ui.wrap} ${styles.page}`}>
        <p className={styles.code} aria-hidden>
          404
        </p>
        <h1 className={ui.pageTitle}>Página não encontrada</h1>
        <p className={ui.pageLede}>
          O endereço pode ter mudado ou estar digitado errado. Daqui você volta para o início ou
          vê a experiência.
        </p>
        <div className={`${ui.actions} ${styles.actions}`}>
          <Link className={ui.primary} href="/">
            Ir para o início
          </Link>
          <Link className={ui.secondary} href="/experiencia">
            Ver experiência
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
