import { ProjectsPage } from "@/views/ProjectsPage";
import { pageMetadata } from "@/views/metadata";

export const metadata = pageMetadata.projects("pt");

export default function Page() {
  return <ProjectsPage locale="pt" />;
}
