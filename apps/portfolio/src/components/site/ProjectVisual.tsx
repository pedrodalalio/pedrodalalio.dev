import { FoodExplorerVisual } from "./visuals/FoodExplorer";
import { ManyAisVisual } from "./visuals/ManyAis";
import { MyFinancesVisual } from "./visuals/MyFinances";
import { NestForumVisual } from "./visuals/NestForum";
import { PrTrackerVisual } from "./visuals/PrTracker";
import styles from "./ProjectVisual.module.css";

const visuals: Record<string, () => React.ReactNode> = {
  "pr-tracker": PrTrackerVisual,
  myfinances: MyFinancesVisual,
  "many-ais": ManyAisVisual,
  "nest-forum": NestForumVisual,
  "food-explorer": FoodExplorerVisual,
};

// Visual de cada projeto pessoal: uma mini ilustração que roda em loop e
// responde ao mouse e ao clique.
export function ProjectVisual({ slug, large = false }: { slug: string; large?: boolean }) {
  const Visual = visuals[slug];
  return (
    <div className={`${styles.visual} ${large ? styles.large : ""}`} aria-hidden>
      {Visual && <Visual />}
    </div>
  );
}
