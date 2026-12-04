import { ExperiencePage } from "@/views/ExperiencePage";
import { pageMetadata } from "@/views/metadata";

export const metadata = pageMetadata.experience("en");

export default function Page() {
  return <ExperiencePage locale="en" />;
}
