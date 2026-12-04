import { ViewTransition } from "react";
import styles from "./ui.module.css";

export { styles as ui };

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden style={back ? { rotate: "180deg" } : undefined}>
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Change({ before, after }: { before: string; after: string }) {
  return (
    <p className={styles.change}>
      <span className={styles.from}>{before}</span>
      <svg viewBox="0 0 16 16" aria-label="virou" role="img">
        <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className={styles.to}>{after}</span>
    </p>
  );
}

// Envolve o conteúdo de cada página: entra e sai conforme o tipo de navegação.
// Fica no page.tsx (e não no layout) porque o layout persiste entre rotas.
export function PageTransition({ children }: { children: React.ReactNode }) {
  const map = {
    page: "page",
    "nav-forward": "nav-forward",
    "nav-back": "nav-back",
    default: "none",
  };
  return (
    <ViewTransition enter={map} exit={map} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

// Link para fora do site: abre em outra aba, sem fechar o portfolio.
export function ExternalLink({ children, ...props }: React.ComponentProps<"a">) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className={styles.srOnly}> (abre em outra aba)</span>
    </a>
  );
}
