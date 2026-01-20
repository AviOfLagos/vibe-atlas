/**
 * Project Data Interface
 * 
 * Represents the state shape for wizard form data
 */
export interface ProjectData {
  name: string;
  description: string;
  techStack: string;
  timeline: string;
  isExisting: boolean;
  whatBuilt?: string;
  currentTask?: string;
  mainConstraint: string;
}

/**
 * Research Source Interface
 */
export interface ResearchSource {
  category: string;
  items: ResearchItem[];
}

export interface ResearchItem {
  title: string;
  url: string;
  description: string;
}

/**
 * Generated Documents Interface
 */
export interface GeneratedDocuments {
  prd: string;
  trd: string;
  codingStandards: string;
  adr: string;
  sessionPrompt: string;
}

/**
 * Tool Data Interface
 */
export interface ToolData {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  category: 'Development' | 'Monitoring' | 'Data' | 'Utilities' | 'Debugging';
  status: 'active' | 'coming_soon';
  icon: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  content: {
    problem: string;
    features: string[];
    comparison: string;
    faq: Array<{ q: string; a: string }>;
  };
  implementation?: {
    difficulty: 'Easy' | 'Medium' | 'Hard';
    techDetails: string[];
    uiMockup: string;
  };
}
