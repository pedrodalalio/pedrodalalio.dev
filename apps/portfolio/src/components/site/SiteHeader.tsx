"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import styles from "./SiteHeader.module.css";

const links = [
  { href: "/projetos", label: "Projetos" },
  { href: "/experiencia", label: "Experiência" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header} style={{ viewTransitionName: "site-header" }}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} transitionTypes={["page"]}>
          <span className={styles.mark} aria-hidden>
            PD
          </span>
          {profile.name}
        </Link>
        <nav aria-label="Principal" className={styles.nav}>
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                transitionTypes={["page"]}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <a className={styles.cta} href="#contato">
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
}
