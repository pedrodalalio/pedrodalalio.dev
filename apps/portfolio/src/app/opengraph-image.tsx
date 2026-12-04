import { getProfile } from "@/content/profile";
import { ogSize, renderOgImage } from "@/views/og-image";

const profile = getProfile("pt");
export const alt = `${profile.name}, ${profile.role.toLowerCase()}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage("pt");
}
