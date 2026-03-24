import { SYLLABUS_DATA } from './syllabus';

export interface SubTopic {
  name: string;
  articles: string;
  description: string;
}

export interface TopicDetails {
  overview: string;
  keyConcepts: string[];
  subTopics?: SubTopic[];
  resources: string[];
  visuals: string;
}

export interface Topic {
  name: string;
  mastery: number;
  upscRelevance?: string;
  upscTrend?: string;
  details?: TopicDetails;
}

export interface Subject {
  subject: string;
  topics: Topic[];
}

export interface Course {
  id: string;
  name: string; // e.g., "UPSC", "MPSC", "BPSC", "Geography Optional"
  language: 'English' | 'Hindi' | 'Bilingual' | 'Tamil' | 'Telugu' | 'Bengali';
  subjects: Subject[];
}

export const COURSES: Course[] = [
  {
    id: 'upsc-2026-eng',
    name: 'UPSC 2026 (English)',
    language: 'English',
    subjects: SYLLABUS_DATA
  },
  {
    id: 'upsc-2026-hin',
    name: 'UPSC 2026 (Hindi)',
    language: 'Hindi',
    subjects: SYLLABUS_DATA
  },
  {
    id: 'upsc-2026-tam',
    name: 'UPSC 2026 (Tamil)',
    language: 'Tamil',
    subjects: SYLLABUS_DATA
  },
  {
    id: 'upsc-2026-tel',
    name: 'UPSC 2026 (Telugu)',
    language: 'Telugu',
    subjects: SYLLABUS_DATA
  },
  {
    id: 'upsc-2026-ben',
    name: 'UPSC 2026 (Bengali)',
    language: 'Bengali',
    subjects: SYLLABUS_DATA
  },
  {
    id: 'upsc-2026-bil',
    name: 'UPSC 2026 (Bilingual)',
    language: 'Bilingual',
    subjects: SYLLABUS_DATA
  }
];
