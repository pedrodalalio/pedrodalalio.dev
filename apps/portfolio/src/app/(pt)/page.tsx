import { HomePage } from "@/views/HomePage";
import { pageMetadata } from "@/views/metadata";

export const metadata = pageMetadata.home("pt");

export default function Page() {
  return <HomePage locale="pt" />;
}
