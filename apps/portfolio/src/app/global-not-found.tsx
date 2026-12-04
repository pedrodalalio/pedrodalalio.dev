import type { Metadata } from "next";
import { RootLayout, siteMetadata } from "@/views/RootLayout";
import { NotFoundPage } from "@/views/NotFoundPage";

// Endereços que não existem em nenhum dos dois idiomas. Como há um layout raiz
// por idioma, a página de erro precisa montar a casca por conta própria.
export const metadata: Metadata = {
  ...siteMetadata("pt"),
  title: "Página não encontrada | Pedro Dalalio",
};

export default function GlobalNotFound() {
  return (
    <RootLayout locale="pt">
      <NotFoundPage locale="pt" />
    </RootLayout>
  );
}
