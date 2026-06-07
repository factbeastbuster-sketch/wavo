export interface ProjectBrief {
  websiteType: string;
  industry: string;
  businessName: string;
  location: string;
  language: string;
  rtl: boolean;
  tone: string;
  colorMood: string;
  sections: string[];
  keyFeatures: string[];
  targetAudience: string;
  callToAction: string;
  framework: string;
  agentsNeeded: string[];
}

export interface DesignTokens {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
  surfaceColor: string;
  textColors: { heading: string; body: string; muted: string };
  headingFont: string;
  bodyFont: string;
  borderRadius: string;
  spacing: string;
  designStyle: string;
  shadowStyle: string;
  animationLevel: string;
  layoutPattern: string;
  heroStyle: string;
  buttonStyle: string;
}

export interface SiteContent {
  siteName: string;
  tagline: string;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  nav: { links: { label: string; href: string }[] };
  sections: Record<string, {
    label: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string; icon?: string }[];
    cta?: string;
  }>;
  footer: {
    tagline: string;
    links: { label: string; href: string }[];
  };
}

export interface SEOData {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  twitterCard: string;
  canonicalUrl: string;
  keywords: string[];
  jsonLd: Record<string, unknown>;
  altTexts: string[];
}

export interface GeneratedFiles {
  'index.html': string;
  'style.css': string;
  'app.js': string;
}

export interface QAResult {
  passed: boolean;
  score: number;
  issues: { type: 'error' | 'warning'; message: string; line?: number }[];
  fixes: { file: string; original: string; replacement: string }[];
  correctedFiles: GeneratedFiles;
}

export interface AgentEvent {
  type: 'orchestrator' | 'design' | 'content' | 'seo' | 'code' | 'qa' | 'text' | 'error' | 'complete';
  data: unknown;
}