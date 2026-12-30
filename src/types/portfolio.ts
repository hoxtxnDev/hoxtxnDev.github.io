export type ProjectCategory = "Security" | "Systems" | "Research";

export type MediaAspectRatio = "16/9" | "4/3";

export type MediaPreviewId =
  | "hxscan-cover"
  | "hxscan-mediator"
  | "hxscan-stealth"
  | "hxscan-tls"
  | "hoxlock-cover"
  | "hoxlock-cli"
  | "hoxlock-bench"
  | "mtdhx-cover"
  | "mtdhx-phases"
  | "mtdhx-case";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  src?: string;
  label: string;
  aspectRatio: MediaAspectRatio;
  previewId?: MediaPreviewId;
}

export interface ProjectMedia {
  coverSrc?: string;
  coverLabel: string;
  coverPreviewId?: MediaPreviewId;
  gallery: ProjectGalleryItem[];
}

export interface ProjectCase {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  context: string;
  summary: string;
  problem: string;
  architecture: string;
  tradeOff: string;
  metrics: ProjectMetric[];
  stack: string[];
  repoUrl: string;
  featured: boolean;
  media: ProjectMedia;
}

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface LabEntry {
  id: string;
  index: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  detail: string;
  readingTime: string;
  repoUrl?: string;
  repoLabel?: string;
}

export type LabVlogCategory = "Hack The Box" | "Red / SOC" | "Web / API" | "Systems";

export type LabVlogStatus = "Resuelto" | "En análisis" | "Nota técnica";

export interface LabWalkthroughStep {
  phase: string;
  title: string;
  notes: string;
  snippetLabel?: string;
  snippet?: string;
}

export interface LabVlogEntry {
  slug: string;
  date: string;
  category: LabVlogCategory;
  platform: string;
  target: string;
  difficulty: string;
  status: LabVlogStatus;
  readingTime: string;
  title: string;
  summary: string;
  objective: string;
  tags: string[];
  coverSrc?: string;
  coverLabel: string;
  previewId?: MediaPreviewId;
  steps: LabWalkthroughStep[];
  deadEnds: string[];
  takeaways: string[];
}

export interface ProofHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  scope: string;
  highlights: string[];
}

export type CertificationStatus = "Vigente" | "Completado" | "En curso" | "En preparación";

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  status: CertificationStatus;
  detail: string;
}

export interface AchievementItem {
  id: string;
  rank: string;
  event: string;
  detail: string;
}

export interface EducationSummary {
  degree: string;
  institution: string;
  period: string;
  location: string;
  focus: string;
  languages: string;
}

export interface HeroContent {
  fullName: string;
  handle: string;
  roleTag: string;
  status: string;
  location: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  proof: ProofHighlight[];
  reel: {
    src?: string;
    label: string;
    duration: string;
    caption: string;
    chapters: {
      time: string;
      title: string;
      previewId: MediaPreviewId;
      slideLabel: string;
    }[];
  };
  contact: {
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    htbLabel: string;
    availability: string;
  };
}
