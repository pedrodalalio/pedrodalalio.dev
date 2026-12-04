import { RootLayout, siteMetadata } from "@/views/RootLayout";

export const metadata = siteMetadata("pt");

export default function Layout({ children }: LayoutProps<"/">) {
  return <RootLayout locale="pt">{children}</RootLayout>;
}
