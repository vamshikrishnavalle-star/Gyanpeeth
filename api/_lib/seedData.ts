export interface SeedSubject {
  slug: string;
  name: string;
  paper: string;
  description: string;
  weightage: string;
  topics: {
    title: string;
    overview: string;
    upscRelevance: string;
    subtopics: { name: string; articles?: string; description: string }[];
    keyFacts: string[];
    sourceUrl?: string;
  }[];
}

export const UPSC_SEED_SUBJECTS: SeedSubject[] = [
  {
    slug: 'polity',
    name: 'Indian Polity & Governance',
    paper: 'GS-II',
    description: 'Constitutional framework, Fundamental Rights, Parliament, Judiciary, Federalism, and Governance.',
    weightage: '15–20% Prelims',
    topics: [
      {
        title: 'Constitutional Framework & Basic Structure',
        overview: 'Historical underpinnings, Preamble, Salient Features, and the Basic Structure Doctrine (Kesavananda Bharati, 1973).',
        upscRelevance: 'High',
        subtopics: [
          { name: 'Preamble & Objectives', articles: 'Preamble', description: 'Sovereign, Socialist, Secular, Democratic, Republic & Justice/Liberty/Equality.' },
          { name: 'Amendment Procedure', articles: 'Article 368', description: 'Simple majority, special majority, and state ratification.' },
        ],
        keyFacts: ['42nd Amendment added Socialist, Secular, Integrity.', 'Kesavananda Bharati (1973) established Basic Structure.'],
        sourceUrl: 'https://upsc.gov.in/examinations/Civil%20Services%20%28Preliminary%29%20Examination',
      },
      {
        title: 'Fundamental Rights, DPSP & Fundamental Duties',
        overview: 'Part III (Art 12–35), Part IV (Art 36–51), and Part IVA (Art 51A) balancing individual liberty and socio-economic justice.',
        upscRelevance: 'High',
        subtopics: [
          { name: 'Right to Equality & Freedom', articles: 'Art 14–22', description: 'Rule of law, due process, freedom of speech, and Art 21.' },
          { name: 'Directive Principles (DPSP)', articles: 'Art 36–51', description: 'Socialistic, Gandhian, and Liberal-Intellectual principles.' },
        ],
        keyFacts: ['Art 32 is the Heart and Soul of the Constitution (Dr. Ambedkar).', '86th Amendment added Art 21A (Right to Education).'],
        sourceUrl: 'https://legislative.gov.in/constitution-of-india/',
      },
    ],
  },
  {
    slug: 'history',
    name: 'History & Culture',
    paper: 'GS-I',
    description: 'Indian Heritage & Culture, Ancient, Medieval, Modern Freedom Struggle, and Post-Independence consolidation.',
    weightage: '15–18% Prelims',
    topics: [
      {
        title: 'Indus Valley & Vedic Civilization',
        overview: 'Urban planning of Harappa/Mohenjo-daro, trade networks, and transition from Early to Later Vedic society.',
        upscRelevance: 'High',
        subtopics: [
          { name: 'Harappan Urbanism', articles: '3300–1300 BCE', description: 'Grid streets, Great Bath, dockyard at Lothal, water management at Dholavira.' },
          { name: 'Vedic Literature', articles: '1500–500 BCE', description: 'Rigveda, Samaveda, Yajurveda, Atharvaveda, Brahmanas, Upanishads.' },
        ],
        keyFacts: ['Dholavira is a UNESCO World Heritage Site.', 'Satyameva Jayate comes from Mundaka Upanishad.'],
        sourceUrl: 'https://upsc.gov.in/',
      },
      {
        title: 'Indian National Movement (1885–1947)',
        overview: 'Moderate & Extremist phases, Gandhian mass movements (Non-Cooperation, Civil Disobedience, Quit India), and Constitutional Acts.',
        upscRelevance: 'High',
        subtopics: [
          { name: 'Gandhian Era', articles: '1917–1947', description: 'Champaran, Kheda, Dandi March, Poona Pact, Quit India Movement.' },
          { name: 'Constitutional Reforms', articles: '1909–1947', description: 'Morley-Minto, Montagu-Chelmsford, GOI Act 1935, Indian Independence Act.' },
        ],
        keyFacts: ['GOI Act 1935 introduced Provincial Autonomy.', 'Lahore Session (1929) declared Purna Swaraj.'],
        sourceUrl: 'https://upsc.gov.in/',
      },
    ],
  },
  {
    slug: 'geography',
    name: 'Indian & World Geography',
    paper: 'GS-I',
    description: 'Geomorphology, Climatology, Oceanography, Indian Drainage Systems, Soils, and Resource Distribution.',
    weightage: '12–15% Prelims',
    topics: [
      {
        title: 'Indian Drainage & River Systems',
        overview: 'Himalayan perennial rivers (Indus, Ganga, Brahmaputra) vs Peninsular rivers (Godavari, Krishna, Cauvery, Narmada, Tapi).',
        upscRelevance: 'High',
        subtopics: [
          { name: 'Himalayan Rivers', articles: 'Indus-Ganga-Brahmaputra', description: 'Antecedent rivers forming deep gorges and fertile alluvial plains.' },
          { name: 'Peninsular Rivers', articles: 'East & West Flowing', description: 'Narmada & Tapi flow west through rift valleys; Godavari is Dakshin Ganga.' },
        ],
        keyFacts: ['Indus Water Treaty (1960) allocates eastern/western rivers.', 'Majuli on Brahmaputra is the largest river island.'],
        sourceUrl: 'https://upsc.gov.in/',
      },
      {
        title: 'Indian Monsoon & Climate',
        overview: 'ITCZ shift, Tibetan Plateau heating, Somali Jet, El Niño / IOD impacts on Southwest and Northeast monsoons.',
        upscRelevance: 'High',
        subtopics: [
          { name: 'Southwest Monsoon', articles: 'June–Sept', description: 'Arabian Sea and Bay of Bengal branches.' },
          { name: 'Western Disturbances', articles: 'Winter', description: 'Extratropical storms bringing winter rain to NW India (Rabi crops).' },
        ],
        keyFacts: ['Positive Indian Ocean Dipole (IOD) strengthens Indian monsoon.', 'Retreating monsoon causes heavy rainfall in Tamil Nadu.'],
        sourceUrl: 'https://upsc.gov.in/',
      },
    ],
  },
  {
    slug: 'economy',
    name: 'Indian Economy',
    paper: 'GS-III',
    description: 'Macroeconomics, Monetary Policy (RBI/MPC), Fiscal Policy & Budgeting, Banking, Agriculture, and External Sector.',
    weightage: '15–18% Prelims',
    topics: [
      {
        title: 'Monetary Policy & Banking System',
        overview: 'RBI tools (Repo, Reverse Repo, SDF, CRR, SLR, OMO), Inflation Targeting (4% ± 2%), and NPA resolution.',
        upscRelevance: 'High',
        subtopics: [
          { name: 'MPC Framework', articles: '6 Members', description: '3 RBI + 3 Govt nominees; RBI Governor holds casting vote.' },
          { name: 'Basel III & PCA', articles: 'Banking', description: 'Capital Adequacy Ratio (CAR) and Prompt Corrective Action.' },
        ],
        keyFacts: ['Flexible Inflation Targeting uses CPI Combined.', 'Standing Deposit Facility (SDF) requires no collateral.'],
        sourceUrl: 'https://rbi.org.in/',
      },
    ],
  },
  {
    slug: 'environment',
    name: 'Environment & Ecology',
    paper: 'GS-III',
    description: 'Biodiversity, Protected Areas, Ramsar Wetlands, Climate Change Conventions, EIA, and Environmental Acts.',
    weightage: '12–16% Prelims',
    topics: [
      {
        title: 'Biodiversity, Ramsar Sites & Protected Areas',
        overview: 'Wildlife Protection Act 1972, Biosphere Reserves (MAB), National Parks, Tiger Reserves, and Ramsar Wetlands.',
        upscRelevance: 'High',
        subtopics: [
          { name: 'Protected Area Network', articles: 'WPA 1972', description: 'National Parks, Wildlife Sanctuaries, Conservation & Community Reserves.' },
          { name: 'Ramsar Convention', articles: 'Wetlands', description: 'Wise use of wetlands; Montreux Record for threatened sites.' },
        ],
        keyFacts: ['Nilgiri was India’s first Biosphere Reserve (1986).', 'Project Tiger was launched in 1973.'],
        sourceUrl: 'https://moef.gov.in/',
      },
    ],
  },
  {
    slug: 'science',
    name: 'Science & Technology',
    paper: 'GS-III',
    description: 'Space (ISRO), Defence, Biotechnology, AI & Quantum Computing, and Public Health.',
    weightage: '10–12% Prelims',
    topics: [
      {
        title: 'Space Technology & ISRO Missions',
        overview: 'PSLV, GSLV Mk-III (LVM3), Gaganyaan, Chandrayaan-3, Aditya-L1, and NavIC.',
        upscRelevance: 'High',
        subtopics: [
          { name: 'Launch Vehicles', articles: 'PSLV / LVM3 / SSLV', description: 'Polar vs Geosynchronous Transfer Orbits (GTO).' },
          { name: 'Deep Space', articles: 'L1 & Lunar South Pole', description: 'Aditya-L1 at Sun-Earth Lagrange Point 1; Chandrayaan-3 soft landing.' },
        ],
        keyFacts: ['India was the first to land near the Lunar South Pole.', 'PSLV is a 4-stage rocket alternating solid and liquid stages.'],
        sourceUrl: 'https://www.isro.gov.in/',
      },
    ],
  },
];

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
