"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dict, htmlLang, paths, translatePath } from "@/content/i18n";
import { profile } from "@/content/profile";
import { useLocale } from "./locale";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = dict[locale].nav;
  const p = paths(locale);
  const other = locale === "pt" ? "en" : "pt";
  const links = [
    { href: p.projects, label: t.projects },
    { href: p.experience, label: t.experience },
  ];

  return (
    <header className={styles.header} style={{ viewTransitionName: "site-header" }}>
      <div className={styles.inner}>
        <Link href={p.home} className={styles.brand} transitionTypes={["page"]}>
          <span className={styles.mark} aria-hidden>
            PD
          </span>
          {profile.name}
        </Link>
        <nav aria-label={t.label} className={styles.nav}>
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
          {/* troca de idioma: cada idioma tem seu layout, então é um link comum */}
          <a
            className={styles.lang}
            href={translatePath(pathname, other)}
            hrefLang={htmlLang[other]}
            lang={htmlLang[other]}
            aria-label={`${t.switchTo}, ${t.switchLabel}`}
          >
            {t.switchTo}
          </a>
          <a className={styles.cta} href="#contato">
            {t.contact}
          </a>
        </nav>
      </div>
    </header>
  );
}
