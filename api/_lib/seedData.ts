import { FULL_UPSC_SYLLABUS, type FullSubject } from '../../src/data/upscFullSyllabus.js';

export type SeedSubject = FullSubject;

export const UPSC_SEED_SUBJECTS: SeedSubject[] = FULL_UPSC_SYLLABUS;

export const UPSC_SEED_PYQS = [
  {
    subject: 'Polity',
    topic: 'Fundamental Rights, DPSP & Duties',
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
    topic: 'Ancient India',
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
    topic: 'Biodiversity, Protected Areas & Environmental Acts',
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
