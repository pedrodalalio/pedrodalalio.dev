import { RootLayout, siteMetadata } from "@/views/RootLayout";

export const metadata = siteMetadata("en");

export default function Layout({ children }: LayoutProps<"/en">) {
  return <RootLayout locale="en">{children}</RootLayout>;
}
