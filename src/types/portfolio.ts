export type Language = "ar" | "en";

export type DomainId = "all" | "backend" | "ai" | "mobile" | "fullstack" | "devops";

export interface BilingualText {
  ar: string;
  en: string;
}

export interface GalleryItem {
  src: string;
  caption: BilingualText;
  tag: BilingualText;
  type: "system" | "team" | "architecture";
}

export interface ProcessPhase {
  phase: string;
  duration: BilingualText;
  title: BilingualText;
  description: BilingualText;
  deliverables: BilingualText[];
}

export interface ChallengeItem {
  title: BilingualText;
  problem: BilingualText;
  solution: BilingualText;
  impact: BilingualText;
}

export interface ArchNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  accent: "green" | "cyan" | "purple" | "amber";
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
}

export interface StackGroup {
  category: BilingualText;
  items: string[];
}

export interface TeamCredit {
  role: BilingualText;
  count: number;
  focus: BilingualText;
}

export interface ProjectMetric {
  label: BilingualText;
  value: string;
  accent: "green" | "cyan" | "purple" | "amber";
}

export interface Project {
  id: string;
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  domain: Exclude<DomainId, "all">;
  year: string;
  duration: BilingualText;
  role: BilingualText;
  teamSize: string;
  primaryLanguages: string[];
  accent: "green" | "cyan" | "purple" | "amber";
  coverImage: string;
  heroMetric: {
    value: string;
    label: BilingualText;
  };
  metrics: ProjectMetric[];
  summary: BilingualText;
  context: BilingualText;
  architectureOverview: BilingualText;
  archNodes: ArchNode[];
  archEdges: ArchEdge[];
  gallery: GalleryItem[];
  process: ProcessPhase[];
  technicalDetails: BilingualText[];
  challenges: ChallengeItem[];
  codeSnippet: {
    filename: string;
    language: string;
    caption: BilingualText;
    code: string;
  };
  stack: StackGroup[];
  teamCredits: TeamCredit[];
  status: BilingualText;
}

export interface SkillItem {
  name: string;
  level: number;
  years: number;
  filterToken?: string;
}

export interface SkillGroup {
  id: Exclude<DomainId, "all">;
  title: BilingualText;
  code: string;
  accent: "green" | "cyan" | "purple" | "amber";
  description: BilingualText;
  skills: SkillItem[];
}

export interface TimelineEntry {
  year: string;
  role: BilingualText;
  focus: BilingualText;
  accent: "green" | "cyan" | "purple" | "amber";
  highlights: BilingualText[];
  languages: string[];
}
