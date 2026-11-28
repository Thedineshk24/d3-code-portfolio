import { Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProjectAccessClassification } from "@/types/portfolio";

interface ProjectAccessBadgeProps {
  readonly access: ProjectAccessClassification;
}

function getAccessBadgeVariant(
  access: ProjectAccessClassification,
): "live" | "accent" | "neutral" {
  switch (access) {
    case "Public Live":
      return "live";
    case "Architecture Case Study":
      return "accent";
    case "Proprietary Internal":
      return "neutral";
  }
}

export function ProjectAccessBadge({ access }: ProjectAccessBadgeProps) {
  return (
    <Badge variant={getAccessBadgeVariant(access)}>
      {access === "Proprietary Internal" && (
        <Lock className="size-3" aria-hidden="true" />
      )}
      {access}
    </Badge>
  );
}
