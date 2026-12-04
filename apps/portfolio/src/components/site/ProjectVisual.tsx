import styles from "./ProjectVisual.module.css";

// Visual de cada projeto pessoal. Cada projeto pode ganhar o seu.
export function ProjectVisual({ slug, large = false }: { slug: string; large?: boolean }) {
  return (
    <div className={`${styles.visual} ${large ? styles.large : ""}`}>
      <Inner slug={slug} />
    </div>
  );
}

function Inner({ slug }: { slug: string }) {
  switch (slug) {
    // case "meu-projeto":
    //   return <MeuVisual />;
    default:
      return null;
  }
}
