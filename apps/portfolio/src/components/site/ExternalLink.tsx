"use client";

import { dict } from "@/content/i18n";
import { useLocale } from "./locale";
import styles from "./ui.module.css";

// Link para fora do site: abre em outra aba, sem fechar o portfolio.
export function ExternalLink({ children, ...props }: React.ComponentProps<"a">) {
  const locale = useLocale();
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className={styles.srOnly}> {dict[locale].newTab}</span>
    </a>
  );
}
