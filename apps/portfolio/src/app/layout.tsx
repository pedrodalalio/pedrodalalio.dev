import type { Metadata } from "next";
import { profile } from "@/content/profile";
import "./globals.css";

const title = `${profile.name}, ${profile.role.toLowerCase()}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description: profile.summary,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: profile.name,
    title,
    description: profile.summary,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
