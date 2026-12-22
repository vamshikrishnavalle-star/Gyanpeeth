import type { SubjectPageProps } from '../components/common/SubjectPage';

export const EXTENDED_CONTENT_MODULES: Record<string, SubjectPageProps> = {
  secularism: {
    title: 'Secularism, Diversity & Social Cohesion',
    subtitle: 'Understanding India’s unique "principled distance" model of secularism alongside linguistic, ethnic, and regional pluralism.',
    paper: 'GS-I Society',
    accent: '#D9534F',
    syllabusPath: '/syllabus/indian-society',
    subTopics: {
      indianVsWestern: {
        title: 'Indian vs Western Secularism',
        badge: 'Art 25–28',
        details: 'Western secularism enforces a strict wall of separation between Church and State. Indian secularism follows principled distance (Sarva Dharma Sambhava) — equal respect for all faiths while allowing State reform of discriminatory practices.',
        keyPoints: [
          'Art 15/16 prohibit religious discrimination in public life.',
          'Art 25 guarantees freedom of conscience & religion subject to public order, morality & health.',
          'State can intervene to abolish untouchability (Art 17) and promote temple entry.',
        ],
        landmarkCasesOrExamples: [
          'S.R. Bommai (1994): Secularism is part of the Basic Structure of the Constitution.',
        ],
      },
      womenUrban: {
        title: 'Women, Urbanization & Globalization',
        badge: 'SDG-5 & SDG-11',
        details: 'Contemporary shifts include feminization of agriculture, the gig economy, Smart Cities, rural-urban migration, and glocalization preserving vernacular identities.',
        keyPoints: [
          '106th Constitutional Amendment reserves 33% seats for women in Lok Sabha & Assemblies.',
          'NFHS-5 shows Total Fertility Rate (TFR) stabilized at ~2.0 (below replacement 2.1).',
        ],
      },
    },
    flashcards: [
      { front: 'What is Rajeev Bhargava’s term for India’s model of secularism?', back: 'Principled Distance — equal respect for all religions with scope for social reform.' },
      { front: 'Which landmark case declared Secularism a part of the Basic Structure?', back: 'S.R. Bommai v. Union of India (1994).' },
    ],
    quiz: [
      {
        question: 'Which statement best distinguishes Indian secularism from the Western model?',
        options: [
          'Indian secularism bans all religious symbols in public',
          'Indian secularism follows principled distance and allows social reform',
          'Indian secularism establishes a state religion',
          'Indian secularism denies minority educational rights',
        ],
        correctIndex: 1,
        explanation: 'India respects all religions equally while empowering the State to reform practices violating human dignity or equality.',
      },
    ],
  },
  governanceMod: {
    title: 'e-Governance, Transparency & Sevottam',
    subtitle: 'Citizen-centric public administration driven by RTI 2005, Citizen Charters, Social Audits, Mission Karmayogi, and Digital Public Infrastructure.',
    paper: 'GS-II Governance',
    accent: '#0D6EFD',
    syllabusPath: '/syllabus/governance',
    subTopics: {
      rti: {
        title: 'RTI Act 2005 & Social Audits',
        badge: 'Accountability',
        details: 'Shifts bureaucracy from secrecy (Official Secrets Act) toward proactive transparency (Section 4 disclosures). Meghalaya enacted India’s first dedicated Social Audit law.',
        keyPoints: ['30-day response window (48 hrs for life & liberty).', 'CIC and SIC act as appellate authorities.'],
      },
      sevottam: {
        title: 'Sevottam & Mission Karmayogi',
        badge: 'Service Delivery',
        details: 'Sevottam combines Citizen Charters, Public Grievance Redress (CPGRAMS), and Service Delivery Capability. Mission Karmayogi shifts civil services from rule-based to role-based competency.',
        keyPoints: ['JAM Trinity (Jan Dhan–Aadhaar–Mobile) enabled Direct Benefit Transfer (DBT).'],
      },
    },
    flashcards: [
      { front: 'What are the 3 pillars of the Sevottam model?', back: 'Citizen Charter, Public Grievance Redress, and Service Delivery Capability.' },
    ],
    quiz: [
      {
        question: 'Under the RTI Act 2005, what is the deadline to furnish information concerning life or liberty?',
        options: ['24 hours', '48 hours', '7 days', '30 days'],
        correctIndex: 1,
        explanation: 'Standard RTI replies take 30 days, while matters affecting life or liberty must be answered within 48 hours.',
      },
    ],
  },
  irMod: {
    title: 'India’s Foreign Policy & Global Groupings',
    subtitle: 'Multi-alignment & Strategic Autonomy spanning Neighborhood First, Indo-Pacific/QUAD, BRICS+, G20, SCO, ASEAN, and IMEC.',
    paper: 'GS-II IR',
    accent: '#2B6CB0',
    syllabusPath: '/syllabus/international-relations',
    subTopics: {
      neighborhood: {
        title: 'Neighborhood First & SAGAR',
        badge: 'South Asia & IOR',
        details: 'Prioritizes connectivity, energy grids, disaster relief, and maritime security across Bangladesh, Nepal, Bhutan, Sri Lanka, Maldives, and Indian Ocean littorals.',
        keyPoints: ['Gujral Doctrine: Non-reciprocal generosity toward smaller neighbors.', 'SAGAR: Security and Growth for All in the Region.'],
      },
      groupings: {
        title: 'QUAD, BRICS+, G20 & IMEC',
        badge: 'Plurilaterals',
        details: 'India balances Western partnerships (QUAD, I2U2, IMEC) with Global South platforms (BRICS+, SCO, Voice of Global South, G20 New Delhi Declaration).',
        keyPoints: ['African Union joined G20 permanently during India’s 2023 Presidency.'],
      },
    },
    flashcards: [
      { front: 'Which major regional bloc became a permanent member of G20 in New Delhi (2023)?', back: 'The African Union (AU).' },
    ],
    quiz: [
      {
        question: 'India is a member of which of the following combinations?',
        options: ['QUAD, NATO, SCO', 'QUAD, BRICS, SCO', 'APEC, BRICS, G20', 'NATO, G7, BIMSTEC'],
        correctIndex: 1,
        explanation: 'India is a member of QUAD, BRICS, SCO, G20, and BIMSTEC — NOT NATO, APEC, or G7.',
      },
    ],
  },
  securityMod: {
    title: 'Internal Security, Borders & Cyber Defence',
    subtitle: 'Comprehensive national security covering LWE/SAMADHAN, smart borders (CIBMS), CERT-In, NCIIPC, DPDP Act 2023, and PMLA/FATF.',
    paper: 'GS-III Security',
    accent: '#4A5568',
    syllabusPath: '/syllabus/internal-security',
    subTopics: {
      lwe: {
        title: 'LWE / Naxalism & SAMADHAN Doctrine',
        badge: 'Development + Security',
        details: 'Combines kinetic security operations with tribal rights, Aspirational Districts development, roads, and mobile towers to eliminate extremist support bases.',
        keyPoints: ['SAMADHAN: Smart leadership, Aggressive strategy, Motivation, Actionable intel, Dashboard KPIs, Harnessing tech, Action plan, No financing.'],
      },
      cyber: {
        title: 'Cybersecurity & Terror Financing',
        badge: 'CERT-In / FATF',
        details: 'Protects Critical Information Infrastructure (NCIIPC) against ransomware and state-backed APTs while enforcing PMLA 2002 and FATF anti-money laundering norms.',
        keyPoints: ['I4C coordinates national cybercrime response under MHA.', 'CIBMS deploys laser/sensor smart fencing along sensitive borders.'],
      },
    },
    flashcards: [
      { front: 'Which body is designated to protect India’s Critical Information Infrastructure (CII)?', back: 'NCIIPC (National Critical Information Infrastructure Protection Centre).' },
    ],
    quiz: [
      {
        question: 'What does "N" stand for in MHA’s SAMADHAN doctrine against Left-Wing Extremism?',
        options: ['National Coordination', 'No access to financing', 'Network Surveillance', 'Nuclear Deterrence'],
        correctIndex: 1,
        explanation: 'The final letter "N" stands for choking extremist funds ("No access to financing").',
      },
    ],
  },
  ethicsMod: {
    title: 'Ethics, Integrity & Case Study Builder',
    subtitle: 'GS-IV (250 Marks = 125 Theory + 125 Case Studies) — Nolan Principles, Emotional Intelligence, Moral Thinkers & Decision Framework.',
    paper: 'GS-IV Ethics',
    accent: '#7C3AED',
    syllabusPath: '/syllabus/ethics',
    subTopics: {
      nolan: {
        title: 'Seven Nolan Principles & EI',
        badge: 'Public Life Values',
        details: 'Nolan Committee values: Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, Leadership. Paired with Daniel Goleman’s 5 components of Emotional Intelligence.',
        keyPoints: ['EI: Self-awareness, Self-regulation, Motivation, Empathy, Social Skills.'],
      },
      thinkers: {
        title: 'Indian & Western Moral Thinkers',
        badge: 'Virtue / Duty / Justice',
        details: 'Synthesizes Kant’s Deontology (Categorical Imperative), Mill’s Utilitarianism, Rawls’ Veil of Ignorance, Aristotle’s Golden Mean, Gandhi’s Seven Social Sins & Trusteeship, and Kautilya’s Rajadharma.',
        keyPoints: ['Always quote a thinker + a real civil service example to elevate GS-IV answers.'],
      },
      caseFramework: {
        title: '5-Step Case Study Template',
        badge: '125 Marks (50%)',
        details: '1) Facts & Core Ethical Dilemma → 2) Stakeholder Mapping → 3) 3–4 Options (Pros & Cons) → 4) Balanced Decision backed by Constitution/Values → 5) Long-Term Systemic Reform.',
        examTip: 'Never choose an extreme illegal shortcut or apathetic inaction. Pick lawful, empathetic, transparent solutions.',
      },
    },
    flashcards: [
      { front: 'Who proposed the "Veil of Ignorance" thought experiment for Justice as Fairness?', back: 'John Rawls.' },
      { front: 'What are the 7 Nolan Principles?', back: 'Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, Leadership.' },
    ],
    quiz: [
      {
        question: 'Which ethical framework evaluates an action strictly by duty/universal moral law rather than consequences?',
        options: ['Utilitarianism', 'Deontology (Kant)', 'Hedonism', 'Moral Relativism'],
        correctIndex: 1,
        explanation: 'Immanuel Kant’s Deontology (Categorical Imperative) judges actions by duty and universalizability, independent of outcome.',
      },
    ],
  },
};
