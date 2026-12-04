"use client";

import { createContext, use } from "react";
import type { Locale } from "@/content/i18n";

// Idioma da página atual para os componentes que rodam no navegador.
const LocaleContext = createContext<Locale>("pt");

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export function useLocale() {
  return use(LocaleContext);
}
