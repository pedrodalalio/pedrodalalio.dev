import { HomePage } from "@/views/HomePage";
import { pageMetadata } from "@/views/metadata";

export const metadata = pageMetadata.home("en");

export default function Page() {
  return <HomePage locale="en" />;
}
