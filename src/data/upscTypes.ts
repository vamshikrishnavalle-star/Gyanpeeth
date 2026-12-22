export interface TopicSubtopic {
  name: string;
  articles?: string;
  description: string;
  keyPoints?: string[];
}

export interface TopicImage {
  url: string;
  caption: string;
  credit?: string;
}

export interface TopicDiagram {
  title: string;
  type: 'bar' | 'pie' | 'timeline' | 'hierarchy' | 'flow';
  description: string;
  unit?: string;
  data: Array<Record<string, string | number>>;
}

export interface FullTopic {
  title: string;
  overview: string;
  detailedNotes: string;
  mastery: number;
  upscRelevance: 'Very High' | 'High' | 'Medium' | 'Low';
  upscTrend: string;
  subtopics: TopicSubtopic[];
  keyFacts: string[];
  resources: string[];
  visuals: string;
  images: TopicImage[];
  diagrams: TopicDiagram[];
  pyqFocus: string[];
  sourceUrl: string;
}

export interface FullSubject {
  slug: string;
  name: string;
  paper: string;
  examStage: string;
  totalMarks: string;
  description: string;
  weightage: string;
  color: string;
  topics: FullTopic[];
}

export function slugifySubject(value: string): string {
  return value.toLowerCase().replace(/\s*&\s*/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
