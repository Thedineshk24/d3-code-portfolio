import { IdeWorkbench } from "@/components/ide-workbench";
import {
  experienceEntries,
  featuredProjects,
  heroSchematicEdges,
  heroSchematicNodes,
  portfolioOwner,
  workflowStages,
} from "@/data";

export default function HomePage() {
  return (
    <IdeWorkbench
      owner={portfolioOwner}
      schematicNodes={heroSchematicNodes}
      schematicEdges={heroSchematicEdges}
      projects={featuredProjects}
      experience={experienceEntries}
      workflow={workflowStages}
    />
  );
}
