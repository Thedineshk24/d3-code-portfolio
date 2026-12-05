export type ProjectCategory =
  | "Design Systems"
  | "AI & R&D"
  | "Personal Products";

export type ProjectFilterCategory = "All" | ProjectCategory;

export type ProjectAccessClassification =
  | "Public Live"
  | "Architecture Case Study"
  | "Proprietary Internal";

export interface SchematicNode {
  readonly id: string;
  readonly label: string;
  readonly layer: "Client & UI" | "Compute & AI" | "Edge & Infra";
  readonly detail: string;
}

export interface SchematicEdge {
  readonly from: string;
  readonly to: string;
  readonly signalLabel: string;
}

export interface ArchitectureSchematic {
  readonly summary: string;
  readonly nodes: readonly SchematicNode[];
  readonly edges: readonly SchematicEdge[];
}

export interface FeaturedProject {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly category: ProjectCategory;
  readonly access: ProjectAccessClassification;
  readonly organization: string;
  readonly period: string;
  readonly liveUrl?: string;
  readonly repoUrl?: string;
  readonly articleUrl?: string;
  readonly stack: readonly string[];
  readonly outcomes: readonly string[];
  readonly schematic: ArchitectureSchematic;
}

export interface HeroMetric {
  readonly value: string;
  readonly label: string;
}

export type HeroSkillNodeId =
  | "core"
  | "design-systems"
  | "nextjs"
  | "ai-native"
  | "leadership";

export interface HeroSchematicNodeSpec {
  readonly id: HeroSkillNodeId;
  readonly shortLabel: string;
  readonly title: string;
  readonly layer: string;
  readonly metric: string;
  readonly detail: string;
  readonly anchorHref: "#projects" | "#experience" | "#workflow";
  readonly anchorLabel: string;
  readonly nx: number;
  readonly ny: number;
}

export type ExperienceTrack =
  | "Engineering Leadership"
  | "Founder & Independent";

export interface RoleProgression {
  readonly id: string;
  readonly title: string;
  readonly start: string;
  readonly end: string;
  readonly durationLabel?: string;
  readonly highlights: readonly string[];
}

export interface ExperienceEntry {
  readonly id: string;
  readonly organization: string;
  readonly track: ExperienceTrack;
  readonly location: string;
  readonly totalSpan?: string;
  readonly summaryNote?: string;
  readonly url?: string;
  readonly roles: readonly RoleProgression[];
}

export interface WorkflowStage {
  readonly id: string;
  readonly step: string;
  readonly title: string;
  readonly summary: string;
  readonly practices: readonly string[];
}

export interface EducationEntry {
  readonly institution: string;
  readonly degree: string;
  readonly period?: string;
}

export interface LanguageEntry {
  readonly name: string;
  readonly proficiency: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly handle: string;
}

export interface PersonalInterestSection {
  readonly ideOriginTitle: string;
  readonly ideOriginBody: string;
  readonly currentBuildTitle: string;
  readonly currentBuildBadge: string;
  readonly currentBuildBody: string;
  readonly curiositiesTitle: string;
  readonly curiosities: readonly string[];
}

export interface PortfolioOwner {
  readonly name: string;
  readonly headline: string;
  readonly location: string;
  readonly email: string;
  readonly experienceYears: string;
  readonly teamSizeLabel: string;
  readonly summary: string;
  readonly about: PersonalInterestSection;
  readonly heroMetrics: readonly HeroMetric[];
  readonly socials: readonly SocialLink[];
  readonly topSkills: readonly string[];
  readonly languages: readonly LanguageEntry[];
  readonly certifications: readonly string[];
  readonly education: readonly EducationEntry[];
}

export interface InquiryInput {
  readonly name: string;
  readonly email: string;
  readonly company?: string;
  readonly message: string;
}

export interface InquiryFieldErrors {
  readonly name?: string;
  readonly email?: string;
  readonly company?: string;
  readonly message?: string;
}

export type InquiryValidationResult =
  | { readonly ok: true; readonly data: InquiryInput }
  | { readonly ok: false; readonly errors: InquiryFieldErrors };

export type InquiryDispatchMode = "sent" | "fallback";

export interface SpringState {
  readonly position: number;
  readonly velocity: number;
}

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface Bounds2D {
  readonly minX: number;
  readonly maxX: number;
  readonly minY: number;
  readonly maxY: number;
}
