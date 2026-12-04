import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SiteShell } from "@/components/site/SiteShell";
import { htmlLang, ogLocale, type Locale } from "@/content/i18n";
import { getProfile } from "@/content/profile";
import "@/app/globals.css";

// Cada idioma tem o seu layout raiz (para o <html lang> sair certo);
// os dois usam este componente.
export function RootLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[locale]}>
      <body>
        <SiteShell locale={locale}>{children}</SiteShell>
        {/* visitas por página, sem cookies; só funciona quando publicado na Vercel */}
        <Analytics />
      </body>
    </html>
  );
}

export function siteMetadata(locale: Locale): Metadata {
  const profile = getProfile(locale);
  const title = `${profile.name}, ${profile.role.toLowerCase()}`;
  return {
    metadataBase: new URL(profile.site),
    title: { default: title, template: `%s | ${profile.name}` },
    description: profile.summary,
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      alternateLocale: ogLocale[locale === "pt" ? "en" : "pt"],
      siteName: profile.name,
      title,
      description: profile.summary,
    },
    twitter: { card: "summary_large_image" },
  };
}
