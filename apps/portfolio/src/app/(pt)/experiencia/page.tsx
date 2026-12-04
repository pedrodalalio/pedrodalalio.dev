import { ExperiencePage } from "@/views/ExperiencePage";
import { pageMetadata } from "@/views/metadata";

export const metadata = pageMetadata.experience("pt");

export default function Page() {
  return <ExperiencePage locale="pt" />;
}
