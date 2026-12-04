import { Instrument_Sans } from "next/font/google";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import styles from "./SiteShell.module.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
});

// Casca de todas as páginas: fonte, cores, topo e rodapé.
// Usada pelo layout do site e pela página "não encontrada".
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${styles.site} ${instrument.variable}`}>
      <SiteHeader />
      <main className={styles.main}>{children}</main>
      <SiteFooter />
    </div>
  );
}
