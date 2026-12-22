import { SYLLABUS_DATA } from '../../src/lib/syllabus.js';

export interface SeedSubject {
  slug: string;
  name: string;
  paper: string;
  description: string;
  weightage: string;
  topics: {
    title: string;
    overview: string;
    mastery: number;
    upscRelevance: string;
    upscTrend: string;
    subtopics: { name: string; articles?: string; description: string }[];
    keyFacts: string[];
    resources: string[];
    visuals?: string;
    sourceUrl?: string;
  }[];
}

const PAPER_MAP: Record<string, { paper: string; description: string; weightage: string }> = {
  history: { paper: 'GS-I', description: 'Ancient, Medieval, Modern Freedom Struggle, World History & Art & Culture.', weightage: '15–18% Prelims' },
  geography: { paper: 'GS-I', description: 'Geomorphology, Climatology, Oceanography, Indian Drainage, Soils & Resources.', weightage: '12–15% Prelims' },
  polity: { paper: 'GS-II', description: 'Constitution, Fundamental Rights, Parliament, Judiciary, Federalism & Governance.', weightage: '15–20% Prelims' },
  economy: { paper: 'GS-III', description: 'Macroeconomics, Monetary & Fiscal Policy, Banking, Agriculture & External Sector.', weightage: '15–18% Prelims' },
  environment: { paper: 'GS-III', description: 'Biodiversity, Protected Areas, Ramsar Wetlands, Climate Change & Environmental Acts.', weightage: '12–16% Prelims' },
  'science-tech': { paper: 'GS-III', description: 'Space (ISRO), Defence, Biotechnology, AI, Quantum Tech & Public Health.', weightage: '10–12% Prelims' },
};

export const UPSC_SEED_SUBJECTS: SeedSubject[] = SYLLABUS_DATA.map((sub) => {
  const slug = sub.subject.toLowerCase().replace(' & ', '-');
  const meta = PAPER_MAP[slug] || { paper: 'GS', description: `${sub.subject} UPSC Civil Services Syllabus`, weightage: 'Core' };
  return {
    slug,
    name: sub.subject,
    paper: meta.paper,
    description: meta.description,
    weightage: meta.weightage,
    topics: sub.topics.map((t) => ({
      title: t.name,
      overview: t.details?.overview || `${t.name} — ${sub.subject} UPSC syllabus module.`,
      mastery: t.mastery ?? 50,
      upscRelevance: t.upscRelevance || 'High',
      upscTrend: t.upscTrend || '',
      subtopics: t.details?.subTopics || [],
      keyFacts: t.details?.keyConcepts || [],
      resources: t.details?.resources || [],
      visuals: t.details?.visuals,
      sourceUrl: 'https://upsc.gov.in/',
    })),
  };
});

export const UPSC_SEED_PYQS = [
  {
    subject: 'Polity',
    topic: 'Fundamental Rights',
    paper: 'GS-II',
    examYear: 2023,
    isPyq: true,
    questionText: 'In India, which one of the following Constitutional Amendments was widely believed to be enacted to overcome the judicial interpretations of the Fundamental Rights?',
    options: ['1st Amendment', '42nd Amendment', '44th Amendment', '86th Amendment'],
    correctIndex: 0,
    explanation: 'The 1st Constitutional Amendment Act (1951) was enacted to overcome judicial decisions such as Champakam Dorairajan and Romesh Thappar, introducing the Ninth Schedule and reasonable restrictions under Article 19(2).',
    difficulty: 'Medium',
  },
  {
    subject: 'Geography',
    topic: 'Indian Drainage & River Systems',
    paper: 'GS-I',
    examYear: 2023,
    isPyq: true,
    questionText: 'Which one of the following is the best example of repeated falls in sea level, giving rise to present-day extensive marshland?',
    options: ['Bhitarkanika Mangroves', 'Marakkanam Salt Pans', 'Naupada Swamp', 'Rann of Kutch'],
    correctIndex: 3,
    explanation: 'The Rann of Kutch was once a shallow part of the Arabian Sea that underwent repeated marine regressions and tectonic uplift, leaving behind extensive salt marshes.',
    difficulty: 'Hard',
  },
  {
    subject: 'Economy',
    topic: 'Monetary Policy & Banking System',
    paper: 'GS-III',
    examYear: 2022,
    isPyq: true,
    questionText: 'In India, which one of the following is responsible for maintaining price stability by controlling inflation?',
    options: ['Department of Consumer Affairs', 'Expenditure Management Commission', 'Financial Stability and Development Council', 'Reserve Bank of India'],
    correctIndex: 3,
    explanation: 'Under the amended RBI Act, 1934 (2016), the primary objective of the Monetary Policy Framework operated by the Reserve Bank of India (and MPC) is to maintain price stability while keeping growth in mind.',
    difficulty: 'Easy',
  },
  {
    subject: 'History',
    topic: 'Indus Valley & Vedic Civilization',
    paper: 'GS-I',
    examYear: 2021,
    isPyq: true,
    questionText: 'Which one of the following ancient towns is well-known for its elaborate system of water harvesting and management by building a series of dams and channelizing water into connected reservoirs?',
    options: ['Dholavira', 'Kalibangan', 'Rakhigarhi', 'Ropar'],
    correctIndex: 0,
    explanation: 'Dholavira (Gujarat) is renowned for its sophisticated stone-built water reservoirs, dams, and storm-water drainage channels.',
    difficulty: 'Easy',
  },
  {
    subject: 'Environment',
    topic: 'Biodiversity, Ramsar Sites & Protected Areas',
    paper: 'GS-III',
    examYear: 2023,
    isPyq: true,
    questionText: 'Consider the following fauna: Lion-tailed Macaque, Malabar Civet, Sambar Deer. How many of the above are generally nocturnal or most active after sunset?',
    options: ['Only one', 'Only two', 'All three', 'None'],
    correctIndex: 1,
    explanation: 'Malabar Civet and Sambar Deer are predominantly nocturnal/crepuscular, whereas the Lion-tailed Macaque is diurnal.',
    difficulty: 'Hard',
  },
];
