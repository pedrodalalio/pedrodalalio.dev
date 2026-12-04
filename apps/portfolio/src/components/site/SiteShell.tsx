import { Instrument_Sans } from "next/font/google";
import type { Locale } from "@/content/i18n";
import { LocaleProvider } from "./locale";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import styles from "./SiteShell.module.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
});

// Casca de todas as páginas: fonte, cores, topo e rodapé.
// Usada pelos layouts (um por idioma) e pela página "não encontrada".
export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <LocaleProvider locale={locale}>
      <div className={`${styles.site} ${instrument.variable}`}>
        <SiteHeader />
        <main className={styles.main}>{children}</main>
        <SiteFooter locale={locale} />
      </div>
    </LocaleProvider>
  );
}
