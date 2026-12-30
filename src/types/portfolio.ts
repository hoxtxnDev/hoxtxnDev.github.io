export type ProjectCategory = "Security" | "Systems" | "Research";

export type MediaAspectRatio = "16/9" | "4/3";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  src?: string;
  label: string;
  aspectRatio: MediaAspectRatio;
}

export interface ProjectMedia {
  coverSrc?: string;
  coverLabel: string;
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

export interface HeroContent {
  handle: string;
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
  reel: {
    src?: string;
    label: string;
    duration: string;
    caption: string;
    chapters: { time: string; title: string }[];
  };
  contact: {
    email: string;
    githubUrl: string;
    availability: string;
  };
}
